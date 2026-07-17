"use client";

import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { Button } from "./ui/Button";
import { cn } from "@/lib/utils";

const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#portfolio", label: "Portfólio" },
  { href: "#eventos", label: "Eventos" },
  { href: "#parceiros", label: "Parceiros" },
  { href: "#criadores", label: "Criadores" },
  { href: "#depoimentos", label: "Depoimentos" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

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

  return (
    <header className="sticky top-0 z-50 border-b-4 border-black bg-neo-bg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a
          href="#topo"
          className="border-4 border-black bg-neo-secondary px-3 py-1.5 text-xl font-black uppercase tracking-tighter shadow-neo-sm"
        >
          Parabuilders
        </a>

        <nav className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="border-2 border-transparent px-3 py-2 text-sm font-bold uppercase tracking-wide transition-all duration-100 ease-mech hover:border-black hover:bg-neo-accent hover:shadow-neo-sm"
            >
              {link.label}
            </a>
          ))}
          <Button
            size="md"
            className="ml-2"
            onClick={() =>
              document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" })
            }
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
          open ? "max-h-96" : "max-h-0 border-t-0"
        )}
      >
        <nav className="flex flex-col gap-3 p-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-4 border-black bg-white px-4 py-3 text-sm font-bold uppercase tracking-wide shadow-neo-sm"
            >
              {link.label}
            </a>
          ))}
          <Button
            className="w-full"
            onClick={() => {
              setOpen(false);
              document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Acesse a plataforma
          </Button>
        </nav>
      </div>
    </header>
  );
}
