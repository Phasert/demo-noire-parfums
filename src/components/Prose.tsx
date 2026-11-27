export function Prose({ eyebrow, title, sections }: { eyebrow: string; title: string; sections: [string, string][] }) {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-4 font-display text-5xl md:text-6xl">{title}</h1>
      <p className="mt-6 border border-line p-4 text-sm text-muted">
        This page belongs to a fictional demonstration store. It is illustrative and is not a legal document.
      </p>
      <div className="mt-10 space-y-8">
        {sections.map(([h, b]) => (
          <section key={h}>
            <h2 className="font-display text-2xl">{h}</h2>
            <p className="mt-3 leading-relaxed text-ivory/75">{b}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
