"""Run against a local production build with python3 scripts/check-seo.py [port]."""
import json
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from urllib.request import Request, urlopen

ORIGIN = "https://mindprofile.io"
LOCAL = "http://127.0.0.1:" + str(int(sys.argv[1]) if len(sys.argv) > 1 else 3000)


def load(path):
    with urlopen(Request(LOCAL + path, headers={"User-Agent": "Googlebot"}), timeout=20) as response:
        assert response.url == LOCAL + path, f"redirect to {response.url}"
        return response.read().decode()


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.fields = {}
        self.schema = []
        self.reading_schema = False

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        if tag == "link" and data.get("rel") in ("canonical", "alternate"):
            self.fields[data.get("hreflang", data["rel"])] = data.get("href")
        if tag == "meta":
            self.fields[data.get("property", data.get("name"))] = data.get("content")
        if tag == "html":
            self.fields["lang"] = data.get("lang")
        if tag == "script":
            self.reading_schema = data.get("type") == "application/ld+json"

    def handle_data(self, text):
        if self.reading_schema:
            self.schema.extend(json.loads(text).get("@graph", []))

    def handle_endtag(self, tag):
        if tag == "script":
            self.reading_schema = False


def check(url, urls):
    canonical = url.findtext("{*}loc")
    assert canonical.startswith(ORIGIN + "/")
    path = canonical[len(ORIGIN):]
    assert not path.endswith(("/profile", "/start", "/login")), "private URL"
    page = Page()
    page.feed(load(path))
    fields = {k: ORIGIN + "/" if v == ORIGIN else v for k, v in page.fields.items()}
    lang = path.split("/")[1]
    lang = lang if lang in ("es", "el", "de", "pt-BR", "fr") else "en"
    assert fields.get("lang") == lang, "wrong language"
    assert "noindex" not in fields.get("robots", ""), "noindex"
    for key in ("canonical", "og:url"):
        assert fields.get(key) == canonical, (key, fields.get(key))
    for key in ("description", "og:title", "og:image", "twitter:card", "twitter:image"):
        assert fields.get(key), key
    assert fields.get("og:description") == fields["description"], "inconsistent descriptions"
    assert any(item.get("@type") == "WebPage" and item.get("url") == canonical
               for item in page.schema), "missing WebPage schema"
    alternates = {a.attrib["hreflang"]: a.attrib["href"] for a in url.findall("{*}link")}
    assert set(alternates) == {"en", "el", "es", "de", "pt-BR", "fr", "x-default"}, "alternate languages"
    assert alternates[lang] == canonical and alternates["x-default"] == alternates["en"]
    for locale, target in alternates.items():
        assert target in urls and fields.get(locale) == target, (locale, target, fields.get(locale))


if __name__ == "__main__":
    entries = ET.fromstring(load("/sitemap.xml")).findall("{*}url")
    urls = {entry.findtext("{*}loc") for entry in entries}
    assert entries and len(entries) == len(urls), "empty sitemap or duplicate URLs"
    errors = 0
    for entry in entries:
        try:
            check(entry, urls)
        except (AssertionError, ValueError, OSError) as exc:
            errors += 1
            print(entry.findtext("{*}loc"), exc)
    print(f"{len(entries)} sitemap pages checked, {errors} errors")
    sys.exit(bool(errors))
