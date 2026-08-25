"use client";

import { ArrowRight, Users } from "lucide-react";
import { Button } from "./ui/Button";

export function CtaFinal() {
  return (
    <section
      id="contato"
      className="border-b-4 border-black bg-neo-ink px-6 py-20 text-neo-bg md:py-28"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-12 lg:flex-row lg:items-center lg:justify-between">
        {/* Lado Esquerdo: Headline, Informação da Comunidade e Contato */}
        <div className="max-w-xl">
          <div className="mb-4 inline-flex items-center gap-2 border-2 border-black bg-neo-accent px-3 py-1 text-xs font-black uppercase tracking-wider text-neo-ink shadow-neo-sm">
            <Users size={14} strokeWidth={3} /> Conecte-se
          </div>

          <h2 className="text-4xl font-bold uppercase leading-[0.9] tracking-tighter sm:text-5xl md:text-7xl">
            Bora fazer barulho?
          </h2>

          <p className="mt-4 text-xl font-bold uppercase tracking-tight text-neo-accent sm:text-2xl">
            Participe de nossa comunidade
          </p>

          <p className="mt-2 text-sm font-medium text-neo-bg/80 sm:text-base">
            Junte-se aos criadores, builders e parceiros que estão transformando o ecossistema Web3.
          </p>

          <div className="mt-6">
            <Button
              size="lg"
              className="shrink-0"
              onClick={() => (window.location.href = "mailto:marketing@parabuilders.io")}
            >
              marketing@parabuilders.io <ArrowRight size={18} strokeWidth={3} />
            </Button>
          </div>
        </div>

        {/* Lado Direito: Ícones Flutuantes do Discord e WhatsApp com Botões de Acesso */}
        <div className="flex w-full flex-col items-center justify-center gap-8 sm:flex-row sm:justify-start lg:w-auto lg:justify-end">
          {/* Card Discord */}
          <div className="flex w-full flex-col items-center gap-4 sm:w-auto">
            <div className="animate-float">
              <img
                src="/discord.png"
                alt="Comunidade Discord Parabuilders"
                className="h-28 w-28 rounded-3xl border-4 border-black object-cover shadow-neo-md transition-transform duration-200 hover:scale-105 sm:h-32 sm:w-32 md:h-36 md:w-36"
              />
            </div>
            <a
              href="https://discord.gg/vFjKkyhSGv"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex h-12 w-full items-center justify-center gap-2 border-4 border-black bg-neo-accent px-6 text-sm font-bold uppercase tracking-wide text-neo-ink shadow-neo-sm hover:bg-neo-accent-hover sm:w-auto"
            >
              Entrar no Discord <ArrowRight size={16} strokeWidth={3} />
            </a>
          </div>

          {/* Card WhatsApp */}
          <div className="flex w-full flex-col items-center gap-4 sm:w-auto">
            <div className="animate-float" style={{ animationDelay: "1.5s" }}>
              <img
                src="/whatsapp.png"
                alt="Comunidade WhatsApp Parabuilders"
                className="h-28 w-28 rounded-3xl border-4 border-black object-cover shadow-neo-md transition-transform duration-200 hover:scale-105 sm:h-32 sm:w-32 md:h-36 md:w-36"
              />
            </div>
            <a
              href="https://chat.whatsapp.com/CEthEh94krQLWMxMptBiMb?mode=gi_t"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex h-12 w-full items-center justify-center gap-2 border-4 border-black bg-white px-6 text-sm font-bold uppercase tracking-wide text-neo-ink shadow-neo-sm hover:bg-neo-bg/80 sm:w-auto"
            >
              Entrar no WhatsApp <ArrowRight size={16} strokeWidth={3} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
