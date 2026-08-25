"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon } from "lucide-react";
import { Button } from "./ui/Button";
import { cn } from "@/lib/utils";

const rawLinks = [
  { anchor: "sobre", label: "Sobre" },
  { anchor: "portfolio", label: "Portfólio" },
  { anchor: "eventos", label: "Eventos" },
  { anchor: "parceiros", label: "Parceiros" },
  { anchor: "criadores", label: "Criadores" },
  { anchor: "depoimentos", label: "Depoimentos" },
  { href: "/blog", label: "Blog" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const pathname = usePathname();

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const initialTheme = savedTheme || systemTheme;
    setTheme(initialTheme);
    if (initialTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const isBlog = pathname?.startsWith("/blog");
  const isHome = pathname === "/" || !pathname;

  const handleScrollOrNavigate = (e: React.MouseEvent, anchor?: string, href?: string) => {
    if (href) {
      // É link normal (ex: /blog)
      return;
    }
    if (anchor) {
      if (isHome) {
        e.preventDefault();
        const element = document.getElementById(anchor);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b-4 border-black bg-neo-bg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          onClick={(e) => {
            if (isHome) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="border-4 border-black bg-neo-secondary px-3 py-1.5 text-xl font-black uppercase tracking-tighter shadow-neo-sm transition-transform hover:-translate-y-0.5 active:translate-y-0"
        >
          Parabuilders
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {rawLinks.map((link) => {
            const isBlogLink = link.href === "/blog";
            const isActive = isBlogLink && isBlog;
            const targetHref = isBlogLink
              ? "/blog"
              : isHome
              ? `#${link.anchor}`
              : `/#${link.anchor}`;

            return (
              <Link
                key={link.label}
                href={targetHref}
                onClick={(e) => handleScrollOrNavigate(e, link.anchor, link.href)}
                className={cn(
                  "border-2 px-3 py-2 text-sm font-bold uppercase tracking-wide transition-all duration-100 ease-mech",
                  isActive
                    ? "border-black bg-neo-accent text-neo-ink font-black shadow-neo-sm"
                    : "border-transparent text-neo-ink hover:border-black hover:bg-neo-accent hover:shadow-neo-sm"
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <Button
            size="md"
            className="ml-2"
            onClick={() => {
              if (isHome) {
                document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" });
              } else {
                window.location.href = "/#contato";
              }
            }}
          >
            Acesse a plataforma
          </Button>
          <button
            onClick={toggleTheme}
            aria-label="Alternar tema"
            className="border-4 border-black bg-white p-2 shadow-neo-sm btn-press flex items-center justify-center text-neo-ink ml-2"
          >
            {theme === "light" ? <Moon size={20} strokeWidth={3} /> : <Sun size={20} strokeWidth={3} />}
          </button>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={toggleTheme}
            aria-label="Alternar tema"
            className="border-4 border-black bg-white p-2 shadow-neo-sm btn-press flex items-center justify-center text-neo-ink"
          >
            {theme === "light" ? <Moon size={20} strokeWidth={3} /> : <Sun size={20} strokeWidth={3} />}
          </button>

          <button
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="border-4 border-black bg-white p-2 shadow-neo-sm btn-press"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} strokeWidth={3} /> : <Menu size={22} strokeWidth={3} />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t-4 border-black bg-neo-bg transition-all duration-200 ease-mech md:hidden",
          open ? "max-h-[500px]" : "max-h-0 border-t-0"
        )}
      >
        <nav className="flex flex-col gap-3 p-6">
          {rawLinks.map((link) => {
            const isBlogLink = link.href === "/blog";
            const isActive = isBlogLink && isBlog;
            const targetHref = isBlogLink
              ? "/blog"
              : isHome
              ? `#${link.anchor}`
              : `/#${link.anchor}`;

            return (
              <Link
                key={link.label}
                href={targetHref}
                onClick={(e) => {
                  setOpen(false);
                  handleScrollOrNavigate(e, link.anchor, link.href);
                }}
                className={cn(
                  "border-4 border-black px-4 py-3 text-sm font-bold uppercase tracking-wide shadow-neo-sm transition-colors",
                  isActive ? "bg-neo-accent text-neo-ink font-black" : "bg-white text-neo-ink hover:bg-neo-accent/30"
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <Button
            className="w-full"
            onClick={() => {
              setOpen(false);
              if (isHome) {
                document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" });
              } else {
                window.location.href = "/#contato";
              }
            }}
          >
            Acesse a plataforma
          </Button>
        </nav>
      </div>
    </header>
  );
}
