import { useState } from "react";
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
    <button type="button" onClick={share} className={`inline-flex min-h-11 cursor-pointer items-center rounded border border-line px-4 font-semibold hover:bg-mist ${className}`}>
      <span aria-live="polite">{copied ? t("Link copied") : t("Share")}</span>
    </button>
  );
}
