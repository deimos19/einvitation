import React, { useState } from "react";
import { Share2, Copy, Check } from "lucide-react";
import { weddingConfig } from "../config/weddingConfig";

/**
 * Frontend-only Share Invitation bar using WhatsApp sharing & Clipboard API.
 */
export function ShareInvitation() {
  const [copied, setCopied] = useState(false);
  const { share } = weddingConfig;

  const shareUrl =
    typeof window !== "undefined" ? window.location.href : "";

  const shareText = `${share?.title || "💍✨Ajmal weds Sajna✨💍"}\n${
    share?.description || "you are lovingly invited to join us on our special day❤️"
  }\n${shareUrl}`;

  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    shareText
  )}`;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement("input");
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section
      aria-label="Share Invitation"
      className="py-6 px-4 sm:px-6 text-center"
    >
      <div className="mx-auto flex flex-col items-center justify-center gap-3 rounded-sm border border-[#D7C4A0]/60 bg-[#FAF6ED]/80 px-5 py-5">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#56352F]">
          Share Invitation
        </span>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={whatsappShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#273C32]/40 bg-[#273C32]/8 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#273C32] transition hover:bg-[#273C32] hover:text-[#FAF6ED]"
          >
            <Share2 className="h-3.5 w-3.5" />
            WhatsApp
          </a>

          <button
            type="button"
            onClick={handleCopyUrl}
            className="inline-flex items-center gap-2 rounded-full border border-[#B08D57]/60 bg-transparent px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#56352F] transition hover:bg-[#B08D57] hover:text-[#FAF6ED]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Link Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy Link
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
