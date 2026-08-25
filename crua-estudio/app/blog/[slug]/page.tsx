import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Sparkles, CheckCircle2, Tag, ArrowRight } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { BlogNewsletter } from "@/components/BlogNewsletter";
import { BlogCard } from "@/components/BlogCard";
import { ShareButtons } from "@/components/ShareButtons";
import { getAllPosts, getPostBySlug, getRelatedPosts } from "@/lib/blog-data";

interface Props {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) {
    return {
      title: "Artigo não encontrado | Parabuilders",
    };
  }

  return {
    title: `${post.title} | Blog Parabuilders`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [post.author.name],
      images: [
        {
          url: post.coverImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post.slug, post.category, 3);
  const formattedDate = new Date(post.date).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <main className="min-h-screen bg-neo-bg">
      <Nav />

      {/* Barra Superior de Navegação do Artigo */}
      <div className="border-b-4 border-black bg-white px-6 py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 border-2 border-black bg-neo-bg px-3.5 py-1.5 text-xs font-black uppercase tracking-wider text-neo-ink shadow-neo-sm transition-all duration-100 ease-mech hover:bg-neo-accent"
          >
            <ArrowLeft size={16} strokeWidth={3} />
            Voltar ao Blog
          </Link>

          <div className="flex items-center gap-2">
            <span className="border-2 border-black bg-neo-secondary px-3 py-1 text-xs font-black uppercase tracking-wider text-neo-ink shadow-neo-sm">
              {post.category}
            </span>
          </div>
        </div>
      </div>

      {/* Cabeçalho do Artigo */}
      <header className="relative border-b-4 border-black bg-neo-ink py-12 text-neo-bg md:py-20">
        <div className="relative mx-auto max-w-4xl px-6">
          {/* Metadados: Data, Leitura, Categoria */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-neo-bg/80">
            <span className="flex items-center gap-1.5">
              <Calendar size={15} />
              {formattedDate}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Clock size={15} />
              {post.readTime}
            </span>
          </div>

          {/* Título Principal */}
          <h1 className="mt-6 text-3xl font-black uppercase leading-[1.05] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl text-neo-bg">
            {post.title}
          </h1>

          {/* Autor do Artigo */}
          <div className="mt-8 flex items-center gap-4 border-t-2 border-white/20 pt-6">
            <div className="relative h-14 w-14 overflow-hidden border-2 border-white bg-white shadow-neo-sm-white">
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                fill
                className="object-contain p-1.5"
              />
            </div>
            <div>
              <div className="text-base font-black uppercase tracking-wide text-neo-bg">
                {post.author.name}
              </div>
              <div className="text-xs font-bold text-neo-bg/70">
                {post.author.role}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Imagem de Capa */}
      <div className="mx-auto max-w-4xl px-6 -mt-8 md:-mt-12">
        <div className="relative aspect-[16/9] w-full overflow-hidden border-4 border-black bg-white shadow-neo-lg">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            priority
            className="object-cover"
          />
        </div>
      </div>

      {/* Conteúdo do Artigo */}
      <article className="mx-auto max-w-4xl px-6 py-12 md:py-16">
        {/* Parágrafo de Abertura / Lead */}
        <div className="border-l-4 border-black bg-white p-6 shadow-neo-sm md:p-8">
          <p className="text-lg font-bold leading-relaxed text-neo-ink md:text-xl">
            {post.content.lead}
          </p>
        </div>

        {/* Principais Aprendizados (Key Takeaways) */}
        {post.content.keyTakeaways && post.content.keyTakeaways.length > 0 && (
          <div className="mt-10 border-4 border-black bg-neo-accent/20 p-6 shadow-neo-sm md:p-8">
            <div className="flex items-center gap-2 text-sm font-black uppercase tracking-wider text-neo-ink">
              <Sparkles size={18} className="text-neo-accent" />
              Principais Pontos deste Artigo:
            </div>
            <ul className="mt-4 space-y-3">
              {post.content.keyTakeaways.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm font-bold leading-snug text-neo-ink md:text-base">
                  <CheckCircle2
                    size={18}
                    className="shrink-0 mt-0.5 text-black"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Seções do Conteúdo */}
        <div className="mt-12 space-y-12">
          {post.content.sections.map((section, idx) => (
            <section key={idx} className="space-y-6">
              <h2 className="border-b-4 border-black pb-2 text-2xl font-black uppercase tracking-tight text-neo-ink md:text-3xl">
                {section.heading}
              </h2>

              <div className="space-y-4 text-base font-bold leading-relaxed text-neo-ink/90 md:text-lg">
                {section.body.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>

              {/* Destaque / Citação da Seção */}
              {section.highlight && (
                <blockquote className="border-l-8 border-neo-accent bg-white p-6 text-lg font-black italic leading-snug text-neo-ink shadow-neo-sm md:text-xl">
                  “{section.highlight}”
                </blockquote>
              )}

              {/* Lista da Seção */}
              {section.list && (
                <div className="border-2 border-black bg-white p-6 shadow-neo-sm">
                  <ul className="space-y-3">
                    {section.list.map((item, lIdx) => (
                      <li
                        key={lIdx}
                        className="flex items-start gap-2.5 text-sm font-bold text-neo-ink md:text-base"
                      >
                        <span className="mt-1 h-2 w-2 shrink-0 bg-neo-accent border border-black" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Conclusão */}
        <div className="mt-12 border-4 border-black bg-white p-8 shadow-neo-md">
          <h3 className="text-xl font-black uppercase tracking-tight text-neo-ink md:text-2xl">
            Conclusão & Próximos Passos
          </h3>
          <p className="mt-4 text-base font-bold leading-relaxed text-neo-ink/90 md:text-lg">
            {post.content.conclusion}
          </p>
        </div>

        {/* Tags */}
        <div className="mt-10 flex flex-wrap items-center gap-2">
          <span className="mr-1 flex items-center gap-1 text-xs font-black uppercase tracking-wider text-neo-ink/70">
            <Tag size={14} /> Tags:
          </span>
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="border-2 border-black bg-neo-bg px-3 py-1 text-xs font-bold uppercase tracking-wider text-neo-ink shadow-neo-sm"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Botões de Compartilhar */}
        <div className="mt-8">
          <ShareButtons title={post.title} />
        </div>

        {/* Bio do Autor */}
        <div className="mt-12 border-4 border-black bg-white p-6 shadow-neo-md md:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden border-4 border-black bg-white shadow-neo-sm">
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                fill
                className="object-contain p-2"
              />
            </div>
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-lg font-black uppercase text-neo-ink">
                  {post.author.name}
                </span>
                <span className="border-2 border-black bg-neo-accent px-2 py-0.5 text-[11px] font-black uppercase text-neo-ink">
                  {post.author.role}
                </span>
              </div>
              <p className="text-sm font-bold leading-relaxed text-neo-ink/80">
                {post.author.bio}
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* Artigos Relacionados */}
      {relatedPosts.length > 0 && (
        <section className="border-t-4 border-black bg-white/50 px-6 py-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-neo-ink/70">
                  Continue lendo
                </span>
                <h2 className="mt-1 text-3xl font-black uppercase tracking-tight text-neo-ink">
                  Artigos Relacionados
                </h2>
              </div>
              <Link
                href="/blog"
                className="hidden items-center gap-1 border-2 border-black bg-neo-bg px-4 py-2 text-xs font-black uppercase tracking-wider text-neo-ink shadow-neo-sm transition-all hover:bg-neo-accent sm:inline-flex"
              >
                Ver todos os artigos <ArrowRight size={14} strokeWidth={3} />
              </Link>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((relPost) => (
                <BlogCard key={relPost.slug} post={relPost} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Seção Newsletter no final da página */}
      <BlogNewsletter />

      {/* Rodapé */}
      <Footer />
    </main>
  );
}
