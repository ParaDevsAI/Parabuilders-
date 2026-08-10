const testimonials = [
  {
    quote:
      "Adoro o time da Parabuilders, foram ótimos parceiros e entenderam no detalhe o que a gente precisava e quais eram as métricas que importavam pra gente.",
    name: "João Ferreira",
    role: "CEO, Picnic",
    rotate: "-rotate-1",
  },
  {
    quote:
      "Gosto do trabalho deles, são profissionais e compromissados com o resultado, além de sempre entregar qualidade e ir além da expectativa",
    name: "André",
    role: "Leader Latam, MEXC",
    rotate: "rotate-2",
  },
  {
    quote:
      "Realizar campanha com eles é muito bom, são extremamente profissionais, pois entendem o que o cliente precisa em sua necessidade",
    name: "Yonw",
    role: "Bitget Wallet and BullX",
    rotate: "-rotate-2",
  },
];

export function Testimonials() {
  return (
    <section
      id="depoimentos"
      className="border-b-4 border-black bg-neo-muted px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-14 max-w-2xl text-4xl font-bold uppercase leading-[0.95] tracking-tighter sm:text-5xl md:text-6xl">
          Depoimentos de quem já criou com a gente
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className={`border-4 border-black bg-neo-bg p-6 shadow-neo-md transition-transform duration-200 ease-mech hover:-translate-y-1 ${t.rotate}`}
            >
              <blockquote className="text-lg font-bold leading-snug md:text-xl">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t-4 border-black pt-4">
                <div className="text-sm font-black uppercase tracking-wide">
                  {t.name}
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-neo-ink/60">
                  {t.role}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
