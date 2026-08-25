import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { BlogList } from "@/components/BlogList";
import { BlogNewsletter } from "@/components/BlogNewsletter";
import { Footer } from "@/components/Footer";
import { getAllPosts } from "@/lib/blog-data";
import { Sparkles, BookOpen, Flame } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog | Parabuilders - Artigos, Estratégias & Web3",
  description:
    "Artigos, análises de mercado, bastidores de eventos e estratégias de autoridade para criadores e marcas na Web3.",
  openGraph: {
    title: "Blog | Parabuilders",
    description:
      "Artigos, análises de mercado, bastidores de eventos e estratégias de autoridade para criadores e marcas na Web3.",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen bg-neo-bg">
      <Nav />

      {/* Hero do Blog */}
      <section className="relative overflow-hidden border-b-4 border-black bg-neo-ink py-16 text-neo-bg md:py-24">
        {/* Background Grid & Halftone */}
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-10" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 border-2 border-neo-bg bg-neo-accent px-3 py-1 text-xs font-black uppercase tracking-widest text-neo-ink shadow-neo-sm-white">
              <Sparkles size={14} />
              Editorial Parabuilders
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 border-2 border-neo-bg/40 px-3 py-1 text-xs font-black uppercase tracking-widest text-neo-bg/80">
              <BookOpen size={14} />
              Artigos & Estratégias
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 border-2 border-neo-bg/40 px-3 py-1 text-xs font-black uppercase tracking-widest text-neo-bg/80">
              <Flame size={14} />
              Web3 & Creator Economy
            </span>
          </div>

          <h1 className="mt-6 text-4xl font-black uppercase leading-[0.9] tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl">
            Blog // <span className="text-outline-white">Parabuilders</span>
          </h1>

          <p className="mt-6 max-w-3xl text-lg font-bold leading-relaxed text-neo-bg/90 sm:text-xl md:text-2xl">
            Conteúdo de valor para quem constrói o futuro: análises de mercado, bastidores de side events e estratégias de conversão para criadores e marcas.
          </p>
        </div>
      </section>

      {/* Listagem de Artigos com Filtros e Busca */}
      <BlogList initialPosts={posts} />

      {/* Seção Newsletter no final da página */}
      <BlogNewsletter />

      {/* Rodapé */}
      <Footer />
    </main>
  );
}
