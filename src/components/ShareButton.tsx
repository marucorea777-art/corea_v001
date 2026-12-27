import { useState } from "react";
import { Check, Share2 } from "lucide-react";
import { useTranslation } from "../context/LanguageContext";
import { trackGA4Event } from "../services/ga4";

export default function ShareButton({ title, className = "" }: { title: string; className?: string }) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
      trackGA4Event("share", { item_id: window.location.pathname });
    } catch {
      // The visitor closed the share sheet or blocked the clipboard.
    }
  };

  return (
    <button type="button" onClick={share} className={`inline-flex min-h-11 items-center gap-2 rounded-full border border-stone-300 bg-white px-4 text-sm font-semibold text-stone-800 hover:bg-stone-50 cursor-pointer ${className}`}>
      {copied ? <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" /> : <Share2 className="h-4 w-4" aria-hidden="true" />}
      <span aria-live="polite">{copied ? t("Link copied") : t("Share")}</span>
    </button>
  );
}
