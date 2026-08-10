"use client";

import Image from "next/image";
import { useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, Instagram, Linkedin, Youtube, Github, Twitter, Twitch } from "lucide-react";

interface Creator {
  id: string;
  name: string;
  handle: string;
  niche: string;
  description: string;
  avatar: string;
  tag: string;
  rotate: string;
  instagram?: string;
  twitter?: string;
  linkedin?: string;
  youtube?: string;
  github?: string;
  twitch?: string;
}

const creatorsRow1: Creator[] = [
  {
    id: "01",
    name: "Atilo Domingos",
    handle: "@atilodomingos",
    niche: "Crypto Education",
    description: "Estudante de cripto e praticante de Jiu-Jitsu.",
    avatar: "/imagens/atilodomingos.jpg",
    tag: "bg-neo-accent",
    rotate: "-rotate-1",
    instagram: "https://instagram.com/atilodomingos",
    twitter: "https://x.com/atilodomingos",
  },
  {
    id: "02",
    name: "Satoukibijusu",
    handle: "@Satoukibijusu",
    niche: "DeFi & Web3",
    description: "Criador de conteúdo sobre DeFi, stablecoins e pagamentos. Meu foco é mostrar aplicações reais da Web3, transformando protocolos em soluções para o dia a dia.",
    avatar: "/imagens/satoukibijusu.jpg",
    tag: "bg-neo-secondary",
    rotate: "rotate-1",
    twitter: "https://x.com/Satoukibijusu",
  },
  {
    id: "03",
    name: "MageSool",
    handle: "@mageSool",
    niche: "Web3 Creator",
    description: "Criador de Conteúdo Web3",
    avatar: "/imagens/magesool.jpg",
    tag: "bg-neo-muted",
    rotate: "-rotate-2",
    twitter: "https://x.com/mageSool",
  },
  {
    id: "04",
    name: "Makarov ET",
    handle: "@makarov_et",
    niche: "Crypto & AI",
    description: "Crypto, AI, defi business",
    avatar: "/imagens/makarov_et.png",
    tag: "bg-neo-accent",
    rotate: "rotate-2",
    twitter: "https://x.com/makarov_et",
  },
  {
    id: "05",
    name: "Vittao Web3",
    handle: "@vittaoweb3",
    niche: "Dev & Trader",
    description: "Desenvolvedor e Trader",
    avatar: "/imagens/vittaoweb3.jpg",
    tag: "bg-neo-secondary",
    rotate: "-rotate-1",
    twitter: "https://x.com/vittaoweb3",
  },
  {
    id: "06",
    name: "Talonzinha",
    handle: "@talonzinha_",
    niche: "On-Chain Gaming",
    description: "Dev Web3, engenheira e streamer. Construo infraestrutura on-chain para gaming.",
    avatar: "/imagens/talonzinha_.png",
    tag: "bg-neo-muted",
    rotate: "rotate-1",
    twitch: "https://twitch.tv/talonzinha_",
    instagram: "https://instagram.com/talonzinha_",
  },
  {
    id: "07",
    name: "Jota Cripto BR",
    handle: "@jotacriptobr",
    niche: "Airdrop Hunter",
    description: "Content creator about the airdrops and Web3",
    avatar: "/imagens/jotacriptobr.jpg",
    tag: "bg-neo-accent",
    rotate: "-rotate-1",
    twitter: "https://x.com/jotacriptobr",
  },
  {
    id: "08",
    name: "Beta W3B",
    handle: "@betaw3b",
    niche: "Growth & Community",
    description: "Lead Growth & Community | Product Analyst Web3 | GTM | Creator Content",
    avatar: "/imagens/betaw3b.jpg",
    tag: "bg-neo-secondary",
    rotate: "rotate-2",
    twitter: "https://x.com/betaw3b",
    instagram: "https://instagram.com/betaw3b",
  },
  {
    id: "09",
    name: "Rodrix BT",
    handle: "@rodrixbt",
    niche: "Web3 Media",
    description: "Universo Web3, tecnologia e comunicação.",
    avatar: "/imagens/rodrixbt.jpg",
    tag: "bg-neo-muted",
    rotate: "-rotate-2",
    twitter: "https://x.com/rodrixbt",
  },
  {
    id: "10",
    name: "Zenderman 100",
    handle: "@zenderman100",
    niche: "Community Manager",
    description: "Community Manager, KOL Strategist e Growth.",
    avatar: "https://picsum.photos/seed/creator-zenderman/300/300",
    tag: "bg-neo-accent",
    rotate: "rotate-1",
    twitter: "https://x.com/zenderman100",
  },
  {
    id: "11",
    name: "Contadora Cripto",
    handle: "@Contadoracripto",
    niche: "Crypto Accounting",
    description: "Contabilidade especializada em criptomoedas",
    avatar: "https://picsum.photos/seed/creator-contadora/300/300",
    tag: "bg-neo-secondary",
    rotate: "-rotate-1",
    instagram: "https://instagram.com/Contadoracripto",
  },
  {
    id: "12",
    name: "BTCnizando",
    handle: "@BTCnizando",
    niche: "Crypto Media",
    description: "Somos um portal de notícias focado em criptomoedas e finanças",
    avatar: "https://picsum.photos/seed/creator-btcnizando/300/300",
    tag: "bg-neo-muted",
    rotate: "rotate-1",
    instagram: "https://instagram.com/BTCnizando",
  },
  {
    id: "13",
    name: "Robs BTC",
    handle: "@RobsBtc",
    niche: "Web3 Specialist",
    description: "Embaixador, redator e Social Media da CriptoForja.",
    avatar: "/imagens/robsbtc.jpg",
    tag: "bg-neo-accent",
    rotate: "-rotate-2",
    twitter: "https://x.com/RobsBtc",
  },
];

const creatorsRow2: Creator[] = [
  {
    id: "14",
    name: "Kauê Victor",
    handle: "@Kauevictor.dev",
    niche: "Blockchain Dev",
    description: "Entusiasta em Blockchain, desenvolvedor Full-Stack e GameDev.",
    avatar: "https://picsum.photos/seed/creator-kaue/300/300",
    tag: "bg-neo-secondary",
    rotate: "rotate-1",
    instagram: "https://instagram.com/Kauevictor.dev",
  },
  {
    id: "15",
    name: "Tales Fi",
    handle: "@TalesFi",
    niche: "Crypto Investor",
    description: "Investidor há 8 anos, me fundamento por ciclos e dados históricos.",
    avatar: "/imagens/talesfi.jpg",
    tag: "bg-neo-muted",
    rotate: "-rotate-1",
    twitter: "https://x.com/TalesFi",
  },
  {
    id: "16",
    name: "Clarinha Degen",
    handle: "@Clarinha_degen",
    niche: "DeFi & Investing",
    description: "Criadora de conteúdo sobre investimentos, criptomoedas e Web3.",
    avatar: "https://picsum.photos/seed/creator-clarinha/300/300",
    tag: "bg-neo-accent",
    rotate: "rotate-2",
    twitter: "https://x.com/Clarinha_degen",
  },
  {
    id: "17",
    name: "Pergunta Pra Giu",
    handle: "@perguntapragiu",
    niche: "Community & Content",
    description: "Community Manager | Moderator | Content Creator",
    avatar: "/imagens/perguntapragiu.jpg",
    tag: "bg-neo-secondary",
    rotate: "-rotate-2",
    twitter: "https://x.com/perguntapragiu",
  },
  {
    id: "18",
    name: "Paula Taks",
    handle: "@paulataks_xyz",
    niche: "Web3 Ambassador",
    description: "Web3 Ambassador & Moderator",
    avatar: "/imagens/paulataks_xyz.jpg",
    tag: "bg-neo-muted",
    rotate: "rotate-1",
    twitter: "https://x.com/paulataks_xyz",
  },
  {
    id: "19",
    name: "Bia Degen (Bata)",
    handle: "@batatrader",
    niche: "Growth Marketing",
    description: "Growth Marketing",
    avatar: "/imagens/batatrader.jpg",
    tag: "bg-neo-accent",
    rotate: "-rotate-1",
    twitter: "https://x.com/batatrader",
  },
  {
    id: "20",
    name: "Djow Djow",
    handle: "@DjowDj0w",
    niche: "Web3 & AI",
    description: "Descomplico o mundo da Web3 e da Inteligência Artificial, mostrando as portas reais que essas tecnologias podem abrir.",
    avatar: "/imagens/djowdj0w.png",
    tag: "bg-neo-secondary",
    rotate: "rotate-1",
    twitter: "https://x.com/DjowDj0w",
  },
  {
    id: "21",
    name: "V Carlos",
    handle: "@VCarlos40383",
    niche: "Web3 Enthusiast",
    description: "Entusiasta em busca de conhecimento",
    avatar: "/imagens/vcarlos40383.jpg",
    tag: "bg-neo-muted",
    rotate: "-rotate-2",
    twitter: "https://x.com/VCarlos40383",
  },
  {
    id: "22",
    name: "Criptopepe Memes",
    handle: "@Criptopepememes",
    niche: "Web3 Memes",
    description: "Viral de memes com foco em Bitcoin, Criptomoedas, DeFi e promover soluções que envolvem blockchain.",
    avatar: "/imagens/criptopepememes.jpg",
    tag: "bg-neo-accent",
    rotate: "rotate-2",
    instagram: "https://instagram.com/Criptopepememes",
    twitter: "https://x.com/Criptopepememes",
  },
  {
    id: "23",
    name: "Impera BTC",
    handle: "@imperabtc",
    niche: "Web3 Content",
    description: "Criador de conteúdo web3",
    avatar: "/imagens/imperabtc.jpg",
    tag: "bg-neo-secondary",
    rotate: "-rotate-1",
    twitter: "https://x.com/imperabtc",
    instagram: "https://instagram.com/imperabtc",
  },
  {
    id: "24",
    name: "May Verse",
    handle: "@may_verse",
    niche: "DeFi & Web3",
    description: "Criador de conteúdo Web3, DeFi content.",
    avatar: "https://picsum.photos/seed/creator-may/300/300",
    tag: "bg-neo-muted",
    rotate: "rotate-1",
    twitter: "https://x.com/may_verse",
  },
  {
    id: "25",
    name: "Chard Degen",
    handle: "@chard_degen",
    niche: "Web3 Dev",
    description: "Sou desenvolvedor e entusiasta da Web3, crypto bro, degen full time e caçador de airdrops.",
    avatar: "/imagens/chard_degen.jpg",
    tag: "bg-neo-accent",
    rotate: "-rotate-2",
    twitter: "https://x.com/chard_degen",
  },
  {
    id: "26",
    name: "Orie Bir",
    handle: "@oriebir_br",
    niche: "Web3 Cappy",
    description: "Sou o Orie, o cappy que te ajuda a entender melhor sobre a web3 e te mostra oportunidades de botar uns dolares no bolso",
    avatar: "/imagens/oriebir_br.jpg",
    tag: "bg-neo-secondary",
    rotate: "rotate-1",
    twitter: "https://x.com/oriebir_br",
  },
];

export function Creators() {
  const scrollRef1 = useRef<HTMLDivElement>(null);
  const scrollRef2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container1 = scrollRef1.current;
    const container2 = scrollRef2.current;

    let intervalId1: NodeJS.Timeout;
    let intervalId2: NodeJS.Timeout;

    const initScroll = () => {
      if (container2) {
        container2.style.scrollBehavior = "auto";
        container2.scrollLeft = container2.scrollWidth - container2.clientWidth;
        container2.style.scrollBehavior = "smooth";
      }
    };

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
                  <div className="relative h-24 w-24 mb-3 overflow-hidden rounded-full border-4 border-black shadow-neo-sm bg-neo-bg">
                    <Image
                      src={creator.avatar}
                      alt={`Avatar do criador ${creator.name}`}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>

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
                      <p className="text-xs font-bold leading-snug text-neo-ink/75">
                        {creator.description}
                      </p>
                    </div>

                    {/* Redes Sociais */}
                    {(creator.instagram || creator.twitter || creator.linkedin || creator.youtube || creator.github || creator.twitch) && (
                      <div className="flex gap-2 mt-4 justify-center">
                        {creator.instagram && (
                          <a
                            href={creator.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-8 w-8 items-center justify-center border-2 border-black bg-white text-black hover:bg-neo-secondary transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                            aria-label="Instagram"
                          >
                            <Instagram size={14} strokeWidth={2.5} />
                          </a>
                        )}
                        {creator.twitter && (
                          <a
                            href={creator.twitter}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-8 w-8 items-center justify-center border-2 border-black bg-white text-black hover:bg-neo-secondary transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                            aria-label="Twitter"
                          >
                            <Twitter size={14} strokeWidth={2.5} />
                          </a>
                        )}
                        {creator.twitch && (
                          <a
                            href={creator.twitch}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-8 w-8 items-center justify-center border-2 border-black bg-white text-black hover:bg-neo-secondary transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                            aria-label="Twitch"
                          >
                            <Twitch size={14} strokeWidth={2.5} />
                          </a>
                        )}
                        {creator.linkedin && (
                          <a
                            href={creator.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-8 w-8 items-center justify-center border-2 border-black bg-white text-black hover:bg-neo-secondary transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                            aria-label="LinkedIn"
                          >
                            <Linkedin size={14} strokeWidth={2.5} />
                          </a>
                        )}
                        {creator.youtube && (
                          <a
                            href={creator.youtube}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-8 w-8 items-center justify-center border-2 border-black bg-white text-black hover:bg-neo-secondary transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                            aria-label="YouTube"
                          >
                            <Youtube size={14} strokeWidth={2.5} />
                          </a>
                        )}
                        {creator.github && (
                          <a
                            href={creator.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-8 w-8 items-center justify-center border-2 border-black bg-white text-black hover:bg-neo-secondary transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                            aria-label="GitHub"
                          >
                            <Github size={14} strokeWidth={2.5} />
                          </a>
                        )}
                      </div>
                    )}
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
                  <div className="relative h-24 w-24 mb-3 overflow-hidden rounded-full border-4 border-black shadow-neo-sm bg-neo-bg">
                    <Image
                      src={creator.avatar}
                      alt={`Avatar do criador ${creator.name}`}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>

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
                      <p className="text-xs font-bold leading-snug text-neo-ink/75">
                        {creator.description}
                      </p>
                    </div>

                    {/* Redes Sociais */}
                    {(creator.instagram || creator.twitter || creator.linkedin || creator.youtube || creator.github || creator.twitch) && (
                      <div className="flex gap-2 mt-4 justify-center">
                        {creator.instagram && (
                          <a
                            href={creator.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-8 w-8 items-center justify-center border-2 border-black bg-white text-black hover:bg-neo-secondary transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                            aria-label="Instagram"
                          >
                            <Instagram size={14} strokeWidth={2.5} />
                          </a>
                        )}
                        {creator.twitter && (
                          <a
                            href={creator.twitter}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-8 w-8 items-center justify-center border-2 border-black bg-white text-black hover:bg-neo-secondary transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                            aria-label="Twitter"
                          >
                            <Twitter size={14} strokeWidth={2.5} />
                          </a>
                        )}
                        {creator.twitch && (
                          <a
                            href={creator.twitch}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-8 w-8 items-center justify-center border-2 border-black bg-white text-black hover:bg-neo-secondary transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                            aria-label="Twitch"
                          >
                            <Twitch size={14} strokeWidth={2.5} />
                          </a>
                        )}
                        {creator.linkedin && (
                          <a
                            href={creator.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-8 w-8 items-center justify-center border-2 border-black bg-white text-black hover:bg-neo-secondary transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                            aria-label="LinkedIn"
                          >
                            <Linkedin size={14} strokeWidth={2.5} />
                          </a>
                        )}
                        {creator.youtube && (
                          <a
                            href={creator.youtube}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-8 w-8 items-center justify-center border-2 border-black bg-white text-black hover:bg-neo-secondary transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                            aria-label="YouTube"
                          >
                            <Youtube size={14} strokeWidth={2.5} />
                          </a>
                        )}
                        {creator.github && (
                          <a
                            href={creator.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-8 w-8 items-center justify-center border-2 border-black bg-white text-black hover:bg-neo-secondary transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                            aria-label="GitHub"
                          >
                            <Github size={14} strokeWidth={2.5} />
                          </a>
                        )}
                      </div>
                    )}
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
