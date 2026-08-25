import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock, Calendar } from "lucide-react";
import { BlogPost } from "@/lib/blog-data";

interface BlogCardProps {
  post: BlogPost;
  featured?: boolean;
}

export function BlogCard({ post, featured = false }: BlogCardProps) {
  const formattedDate = new Date(post.date).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  if (featured) {
    return (
      <article className="group relative border-4 border-black bg-white shadow-neo-md transition-all duration-150 ease-mech hover:-translate-y-1 hover:shadow-neo-lg">
        <div className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
          <div className="relative aspect-[16/10] w-full overflow-hidden border-b-4 border-black md:border-b-0 md:border-r-4">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute left-4 top-4">
              <span className="border-2 border-black bg-neo-accent px-3 py-1 text-xs font-black uppercase tracking-wider text-neo-ink shadow-neo-sm">
                ★ Artigo em Destaque
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between p-6 md:p-8">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-neo-ink/70">
                <span className="border-2 border-black bg-neo-secondary px-2.5 py-0.5 text-neo-ink font-black">
                  {post.category}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={14} />
                  {formattedDate}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={14} />
                  {post.readTime}
                </span>
              </div>

              <Link href={`/blog/${post.slug}`} className="block mt-4">
                <h3 className="text-2xl font-black uppercase leading-tight tracking-tight text-neo-ink transition-colors group-hover:text-neo-accent md:text-3xl">
                  {post.title}
                </h3>
              </Link>

              <p className="mt-3 text-sm font-bold leading-relaxed text-neo-ink/80 line-clamp-3 md:text-base">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t-2 border-black/10 pt-4">
              <div className="flex items-center gap-3">
                <div className="relative h-10 w-10 overflow-hidden border-2 border-black bg-white">
                  <Image
                    src={post.author.avatar}
                    alt={post.author.name}
                    fill
                    className="object-contain p-1"
                  />
                </div>
                <div>
                  <div className="text-xs font-black uppercase text-neo-ink">
                    {post.author.name}
                  </div>
                  <div className="text-[11px] font-bold text-neo-ink/60">
                    {post.author.role}
                  </div>
                </div>
              </div>

              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1 border-2 border-black bg-neo-bg px-3 py-1.5 text-xs font-black uppercase tracking-wider text-neo-ink shadow-neo-sm transition-all duration-100 ease-mech hover:bg-neo-accent group-hover:bg-neo-accent"
              >
                Ler Artigo
                <ArrowUpRight size={16} strokeWidth={3} />
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col justify-between border-4 border-black bg-white shadow-neo-sm transition-all duration-150 ease-mech hover:-translate-y-1 hover:shadow-neo-md">
      <div>
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b-4 border-black">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute left-3 top-3">
            <span className="border-2 border-black bg-neo-secondary px-2.5 py-0.5 text-xs font-black uppercase tracking-wider text-neo-ink shadow-neo-sm">
              {post.category}
            </span>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-neo-ink/70">
            <span className="flex items-center gap-1">
              <Calendar size={13} />
              {formattedDate}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock size={13} />
              {post.readTime}
            </span>
          </div>

          <Link href={`/blog/${post.slug}`} className="block mt-3">
            <h3 className="text-xl font-black uppercase leading-tight tracking-tight text-neo-ink transition-colors group-hover:text-neo-accent">
              {post.title}
            </h3>
          </Link>

          <p className="mt-3 text-sm font-bold leading-relaxed text-neo-ink/80 line-clamp-2">
            {post.excerpt}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t-2 border-black/10 p-6 pt-4">
        <div className="flex items-center gap-2.5">
          <div className="relative h-8 w-8 overflow-hidden border-2 border-black bg-white">
            <Image
              src={post.author.avatar}
              alt={post.author.name}
              fill
              className="object-contain p-0.5"
            />
          </div>
          <span className="text-xs font-black uppercase text-neo-ink">
            {post.author.name}
          </span>
        </div>

        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-1 border-2 border-black bg-neo-bg px-3 py-1 text-xs font-black uppercase tracking-wider text-neo-ink shadow-neo-sm transition-all duration-100 ease-mech hover:bg-neo-accent group-hover:bg-neo-accent"
        >
          Ler <ArrowUpRight size={14} strokeWidth={3} />
        </Link>
      </div>
    </article>
  );
}
