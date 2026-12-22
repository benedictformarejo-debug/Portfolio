// Desktop sidebar state lives on <html data-side="closed"> so CSS can apply it before first paint.
const KEY = "sidebar";
const EVENT = "sidebarchange";

// Runs inline in the root layout, before the page paints.
export const SIDEBAR_SCRIPT = `try{if(localStorage.getItem("${KEY}")==="closed")document.documentElement.dataset.side="closed"}catch{}`;

export const isCollapsed = () => document.documentElement.dataset.side === "closed";

export function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}

export function setCollapsed(closed: boolean) {
  if (closed) document.documentElement.dataset.side = "closed";
  else delete document.documentElement.dataset.side;
  try {
    localStorage.setItem(KEY, closed ? "closed" : "open");
  } catch {
    // Storage can be blocked; the button still works for this visit.
  }
  window.dispatchEvent(new Event(EVENT));
  // Once the slide finishes, let scroll animations re-measure the page.
  setTimeout(() => window.dispatchEvent(new Event("resize")), 300);
}
