import Link from "next/link";

const socials = [
  { label: "Instagram", href: "https://instagram.com/parabuildersio" },
  { label: "LinkedIn", href: "https://linkedin.com/company/parabuilders" },
  { label: "Twitter", href: "https://x.com/parabuilders" },
  { label: "Discord", href: "https://discord.gg/uRmyf5A3Q" },
];

export function Footer() {
  return (
    <footer className="bg-neo-secondary px-6 py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <Link
          href="/"
          className="border-4 border-black bg-neo-bg px-3 py-1.5 text-lg font-black uppercase tracking-tighter shadow-neo-sm w-fit transition-transform hover:-translate-y-0.5"
        >
          Parabuilders
        </Link>

        <nav className="flex flex-wrap gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="border-4 border-black bg-neo-bg px-3 py-1.5 text-xs font-bold uppercase tracking-widest shadow-neo-sm transition-all duration-100 ease-mech hover:bg-neo-accent"
            >
              {s.label}
            </a>
          ))}
        </nav>

        <p className="text-xs font-bold uppercase tracking-widest">
          © {new Date().getFullYear()} Parabuilders
        </p>
      </div>
    </footer>
  );
}
