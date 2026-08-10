const stats = [
  { number: "02", label: "anos de Marca" },
  { number: "29", label: "empresas Transformadas" },
  { number: "+ de 100", label: "criadores e comunidades conectadas" },
];

export function About() {
  return (
    <section id="sobre" className="border-b-4 border-black bg-neo-ink px-6 py-20 text-neo-bg md:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-[1.5fr_1fr]">
        <div>
          <span className="mb-4 inline-block border-4 border-neo-bg px-3 py-1 text-xs font-black uppercase tracking-widest">
            Quem somos
          </span>
          <h2 className="mb-6 text-4xl font-bold uppercase leading-[0.95] tracking-tighter sm:text-5xl md:text-6xl">
            Somos <span className="text-outline-white">Criadores</span> por
            escolha, não por preguiça.
          </h2>
          <div className="max-w-2xl space-y-5 text-lg font-bold leading-relaxed text-neo-bg/90 md:text-xl">
            <p>
              Cansamos de ver marca séria não sendo valorizada por falta de conteúdo de valor.
              A gente nasceu para criar conteúdo de valor e transformar negócios em autoridade digital que convertem!
            </p>
            <p>
              Parabuilders conecta empresas, comunidades e criadores.
              Ajuda você a escalar de verdade, convertendo de forma profissional e se tornando relevante e reconhecido no mercado.
              Transformamos experiências em conteúdo que conecta e converte.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 self-start md:grid-cols-1 md:gap-6">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`border-4 border-neo-bg bg-neo-accent text-neo-ink p-5 shadow-neo-sm-white md:p-6 ${i % 2 === 0 ? "-rotate-1" : "rotate-1"
                }`}
            >
              <div className="text-4xl font-bold tracking-tighter md:text-5xl">
                {stat.number}
              </div>
              <div className="mt-1 text-xs font-bold uppercase tracking-widest text-neo-ink/70 md:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
