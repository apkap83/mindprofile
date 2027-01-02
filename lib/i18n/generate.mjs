import { translations } from "./languages.mjs";
// Compile locale-specific routes from the same TSX so quiz logic stays in one place.
// Only the messages used by each page enter its bundle.
import ts from "typescript";
import fs from "node:fs";
import path from "node:path";

const root = "app/(translations)";
const files = new Map();
for (const dir of ["app", "lib/components"]) {
  for (const name of fs.readdirSync(dir, {recursive:true})) {
    if (/^(api|insights|generated|\(translations\))\//.test(name) ||
      !/\.(tsx?|module\.css)$/.test(name) || /\.test\./.test(name)) continue;
    if (dir === "app" && ["layout.tsx","robots.ts","sitemap.ts"].includes(name)) continue;
    if (dir !== "app" && /^(Navbar|Language|AdSense|auth-client|SharingProvider|consent|BackgroundOverlay)\./.test(name)) continue;
    files.set(dir + "/" + name, dir === "app" ? name : "_components/" + name);
  }
}

function localizedImport(value, file, locale) {
  const resolved = value.startsWith("@/") ? value.slice(2) : path.join(path.dirname(file), value);
  for (const ext of [".tsx", ".ts", ""]) {
    const target = files.get(resolved + ext);
    if (target) return "@/" + root + "/" + locale + "/" + target.slice(0, ext ? -ext.length : undefined);
  }
  return value.startsWith(".") ? "@/" + resolved : value;
}

function compile(file, locale, dict) {
  const source = fs.readFileSync(file, "utf8");
  if (file.endsWith(".css")) return source;
  const tree = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);
  const patches = [];
  function replace(node, text) {
    patches.push([node.getStart(tree), node.end, text]);
  }
  function translate(value) {
    return value.split("|").map(part => {
      const key = part.trim().replace(/\s+/g," ");
      return Object.hasOwn(dict,key) ? part.replace(part.trim(), () => dict[key]) : part;
    }).join("|");
  }
  function visit(n) {
    if (ts.isImportDeclaration(n)) {
      const spec = n.moduleSpecifier;
      if (/^(\.|@\/)/.test(spec.text)) replace(spec, JSON.stringify(localizedImport(spec.text,file,locale)));
      return;
    }
    if (ts.isCallExpression(n) && n.expression.getText(tree) === "alternates") {
      replace(n, 'alternates(' + n.arguments[0].getText(tree) + ', "' + locale + '")');
      return;
    }
    if (ts.isJsxText(n)) {
      const raw = n.getText(tree);
      const value = translate(raw);
      if (value !== raw) replace(n, value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll("{","&#123;").replaceAll("}","&#125;"));
      return;
    }
    if (ts.isStringLiteralLike(n) || ts.isTemplateHead(n) || ts.isTemplateMiddle(n) || ts.isTemplateTail(n)) {
      if (ts.isPropertyAssignment(n.parent) && n.parent.name === n) return;
      if (ts.isCallExpression(n.parent) && n.parent.expression.getText(tree).endsWith(".split")) return;
      const raw = n.text;
      const attr = ts.isJsxAttribute(n.parent) ? n.parent.name.getText(tree) : "";
      if (attr && !/^(href|alt|aria-label|placeholder|title|heading|subtitle|label|text|description|intro|kicker|eyebrow)$/.test(attr)) return;
      if (ts.isPropertyAssignment(n.parent) && /^(slug|source|id|profile|dimension|art|code|className|fontFamily|name)$/.test(n.parent.name.getText(tree)) && (raw === "Member" || n.parent.name.getText(tree) !== "name")) return;
      if (ts.isLiteralTypeNode(n.parent) || ts.isPropertySignature(n.parent) || raw === "Member") return;
      const route = !ts.isTemplateMiddle(n) && !ts.isTemplateTail(n) && /^\/(?:$|(?:profile|login|guides|about|quiz|puzzles|assessments|science|privacy-policy|editorial-policy|terms-of-service|contact)(?:[?#/]|$))/.test(raw);
      const value = route ? "/" + locale + (raw === "/" ? "" : raw) : translate(raw);
      if (value === raw) return;
      if (ts.isStringLiteral(n)) {
        const quoted = JSON.stringify(value);
        replace(n, attr && /["&]/.test(value) ? "{" + quoted + "}" : quoted);
      } else {
        const literal = n.getText(tree);
        replace(n,literal[0]+value.replaceAll("`","\\`").replaceAll("${","\\${")+literal.slice(ts.isTemplateHead(n)||ts.isTemplateMiddle(n)?-2:-1));
      }
      return;
    }
    ts.forEachChild(n,visit);
  }
  visit(tree);
  let result = source;
  for (const [start,end,text] of patches.reverse()) result = result.slice(0,start)+text+result.slice(end);
  return result.replaceAll("onNavigate={navigateToProfile}", 'onNavigate={privateNavigation("/'+locale+'/profile")}')
    .replace("import { navigateToProfile, privateNavigation }", "import { privateNavigation }")
    .replace("import { navigateToProfile }", "import { privateNavigation }")
    .replaceAll("toLocaleDateString()", 'toLocaleDateString("'+locale+'")');
}

const outputs = new Set();
for (const locale of translations) {
  const dict = JSON.parse(fs.readFileSync("lib/i18n/"+locale+".json","utf8"));
  for (const [file, name] of files) {
    const target = root + "/" + locale + "/" + name;
    const source = compile(file,locale,dict);
    outputs.add(target);
    if (fs.existsSync(target) && fs.readFileSync(target,"utf8") === source) continue;
    fs.mkdirSync(path.dirname(target),{recursive:true});
    fs.writeFileSync(target,source);
  }
}
// Remove only obsolete files recorded by a previous generation.
const manifest = root + "/.generated.json";
if (fs.existsSync(manifest)) {
  for (const file of JSON.parse(fs.readFileSync(manifest, "utf8"))) {
    if (!outputs.has(file) && path.normalize(file) === file &&
        file.startsWith(root + "/") && fs.existsSync(file)) fs.unlinkSync(file);
  }
}
fs.writeFileSync(manifest, JSON.stringify([...outputs]));
