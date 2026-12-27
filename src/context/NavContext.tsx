import { createContext, useContext, type AnchorHTMLAttributes, type MouseEvent } from "react";
import { buildPath, type Page, type Route } from "../lib/route";
import { useTranslation } from "./LanguageContext";

export const NavContext = createContext<(route: Route) => void>(() => {});

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  page: Page;
  festivalId?: string;
}

/** A real link (crawlable, opens in a new tab) that switches pages without a reload. */
export function PageLink({ page, festivalId, onClick, ...rest }: LinkProps) {
  const { language } = useTranslation();
  const navigate = useContext(NavContext);
  const route: Route = { lang: language, page, festivalId };
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    navigate(route);
  };
  return <a {...rest} href={buildPath(route)} onClick={handleClick} />;
}
