"use client";

import Image from "next/image";
import { useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const creatorsRow1 = [
  {
    id: "01",
    name: "Felipe MoveDev",
    handle: "@move_dev",
    niche: "Blockchain Dev",
    description: "Cria tutoriais práticos de desenvolvimento MOVE no ecossistema SUI.",
    avatar: "https://picsum.photos/seed/creator-felipe/300/300",
    tag: "bg-neo-accent",
    rotate: "-rotate-1",
  },
  {
    id: "02",
    name: "Ana Cripto",
    handle: "@anacripto",
    niche: "DeFi & Yields",
    description: "Simplifica finanças descentralizadas e mecânicas de liquidez Web3.",
    avatar: "https://picsum.photos/seed/creator-ana/300/300",
    tag: "bg-neo-secondary",
    rotate: "rotate-1",
  },
  {
    id: "03",
    name: "Lucas Builders",
    handle: "@lucasbuild",
    niche: "Web3 Community",
    description: "Líder de comunidade focado no crescimento de ecossistemas locais.",
    avatar: "https://picsum.photos/seed/creator-lucas/300/300",
    tag: "bg-neo-muted",
    rotate: "-rotate-2",
  },
  {
    id: "04",
    name: "Bia NFT Art",
    handle: "@bianft_art",
    niche: "Digital Art & Curation",
    description: "Artista digital ensinando curadoria e contratos inteligentes de arte.",
    avatar: "https://picsum.photos/seed/creator-bia/300/300",
    tag: "bg-neo-accent",
    rotate: "rotate-2",
  },
  {
    id: "05",
    name: "Gui On-Chain",
    handle: "@guichain_data",
    niche: "On-Chain Analytics",
    description: "Criador focado em Dune Analytics e análise de transações de baleias.",
    avatar: "https://picsum.photos/seed/creator-gui/300/300",
    tag: "bg-neo-secondary",
    rotate: "-rotate-1",
  },
  {
    id: "06",
    name: "Carol Sui BR",
    handle: "@carolsui_br",
    niche: "SUI Ecosystem",
    description: "Evangelista da rede SUI e Move, organizando workshops técnicos locais.",
    avatar: "https://picsum.photos/seed/creator-carol/300/300",
    tag: "bg-neo-muted",
    rotate: "rotate-1",
  },
];

// Row 2 displays the creators in a different order for layout variety
const creatorsRow2 = [...creatorsRow1].reverse();

export function Creators() {
  const scrollRef1 = useRef<HTMLDivElement>(null);
  const scrollRef2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container1 = scrollRef1.current;
    const container2 = scrollRef2.current;

    let intervalId1: NodeJS.Timeout;
    let intervalId2: NodeJS.Timeout;

    // Initialize row 2 to the end immediately without smooth behavior
    const initScroll = () => {
      if (container2) {
        container2.style.scrollBehavior = "auto";
        container2.scrollLeft = container2.scrollWidth - container2.clientWidth;
        container2.style.scrollBehavior = "smooth";
      }
    };

    // Run init on mount and retry after a short delay to ensure layout is done
    initScroll();
    const initTimeout = setTimeout(initScroll, 500);

    const startScroll1 = () => {
      intervalId1 = setInterval(() => {
        if (container1) {
          const isAtEnd = container1.scrollLeft + container1.clientWidth >= container1.scrollWidth - 30;
          if (isAtEnd) {
            container1.scrollTo({ left: 0, behavior: "smooth" });
          } else {
            container1.scrollBy({ left: 260, behavior: "smooth" });
          }
        }
      }, 3000);
    };

    const startScroll2 = () => {
      intervalId2 = setInterval(() => {
        if (container2) {
          const isAtStart = container2.scrollLeft <= 30;
          if (isAtStart) {
            container2.scrollTo({ left: container2.scrollWidth - container2.clientWidth, behavior: "smooth" });
          } else {
            container2.scrollBy({ left: -260, behavior: "smooth" });
          }
        }
      }, 3000);
    };

    const stopScroll1 = () => clearInterval(intervalId1);
    const stopScroll2 = () => clearInterval(intervalId2);

    startScroll1();
    startScroll2();

    if (container1) {
      container1.addEventListener("mouseenter", stopScroll1);
      container1.addEventListener("mouseleave", startScroll1);
    }
    if (container2) {
      container2.addEventListener("mouseenter", stopScroll2);
      container2.addEventListener("mouseleave", startScroll2);
    }

    return () => {
      clearTimeout(initTimeout);
      stopScroll1();
      stopScroll2();
      if (container1) {
        container1.removeEventListener("mouseenter", stopScroll1);
        container1.removeEventListener("mouseleave", startScroll1);
      }
      if (container2) {
        container2.removeEventListener("mouseenter", stopScroll2);
        container2.removeEventListener("mouseleave", startScroll2);
      }
    };
  }, []);

  const scrollLeft = () => {
    if (scrollRef1.current) scrollRef1.current.scrollBy({ left: -260, behavior: "smooth" });
    if (scrollRef2.current) scrollRef2.current.scrollBy({ left: 260, behavior: "smooth" });
  };

  const scrollRight = () => {
    if (scrollRef1.current) scrollRef1.current.scrollBy({ left: 260, behavior: "smooth" });
    if (scrollRef2.current) scrollRef2.current.scrollBy({ left: -260, behavior: "smooth" });
  };

  return (
    <section
      id="criadores"
      className="border-b-4 border-black bg-black text-white px-6 py-20 md:py-28"
      style={{
        backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.15) 1.5px, transparent 1.5px)",
        backgroundSize: "20px 20px",
      }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-2xl text-4xl font-bold uppercase leading-[0.95] tracking-tighter sm:text-5xl md:text-6xl text-white">
            Criadores que já formamos e ajudamos a crescer.
          </h2>

          {/* Botões do Carrossel */}
          <div className="flex gap-4">
            <button
              onClick={scrollLeft}
              className="flex h-12 w-12 items-center justify-center border-4 border-black bg-white text-black shadow-neo-sm transition-all hover:bg-neo-secondary hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              aria-label="Criador anterior"
            >
              <ChevronLeft size={24} strokeWidth={3} />
            </button>
            <button
              onClick={scrollRight}
              className="flex h-12 w-12 items-center justify-center border-4 border-black bg-white text-black shadow-neo-sm transition-all hover:bg-neo-secondary hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              aria-label="Próximo criador"
            >
              <ChevronRight size={24} strokeWidth={3} />
            </button>
          </div>
        </div>

        {/* Espaço do Carrossel com duas linhas rolando em direções opostas */}
        <div className="flex flex-col gap-6">
          
          {/* Linha 1 (Sentido Horário - Direita/Esquerda) */}
          <div
            ref={scrollRef1}
            className="no-scrollbar flex gap-6 overflow-x-auto pb-4 pt-2 scroll-smooth snap-x snap-mandatory"
          >
            {creatorsRow1.map((creator) => (
              <div
                key={`r1-${creator.id}`}
                className={`w-60 shrink-0 snap-start ${creator.rotate}`}
              >
                <div className="flex flex-col items-center text-center p-4 border-4 border-black bg-white text-black shadow-neo-sm transition-all duration-200 ease-mech hover:-translate-y-1 hover:rotate-0 hover:shadow-neo-md h-full">
                  {/* Foto circular com borda e sombra */}
                  <div className="relative h-24 w-24 mb-3 overflow-hidden rounded-full border-4 border-black shadow-neo-sm bg-neo-bg">
                    <Image
                      src={creator.avatar}
                      alt={`Avatar do criador ${creator.name}`}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>

                  {/* Handle/Tag do criador */}
                  <span
                    className={`border-4 border-black ${creator.tag} px-2 py-0.5 text-[10px] font-black uppercase tracking-wider shadow-neo-sm mb-2`}
                  >
                    {creator.handle}
                  </span>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-black uppercase tracking-tight mb-0.5">
                        {creator.name}
                      </h3>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-neo-secondary mb-2">
                        {creator.niche}
                      </p>
                    </div>
                    <p className="text-xs font-bold leading-snug text-neo-ink/75">
                      {creator.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Linha 2 (Sentido Anti-horário - Oposto/Esquerda) */}
          <div
            ref={scrollRef2}
            className="no-scrollbar flex gap-6 overflow-x-auto pb-4 pt-2 scroll-smooth snap-x snap-mandatory"
          >
            {creatorsRow2.map((creator) => (
              <div
                key={`r2-${creator.id}`}
                className={`w-60 shrink-0 snap-start ${creator.rotate}`}
              >
                <div className="flex flex-col items-center text-center p-4 border-4 border-black bg-white text-black shadow-neo-sm transition-all duration-200 ease-mech hover:-translate-y-1 hover:rotate-0 hover:shadow-neo-md h-full">
                  {/* Foto circular com borda e sombra */}
                  <div className="relative h-24 w-24 mb-3 overflow-hidden rounded-full border-4 border-black shadow-neo-sm bg-neo-bg">
                    <Image
                      src={creator.avatar}
                      alt={`Avatar do criador ${creator.name}`}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>

                  {/* Handle/Tag do criador */}
                  <span
                    className={`border-4 border-black ${creator.tag} px-2 py-0.5 text-[10px] font-black uppercase tracking-wider shadow-neo-sm mb-2`}
                  >
                    {creator.handle}
                  </span>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-black uppercase tracking-tight mb-0.5">
                        {creator.name}
                      </h3>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-neo-secondary mb-2">
                        {creator.niche}
                      </p>
                    </div>
                    <p className="text-xs font-bold leading-snug text-neo-ink/75">
                      {creator.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
