import { koreaToday } from "../lib/season";

/** Keeps the site's existing visit totals going. One hit per browser session; nothing about the visitor is sent. */
export function countVisit() {
  if (window.location.hostname !== "corea-labs.com") return;
  try {
    if (sessionStorage.getItem("corea_labs_counted")) return;
    sessionStorage.setItem("corea_labs_counted", "1");
  } catch {
    return;
  }
  for (const key of ["global_visits", `day_${koreaToday()}`]) {
    fetch(`https://abacus.jasoncameron.dev/hit/corea-labs.com/${key}`).catch(() => {});
  }
}
