type ContentListSectionProps = {
  title: string;
  items: string[];
  columns?: "1" | "2";
};

export default function ContentListSection({
  title,
  items,
  columns = "1",
}: ContentListSectionProps) {
  return (
    <section className="mb-20 rounded-3xl border border-white/15 bg-black/50 p-8 backdrop-blur-md">
      <h2 className="mb-8 text-4xl font-bold">{title}</h2>

      <ul
        className={`grid gap-4 text-lg text-slate-100 ${
          columns === "2" ? "md:grid-cols-2" : ""
        }`}
      >
        {items.map((item) => (
          <li key={item}>✓ {item}</li>
        ))}
      </ul>
    </section>
  );
}
