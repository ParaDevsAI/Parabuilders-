"use client";

import Image from "next/image";
import { Calendar, MapPin, Users, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";

const events = [
  {
    id: "01",
    title: "Meetup PancakeSwap, SuperTeam e Parabuilders",
    date: "Mar 2026",
    description:
      "Evento realizado em SP capital para reunir a comunidade da PancakeSwap e apresentar suas novas soluções e conectar novos parceiros que estão ajudando a construir o ecossistema dela.",
    img: "/imagens/meetup_main.jpg",
    rotate: "-rotate-2",
    tag: "bg-neo-accent",
    location: "Sede da NearX, São Paulo, SP",
    attendees: "57+ participantes presenciais",
    summary:
      "O objetivo do evento era ensinar para os universitários como programar dentro da rede da SUI e como construir produtos escaláveis na rede para ganhar ainda mais espaço no mercado Web3",
    gallery: [
      "/imagens/meetup_main.jpg",
      "/imagens/meetup_gallery1.jpg",
      "/imagens/meetup_gallery2.jpg",
      "/imagens/meetup_gallery3.jpg",
      "/imagens/meetup_gallery4.jpg",
    ],
  },
  {
    id: "04",
    title: "Para Afters",
    date: "Nov 2025",
    description:
      "Nosso grande e 1º evento da Parabuilders, conectando Criadores de conteúdos e marcas num único local com objetivo de criar conteúdo em massa e viralizar a presença no digital",
    img: "/imagens/paraafters_main.jpg",
    rotate: "-rotate-1",
    tag: "bg-neo-accent",
    location: "São Paulo, SP — Backyard",
    attendees: "180+ criadores presentes",
    summary:
      "O evento contou com grandes nomes do mercado de Web3, empresas parceiras e comunidades, o intuito do evento era aproximar ainda mais as pessoas, fazendo networking e fortalecendo nossa comunidade de builders e criadores",
    gallery: [
      "/imagens/paraafters_main.jpg",
      "/imagens/paraafters_gallery1.jpg",
      "/imagens/paraafters_gallery2.jpg",
      "/imagens/paraafters_gallery3.jpg",
      "/imagens/paraafters_gallery4.jpg",
    ],
  },
  {
    id: "02",
    title: "Tardezinha Crypto",
    date: "Agosto 2025",
    description:
      "Um encontro de Comunidades que movem o ecossistema Brasileiro. Reunindo Builders, founders e membros",
    img: "/imagens/tardezinha_main.jpg",
    objectPosition: "50% 35%",
    rotate: "rotate-1",
    tag: "bg-neo-secondary",
    location: "Rio de Janeiro, RJ",
    attendees: "120+ participantes presenciais",
    summary:
      "O objetivo do evento era ensinar para os desenvolvedores como programar dentro da rede da SUI e como construir produtos escaláveis na rede para ganhar ainda mais espaço no mercado Web3",
    gallery: [
      "/imagens/tardezinha_main.jpg",
      "/imagens/tardezinha_gallery1.jpg",
      "/imagens/tardezinha_gallery2.jpg",
      "/imagens/tardezinha_gallery3.jpg",
    ],
  },
  {
    id: "05",
    title: "Casa Camolese — Superteam, Triad, Parabuilders e parceiros",
    date: "Agosto 6 2025",
    description:
      "Evento realizado no Rio de Janeiro com o foco de conectar a comunidade brasileira a grandes marcas e parceiros locais como redotpay, kast, backpack e muitas outras. Side event do BlockchainRio 2025.",
    img: "/imagens/camolese_main.jpg",
    objectPosition: "50% 30%",
    rotate: "rotate-2",
    tag: "bg-neo-secondary",
    location: "Casa Camolese, Rio de Janeiro",
    attendees: "+ de 250 participantes",
    summary:
      "Evento realizado no Rio de Janeiro com o foco de conectar a comunidade brasileira a grandes marcas e parceiros locais como redotpay, kast, backpack e muitas outras. Side event do BlockchainRio 2025.",
    gallery: [
      "/imagens/camolese_main.jpg",
      "/imagens/camolese_gallery1.jpg",
      "/imagens/camolese_gallery2.jpg",
    ],
  },
  {
    id: "03",
    title: "Parabuilders, SuperTeam, RedotPay Side Event",
    date: "Julho 2025",
    description:
      "Encontro de comunidades e empresa para apresentar novidades e festejar com direito a grandes networks internacionais",
    img: "/imagens/sideevent_main.jpg",
    objectPosition: "50% 15%",
    rotate: "rotate-2",
    tag: "bg-neo-muted",
    location: "Rio de Janeiro",
    attendees: "150+ participantes presenciais",
    summary:
      "O encontro contou com grandes nomes do mercado de Web3, empresas parceiras e comunidades, o intuito do evento era aproximar ainda mais as pessoas, fazendo networking e fortalecendo nossa comunidade de builders e criadores",
    gallery: [
      "/imagens/sideevent_main.jpg",
      "/imagens/sideevent_gallery1.png",
      "/imagens/sideevent_gallery2.png",
      "/imagens/sideevent_gallery3.jpg",
    ],
  },
];

export function Events() {
  const [selectedEvent, setSelectedEvent] = useState<typeof events[0] | null>(null);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedEvent(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (selectedEvent) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedEvent]);

  return (
    <section
      id="eventos"
      className="border-b-4 border-black bg-neo-muted px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-2xl text-4xl font-bold uppercase leading-[0.95] tracking-tighter sm:text-5xl md:text-6xl">
            Eventos realizados
          </h2>
          <p className="max-w-sm text-base font-bold leading-snug md:text-lg">
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {events.map((event) => (
            <div key={event.id} className={`${event.rotate}`}>
              <div
                onClick={() => {
                  setSelectedEvent(event);
                  setCurrentPhotoIndex(0);
                }}
                className="cursor-pointer border-4 border-[#000000] bg-[#ffffff] text-[#000000] p-3 shadow-[8px_8px_0px_0px_#000000] transition-all duration-200 ease-mech hover:-translate-y-2 hover:rotate-0 hover:shadow-[12px_12px_0px_0px_#000000]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-4 border-[#000000] bg-[#ffffff]">
                  <Image
                    src={event.img}
                    alt={`Foto do evento ${event.title}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-cover"
                    style={event.objectPosition ? { objectPosition: event.objectPosition } : undefined}
                  />
                  <span
                    className={`absolute left-2 top-2 flex items-center gap-1 border-4 border-[#000000] ${event.tag} px-2 py-1 text-[10px] font-black uppercase tracking-widest shadow-[4px_4px_0px_0px_#000000] text-neo-ink`}
                  >
                    <Calendar size={11} strokeWidth={3} />
                    {event.date}
                  </span>
                </div>

                <div className="pt-4">
                  <h3 className="text-sm font-bold uppercase tracking-tight text-[#000000] xl:text-base">
                    {event.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-bold leading-snug text-[#000000]/70 xl:text-sm">
                    {event.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pop-up Modal */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="relative w-full max-w-4xl border-4 border-black bg-neo-bg p-6 md:p-8 shadow-neo-lg max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center border-4 border-black bg-white shadow-neo-sm transition-all hover:-translate-y-0.5 hover:translate-x-0.5 hover:bg-neo-accent hover:shadow-none"
              aria-label="Fechar pop-up"
            >
              <X size={20} strokeWidth={3} />
            </button>

            <div className="grid gap-8 md:grid-cols-2 mt-4 md:mt-0">
              {/* Left Side: Photo Gallery */}
              <div className="flex flex-col gap-4">
                <div className="relative aspect-[4/3] w-full overflow-hidden border-4 border-black bg-white">
                  <Image
                    src={selectedEvent.gallery[currentPhotoIndex]}
                    alt={`Foto ${currentPhotoIndex + 1} de ${selectedEvent.title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                    style={
                      selectedEvent.gallery[currentPhotoIndex] === selectedEvent.img && selectedEvent.objectPosition
                        ? { objectPosition: selectedEvent.objectPosition }
                        : undefined
                    }
                  />
                  {/* Gallery Navigation Overlay */}
                  {selectedEvent.gallery.length > 1 && (
                    <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setCurrentPhotoIndex((prev) =>
                            prev === 0 ? selectedEvent.gallery.length - 1 : prev - 1
                          );
                        }}
                        className="flex h-10 w-10 items-center justify-center border-4 border-black bg-white shadow-neo-sm transition-all hover:bg-neo-secondary hover:-translate-y-0.5"
                      >
                        <ChevronLeft size={20} strokeWidth={3} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setCurrentPhotoIndex((prev) =>
                            prev === selectedEvent.gallery.length - 1 ? 0 : prev + 1
                          );
                        }}
                        className="flex h-10 w-10 items-center justify-center border-4 border-black bg-white shadow-neo-sm transition-all hover:bg-neo-secondary hover:-translate-y-0.5"
                      >
                        <ChevronRight size={20} strokeWidth={3} />
                      </button>
                    </div>
                  )}

                  {/* Photo Counter */}
                  <span className="absolute left-2 top-2 border-4 border-black bg-white px-2 py-1 text-[10px] font-black uppercase tracking-widest shadow-neo-sm">
                    {currentPhotoIndex + 1} / {selectedEvent.gallery.length}
                  </span>
                </div>

                {/* Thumbnails */}
                {selectedEvent.gallery.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {selectedEvent.gallery.map((photo, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentPhotoIndex(index)}
                        className={`relative aspect-[4/3] w-20 shrink-0 overflow-hidden border-2 border-black transition-all ${index === currentPhotoIndex
                          ? "opacity-100 ring-2 ring-black scale-95"
                          : "opacity-60 hover:opacity-100"
                          }`}
                      >
                        <Image
                          src={photo}
                          alt={`Miniatura ${index + 1}`}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Side: Details */}
              <div className="flex flex-col justify-between">
                <div>
                  <div className="mb-4 flex flex-wrap gap-2">
                    <Badge color="accent">
                      <Calendar size={12} strokeWidth={3} /> {selectedEvent.date}
                    </Badge>
                  </div>

                  <h3 className="mb-4 text-2xl font-black uppercase tracking-tight md:text-3xl">
                    {selectedEvent.title}
                  </h3>

                  {/* Quick stats / metadata */}
                  <div className="mb-6 space-y-2 border-4 border-black bg-white p-4 shadow-neo-sm">
                    <div className="flex items-center gap-2 font-bold text-sm">
                      <MapPin size={16} className="text-neo-accent" strokeWidth={3} />
                      <span>
                        Local: <span className="font-normal">{selectedEvent.location}</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-2 font-bold text-sm">
                      <Users size={16} className="text-neo-secondary" strokeWidth={3} />
                      <span>
                        Presentes:{" "}
                        <span className="font-normal">{selectedEvent.attendees}</span>
                      </span>
                    </div>
                  </div>

                  <h4 className="mb-2 text-sm font-black uppercase tracking-wider text-neo-ink/75">
                    Sobre o Evento
                  </h4>
                  <p className="text-base font-bold leading-relaxed text-neo-ink/90">
                    {selectedEvent.summary}
                  </p>
                </div>

                <div className="mt-8 flex justify-end">
                  <Button variant="primary" onClick={() => setSelectedEvent(null)}>
                    Fechar Detalhes
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
