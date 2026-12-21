import { workSection } from "./catalogue.js";

const cleanPath = (url) => url.split("?")[0].replace(/\/+$/, "") || "/";
export function nextHistoryState(
  previous,
  from,
  href,
  currentScroll,
  options = {},
) {
  const source = cleanPath(from),
    destination = cleanPath(href);
  const next = {
    scroll: options.scroll ?? 0,
  };
  if (source === "/work" && destination.startsWith("/work/")) {
    next.returnTo = workSection(from).href;
    next.returnScroll = currentScroll;
  } else if (
    source.startsWith("/work/") &&
    destination.startsWith("/work/") &&
    previous.returnTo
  ) {
    next.returnTo = previous.returnTo;
    next.returnScroll = previous.returnScroll || 0;
  }
  return next;
}
export const canHydrate = (prerenderUrl, currentUrl) =>
  Boolean(prerenderUrl) && prerenderUrl === currentUrl;
