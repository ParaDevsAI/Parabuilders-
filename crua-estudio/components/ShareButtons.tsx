"use client";

import { useState } from "react";
import { Share2, Check, Twitter, Linkedin, Link as LinkIcon } from "lucide-react";

interface ShareButtonsProps {
  title: string;
  url?: string;
}

export function ShareButtons({ title, url }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const currentUrl = typeof window !== "undefined" ? window.location.href : url || "";

  const handleCopy = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleTwitterShare = () => {
    const text = encodeURIComponent(`Confira este artigo: "${title}" via @parabuilders`);
    const shareUrl = `https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(
      currentUrl
    )}`;
    window.open(shareUrl, "_blank", "noopener,noreferrer");
  };

  const handleLinkedInShare = () => {
    const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
      currentUrl
    )}`;
    window.open(shareUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="flex flex-wrap items-center gap-3 border-4 border-black bg-white p-4 shadow-neo-sm">
      <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-neo-ink">
        <Share2 size={16} strokeWidth={2.5} />
        Compartilhar:
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={handleTwitterShare}
          aria-label="Compartilhar no X (Twitter)"
          className="flex items-center gap-1.5 border-2 border-black bg-neo-bg px-3 py-1.5 text-xs font-black uppercase tracking-wider text-neo-ink shadow-neo-sm transition-all duration-100 ease-mech hover:bg-neo-accent"
        >
          <Twitter size={14} />
          X (Twitter)
        </button>

        <button
          onClick={handleLinkedInShare}
          aria-label="Compartilhar no LinkedIn"
          className="flex items-center gap-1.5 border-2 border-black bg-neo-bg px-3 py-1.5 text-xs font-black uppercase tracking-wider text-neo-ink shadow-neo-sm transition-all duration-100 ease-mech hover:bg-neo-accent"
        >
          <Linkedin size={14} />
          LinkedIn
        </button>

        <button
          onClick={handleCopy}
          aria-label="Copiar link do artigo"
          className="flex items-center gap-1.5 border-2 border-black bg-neo-bg px-3 py-1.5 text-xs font-black uppercase tracking-wider text-neo-ink shadow-neo-sm transition-all duration-100 ease-mech hover:bg-neo-accent"
        >
          {copied ? (
            <>
              <Check size={14} className="text-emerald-600" />
              Copiado!
            </>
          ) : (
            <>
              <LinkIcon size={14} />
              Copiar Link
            </>
          )}
        </button>
      </div>
    </div>
  );
}
