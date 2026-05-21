type ContentTextSectionProps = {
  title: string;
  paragraphs: string[];
  variant?: "default" | "warning" | "purple";
};

export default function ContentTextSection({
  title,
  paragraphs,
  variant = "default",
}: ContentTextSectionProps) {
  const variantClass =
    variant === "warning"
      ? "border-amber-400/20"
      : variant === "purple"
        ? "border-purple-400/20"
        : "border-white/15";

  return (
    <section
      className={`mb-20 rounded-3xl border ${variantClass} bg-black/50 p-8 backdrop-blur-md`}
    >
      <h2 className="mb-6 text-3xl font-bold">{title}</h2>

      {paragraphs.map((paragraph) => (
        <p key={paragraph} className="mb-5 leading-8 text-slate-100 last:mb-0">
          {paragraph}
        </p>
      ))}
    </section>
  );
}
