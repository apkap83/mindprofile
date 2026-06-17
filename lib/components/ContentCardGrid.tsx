type ContentCardGridItem = {
  title?: string;
  text: string;
};

type ContentCardGridProps = {
  title: string;
  items: ContentCardGridItem[];
  columns?: "2" | "3";
};

export default function ContentCardGrid({
  title,
  items,
  columns = "2",
}: ContentCardGridProps) {
  return (
    <section className="mb-20 mt-10">
      <h2 className="mb-8 text-4xl font-bold">{title}</h2>

      <div
        className={`grid gap-6 ${
          columns === "3" ? "md:grid-cols-3" : "md:grid-cols-2"
        }`}
      >
        {items.map((item) => (
          <div
            key={`${item.title ?? ""}-${item.text}`}
            className="rounded-2xl border border-white/15 bg-black/50 p-6 text-slate-100 backdrop-blur-md"
          >
            {item.title ? (
              <h3 className="mb-3 text-xl font-semibold text-white">
                {item.title}
              </h3>
            ) : null}

            <p className="leading-7">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
