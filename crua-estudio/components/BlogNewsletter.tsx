"use client";

import { useState } from "react";
import { Mail, CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "./ui/Button";

interface BlogNewsletterProps {
  className?: string;
}

export function BlogNewsletter({ className = "" }: BlogNewsletterProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@") || !email.includes(".")) {
      setStatus("error");
      setErrorMessage("Por favor, digite um e-mail válido.");
      return;
    }

    setStatus("loading");
    // Simulação de cadastro com feedback instantâneo
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 600);
  };

  return (
    <section
      id="newsletter"
      className={`border-b-4 border-black bg-neo-accent px-6 py-16 text-neo-ink md:py-24 ${className}`}
    >
      <div className="mx-auto max-w-5xl">
        <div className="border-4 border-black bg-white p-8 shadow-neo-lg md:p-14">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl space-y-4">
              <div className="inline-flex items-center gap-2 border-2 border-black bg-neo-bg px-3 py-1 text-xs font-black uppercase tracking-widest shadow-neo-sm">
                <Sparkles size={14} className="text-neo-accent" />
                Newsletter Parabuilders
              </div>

              <h2 className="text-3xl font-black uppercase leading-[0.95] tracking-tight sm:text-4xl md:text-5xl text-neo-ink">
                Quer receber atualizações de nossos artigos?
              </h2>

              <p className="text-base font-bold leading-relaxed text-black/80 md:text-lg">
                Cadastre seu e-mail abaixo e receba em primeira mão análises de mercado, estratégias de comunidade, novidades sobre side events e os melhores insights de Web3 & Creator Economy.
              </p>
            </div>

            <div className="w-full md:max-w-md">
              {status === "success" ? (
                <div className="border-4 border-black bg-neo-bg p-6 text-center shadow-neo-sm animate-in fade-in zoom-in-95 duration-200">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-none border-2 border-black bg-emerald-400 text-black">
                    <CheckCircle2 size={28} strokeWidth={3} />
                  </div>
                  <h3 className="text-xl font-black uppercase tracking-tight text-neo-ink">
                    Inscrição Confirmada!
                  </h3>
                  <p className="mt-2 text-sm font-bold text-black/80">
                    Obrigado por se juntar à comunidade. Fique atento à sua caixa de entrada para os próximos artigos!
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-4 text-xs font-black uppercase tracking-widest underline hover:text-neo-accent"
                  >
                    Cadastrar outro e-mail
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                  <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-black/60">
                      <Mail size={20} strokeWidth={2.5} />
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status === "error") setStatus("idle");
                      }}
                      placeholder="seu.email@exemplo.com"
                      required
                      aria-label="Endereço de e-mail para newsletter"
                      className="w-full border-4 border-black bg-neo-bg py-4 pl-12 pr-4 text-base font-bold text-black placeholder:text-black/50 focus:outline-none focus:ring-2 focus:ring-black shadow-neo-sm"
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-xs font-black uppercase text-red-600">
                      {errorMessage}
                    </p>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    disabled={status === "loading"}
                    className="w-full bg-black text-white hover:bg-black/90 hover:text-white"
                  >
                    {status === "loading" ? (
                      "Cadastrando..."
                    ) : (
                      <>
                        Cadastre seu e-mail <ArrowRight size={18} strokeWidth={3} />
                      </>
                    )}
                  </Button>
                  <p className="text-center text-[11px] font-bold uppercase tracking-wider text-black/60">
                    Sem spam. Apenas conteúdo de alto valor. Cancele quando quiser.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
