import { facets } from "../facets";

export const dynamicParams = false;
export function generateStaticParams() {
  return facets.map(({ slug }) => ({ slug }));
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
