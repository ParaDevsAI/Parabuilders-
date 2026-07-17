import { ArrowRight } from "lucide-react";

const cases = [
  {
    num: "01",
    client: "Picnic Card",
    result: "+750 clientes tragos e + de 150k dolar movimentados na plataforma",
    color: "bg-neo-accent",
    rotate: "-rotate-1",
  },
  {
    num: "02",
    client: "Chainlless",
    result: "+380 clientes convertidos para plataforma e + de 200k dolar movimentados na plataforma. ",
    color: "bg-neo-secondary",
    rotate: "rotate-1",
  },
  {
    num: "03",
    client: "Rapidz",
    result: "+12500 clientes convertidos para o projeto e + de 400k dolar movimentados na plataforma",
    color: "bg-neo-muted",
    rotate: "rotate-2",
  },
  {
    num: "04",
    client: "MEXC",
    result: "+256 clientes convertidos para campanha de Trader na corretora",
    color: "bg-neo-accent",
    rotate: "-rotate-2",
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="border-b-4 border-black bg-neo-bg bg-grid px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-2xl text-4xl font-bold uppercase leading-[0.95] tracking-tighter sm:text-5xl md:text-6xl">
            Projetos que deixamos nossa marca
          </h2>
          <p className="max-w-sm text-base font-bold leading-snug md:text-lg">
            Cada resultado vira uma ficha. Sem case de vitrine — só o que
            realmente mudou pro cliente.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          {cases.map((item) => (
            <article
              key={item.num}
              className={`group border-4 border-black bg-white shadow-neo-md transition-all duration-200 ease-mech hover:-translate-y-2 hover:shadow-neo-xl ${item.rotate}`}
            >
              <div className={`flex items-center justify-between border-b-4 border-black px-5 py-3 ${item.color}`}>
                <span className="text-xs font-black uppercase tracking-widest">
                  Caso Nº {item.num}
                </span>
                <ArrowRight
                  size={18}
                  strokeWidth={3}
                  className="transition-transform duration-200 ease-mech group-hover:translate-x-1"
                />
              </div>
              <div className="p-6">
                <h3 className="mb-3 text-2xl font-bold uppercase tracking-tight md:text-3xl">
                  {item.client}
                </h3>
                <p className="text-base font-bold leading-snug text-neo-ink/80 md:text-lg">
                  {item.result}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
