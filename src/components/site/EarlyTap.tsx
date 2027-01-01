"use client";
import { useSyncExternalStore } from "react";

// On a slow connection the questions show before they work. This remembers a tap made in between, and Planner applies it.
const early = `document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".plan-options button");if(!b||window.planReady)return;var all=[].slice.call(b.parentNode.children);all.forEach(function(x){x.setAttribute("aria-pressed",x===b)});window.planTap=all.indexOf(b)})`;
const still = () => () => {};

/** Only in the HTML the server sends. Arriving from another page doesn't need it, and React warns about scripts made in the browser. */
export default function EarlyTap() {
  const server = useSyncExternalStore(still, () => false, () => true);
  return server ? <script dangerouslySetInnerHTML={{ __html: early }} /> : null;
}
