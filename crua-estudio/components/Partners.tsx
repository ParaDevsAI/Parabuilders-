"use client";

import Image from "next/image";
import { useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const partners = [
  {
    id: "01",
    name: "SUI",
    tag: "bg-neo-accent",
    role: "Blockchain Partner",
    description: "Tecnologia L1 inovadora focada em velocidade e escalabilidade para contratos inteligentes.",
    img: "/imagens/partner_sui.jpg",
    rotate: "-rotate-1",
  },
  {
    id: "02",
    name: "Trezor",
    tag: "bg-neo-secondary",
    role: "Security Partner",
    description: "Referência global em segurança e custódia física de ativos digitais.",
    img: "/imagens/partner_trezor.png",
    rotate: "rotate-1",
  },
  {
    id: "03",
    name: "Tangem",
    tag: "bg-neo-muted",
    role: "Hardware Wallet",
    description: "Cartão de hardware inteligente que redefine a segurança e facilidade das criptos.",
    img: "/imagens/partner_tangem.png",
    rotate: "-rotate-2",
  },
  {
    id: "04",
    name: "Picnic",
    tag: "bg-neo-accent",
    role: "DeFi Partner",
    description: "Plataforma focada em simplificar e unificar investimentos no ecossistema DeFi.",
    img: "/imagens/partner_picnic.jpg",
    rotate: "rotate-2",
  },
  {
    id: "05",
    name: "Stellar",
    tag: "bg-neo-secondary",
    role: "Payment Network",
    description: "Rede global de pagamentos que conecta bancos, sistemas de pagamento e pessoas.",
    img: "/imagens/partner_stellar.png",
    rotate: "-rotate-1",
  },
  {
    id: "06",
    name: "Chainless",
    tag: "bg-neo-muted",
    role: "Web3 Solutions",
    description: "Desenvolvimento de soluções descentralizadas de alto nível para marcas inovadoras.",
    img: "/imagens/partner_chainless.png",
    rotate: "rotate-1",
  },
  {
    id: "07",
    name: "Bitget Wallet",
    tag: "bg-neo-accent",
    role: "Web3 Wallet",
    description: "Uma das carteiras multi-chain mais completas e utilizadas no ecossistema Web3.",
    img: "/imagens/partner_bitget.png",
    rotate: "-rotate-2",
  },
  {
    id: "08",
    name: "MEXC",
    tag: "bg-neo-secondary",
    role: "Exchange Partner",
    description: "Plataforma global de negociação de ativos digitais com alta liquidez.",
    img: "/imagens/partner_mexc.jpg",
    rotate: "rotate-2",
  },
  {
    id: "09",
    name: "BingX",
    tag: "bg-neo-muted",
    role: "Exchange Partner",
    description: "Exchange líder em trading social e investimentos inteligentes em criptoativos.",
    img: "/imagens/partner_bingx.png",
    rotate: "-rotate-1",
  },
  {
    id: "10",
    name: "SuperTeam",
    tag: "bg-neo-accent",
    role: "Talent Network",
    description: "Comunidade focada em apoiar fundadores e desenvolvedores no ecossistema global.",
    img: "/imagens/partner_superteam.jpg",
    rotate: "rotate-1",
  },
  {
    id: "11",
    name: "Merge Madrid",
    tag: "bg-neo-secondary",
    role: "Maior conferência europeia de cripto",
    description: "Maior evento europeu de tecnologia web3 para implantação de serviços em empresas web2 no mercado Latam e Europeu.",
    img: "/imagens/partner_mergemadrid.jpg",
    rotate: "-rotate-2",
  },
  {
    id: "12",
    name: "CapyFi",
    tag: "bg-neo-muted",
    role: "DeFi",
    description: "Maior protocolo do mercado Latam de opções de DeFi para investidores que desejam aplicar ativos de risco e obter rendimento por meio de moedas fiduciários como wBRL e aARG.",
    img: "/imagens/partner_capyfi.jpg",
    rotate: "rotate-2",
  },
];

export function Partners() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let intervalId: NodeJS.Timeout;

    const startAutoScroll = () => {
      intervalId = setInterval(() => {
        if (container) {
          const isAtEnd = container.scrollLeft + container.clientWidth >= container.scrollWidth - 15;
          if (isAtEnd) {
            container.scrollTo({ left: 0, behavior: "smooth" });
          } else {
            container.scrollBy({ left: 320, behavior: "smooth" });
          }
        }
      }, 3000); // Rola a cada 3 segundos
    };

    const stopAutoScroll = () => {
      clearInterval(intervalId);
    };

    startAutoScroll();

    container.addEventListener("mouseenter", stopAutoScroll);
    container.addEventListener("mouseleave", startAutoScroll);

    return () => {
      stopAutoScroll();
      container.removeEventListener("mouseenter", stopAutoScroll);
      container.removeEventListener("mouseleave", startAutoScroll);
    };
  }, []);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -320, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 320, behavior: "smooth" });
    }
  };

  return (
    <section
      id="parceiros"
      className="border-b-4 border-black bg-neo-bg bg-grid px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="max-w-2xl text-4xl font-bold uppercase leading-[0.95] tracking-tighter sm:text-5xl md:text-6xl">
              Parceiros
            </h2>
            <p className="mt-3 max-w-lg text-base font-bold leading-snug md:text-lg">
              Empresas com quem fizemos história juntos.
            </p>
          </div>

          {/* Botões do Carrossel */}
          <div className="flex gap-4">
            <button
              onClick={scrollLeft}
              className="flex h-12 w-12 items-center justify-center border-4 border-black bg-white shadow-neo-sm transition-all hover:bg-neo-secondary hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              aria-label="Parceiro anterior"
            >
              <ChevronLeft size={24} strokeWidth={3} />
            </button>
            <button
              onClick={scrollRight}
              className="flex h-12 w-12 items-center justify-center border-4 border-black bg-white shadow-neo-sm transition-all hover:bg-neo-secondary hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              aria-label="Próximo parceiro"
            >
              <ChevronRight size={24} strokeWidth={3} />
            </button>
          </div>
        </div>

        {/* Container com scroll horizontal */}
        <div
          ref={scrollRef}
          className="no-scrollbar flex gap-8 overflow-x-auto pb-8 pt-4 scroll-smooth snap-x snap-mandatory"
        >
          {partners.map((partner) => (
            <div
              key={partner.id}
              className={`w-72 shrink-0 snap-start ${partner.rotate}`}
            >
              <div className="border-4 border-[#000000] bg-[#ffffff] text-[#000000] p-3 shadow-[8px_8px_0px_0px_#000000] transition-all duration-200 ease-mech hover:-translate-y-2 hover:rotate-0 hover:shadow-[12px_12px_0px_0px_#000000]">
                <div className="relative aspect-[4/3] w-full overflow-hidden border-4 border-[#000000] bg-[#ffffff]">
                  <Image
                    src={partner.img}
                    alt={`Logo do parceiro ${partner.name}`}
                    fill
                    sizes="280px"
                    className="object-contain p-4"
                  />
                  <span
                    className={`absolute left-2 top-2 flex items-center gap-1 border-4 border-[#000000] ${partner.tag} px-2 py-1 text-[10px] font-black uppercase tracking-widest shadow-[4px_4px_0px_0px_#000000] text-neo-ink`}
                  >
                    {partner.role}
                  </span>
                </div>

                <div className="pt-4">
                  <h3 className="text-lg font-bold uppercase tracking-tight text-[#000000]">
                    {partner.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-bold leading-snug text-[#000000]/70">
                    {partner.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
