"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "./ui/Button";

export function CtaFinal() {
  return (
    <section
      id="contato"
      className="border-b-4 border-black bg-neo-ink px-6 py-20 text-neo-bg md:py-28"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
        <h2 className="max-w-2xl text-4xl font-bold uppercase leading-[0.9] tracking-tighter sm:text-5xl md:text-7xl">
          Bora fazer barulho?
        </h2>
        <Button
          size="lg"
          className="shrink-0"
          onClick={() => (window.location.href = "mailto:marketing@parabuilders.io")}
        >
          marketing@parabuilders.io <ArrowRight size={18} strokeWidth={3} />
        </Button>
      </div>
    </section>
  );
}
