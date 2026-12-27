const ID = ((import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined) ?? "").trim().toUpperCase();
const enabled = /^G-[A-Z0-9]{6,15}$/.test(ID) && ID !== "G-XXXXXXXXXX";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function initGA4() {
  if (!enabled || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js only understands the arguments object, not an array
    window.dataLayer!.push(arguments);
  };
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
  document.head.appendChild(script);
  window.gtag("js", new Date());
  window.gtag("config", ID, { send_page_view: false });
}

export function trackGA4PageView(page: string, language: string) {
  window.gtag?.("event", "page_view", { page_title: page, page_location: window.location.href, language });
}

export function trackGA4Event(name: string, params: Record<string, unknown> = {}) {
  window.gtag?.("event", name, params);
}
