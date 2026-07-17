"use client";

import { ArrowRight, Star } from "lucide-react";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";

export function Hero() {
  return (
    <section
      id="topo"
      className="relative overflow-hidden border-b-4 border-black bg-neo-bg bg-halftone px-6 pb-24 pt-16 md:pb-32 md:pt-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-center">
          <div>
            <div className="mb-8 flex flex-wrap items-center gap-3">
              <Badge color="accent" rotate="-rotate-2">
                <Star size={14} fill="currentColor" className="text-neo-ink" /> Vozes reais
              </Badge>
              <Badge color="white" rotate="rotate-1">
                geram resultados reais
              </Badge>
            </div>

            <h1 className="text-5xl font-bold uppercase leading-[0.95] tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl">
              O Maior HUB
              <br />
              <span className="text-outline">de criação de conteúdo</span>
              <br />
              <span className="bg-neo-ink px-2 text-neo-bg">e educação Web3 do Brasil.</span>
            </h1>
          </div>

          <div className="flex justify-center lg:justify-end animate-float">
            <img
              src="/logo-nova.png"
              alt="Parabuilders Logo 3D"
              className="w-[270px] h-[270px] sm:w-[360px] sm:h-[360px] lg:w-[490px] lg:h-[490px] object-contain drop-shadow-[0_20px_50px_rgba(254,88,0,0.15)] dark:drop-shadow-[0_20px_50px_rgba(1,81,133,0.3)]"
            />
          </div>
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-end">
          <p className="max-w-xl text-xl font-bold leading-snug md:text-2xl">
            A Parabuilders existe para conectar criadores, comunidades e empresas.
            Ajuda você a sair da teoria e ir direto para prática criando e construindo de forma
            profissional e se tornando relevante e reconhecido no mercado.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row md:justify-end">
            <Button
              size="lg"
              onClick={() =>
                document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Ver portfólio <ArrowRight size={18} strokeWidth={3} />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() =>
                document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Falar com a gente
            </Button>
          </div>
        </div>
      </div>

    </section>
  );
}
