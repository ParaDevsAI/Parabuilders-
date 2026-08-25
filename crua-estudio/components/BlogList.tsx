"use client";

import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, FileText } from "lucide-react";
import { BlogPost, getAllCategories } from "@/lib/blog-data";
import { BlogCard } from "./BlogCard";

interface BlogListProps {
  initialPosts: BlogPost[];
}

export function BlogList({ initialPosts }: BlogListProps) {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [searchQuery, setSearchQuery] = useState("");
  const categories = getAllCategories();

  const filteredPosts = useMemo(() => {
    return initialPosts.filter((post) => {
      const matchesCategory =
        selectedCategory === "Todos" || post.category === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        post.author.name.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [initialPosts, selectedCategory, searchQuery]);

  const featuredPost = useMemo(() => {
    if (selectedCategory !== "Todos" || searchQuery.trim() !== "") return null;
    return filteredPosts.find((p) => p.featured) || filteredPosts[0] || null;
  }, [filteredPosts, selectedCategory, searchQuery]);

  const remainingPosts = useMemo(() => {
    if (featuredPost && selectedCategory === "Todos" && !searchQuery.trim()) {
      return filteredPosts.filter((p) => p.slug !== featuredPost.slug);
    }
    return filteredPosts;
  }, [filteredPosts, featuredPost, selectedCategory, searchQuery]);

  return (
    <section className="px-6 py-12 md:py-16">
      <div className="mx-auto max-w-7xl space-y-12">
        {/* Filtros e Busca */}
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between border-4 border-black bg-white p-6 shadow-neo-sm">
          {/* Categorias */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 hidden items-center gap-1.5 text-xs font-black uppercase tracking-wider text-neo-ink/70 lg:inline-flex">
              <SlidersHorizontal size={14} />
              Categorias:
            </span>
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`border-2 border-black px-3.5 py-1.5 text-xs font-black uppercase tracking-wider transition-all duration-100 ease-mech shadow-neo-sm ${
                    active
                      ? "bg-neo-accent text-neo-ink -translate-y-0.5"
                      : "bg-neo-bg text-neo-ink hover:bg-neo-accent/30"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Campo de Busca */}
          <div className="relative w-full md:w-80">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-black/60">
              <Search size={18} strokeWidth={2.5} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar artigos ou tags..."
              aria-label="Buscar artigos"
              className="w-full border-2 border-black bg-neo-bg py-2 pl-10 pr-4 text-xs font-bold text-black placeholder:text-black/50 focus:outline-none focus:ring-2 focus:ring-black shadow-neo-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-xs font-bold text-black/50 hover:text-black"
              >
                Limpar
              </button>
            )}
          </div>
        </div>

        {/* Artigo em Destaque */}
        {featuredPost && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black uppercase tracking-tight text-neo-ink">
                Artigo Principal
              </h2>
            </div>
            <BlogCard post={featuredPost} featured={true} />
          </div>
        )}

        {/* Lista de Artigos */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b-2 border-black/20 pb-3">
            <h2 className="text-xl font-black uppercase tracking-tight text-neo-ink">
              {selectedCategory === "Todos"
                ? "Todos os Artigos"
                : `Artigos em ${selectedCategory}`}
            </h2>
            <span className="text-xs font-bold uppercase tracking-wider text-neo-ink/70">
              {filteredPosts.length}{" "}
              {filteredPosts.length === 1 ? "artigo encontrado" : "artigos encontrados"}
            </span>
          </div>

          {remainingPosts.length > 0 ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {remainingPosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <div className="border-4 border-black bg-white p-12 text-center shadow-neo-sm">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center border-2 border-black bg-neo-accent text-neo-ink">
                <FileText size={28} />
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tight text-neo-ink">
                Nenhum artigo encontrado
              </h3>
              <p className="mt-2 text-sm font-bold text-neo-ink/80">
                Não encontramos artigos para os filtros selecionados. Tente buscar por outros termos ou selecionar outra categoria.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("Todos");
                  setSearchQuery("");
                }}
                className="mt-6 border-2 border-black bg-neo-accent px-4 py-2 text-xs font-black uppercase tracking-wider text-neo-ink shadow-neo-sm transition-all hover:-translate-y-0.5"
              >
                Limpar Filtros
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
