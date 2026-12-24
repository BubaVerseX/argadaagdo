"use client";

import { useLayoutEffect, useRef } from "react";

/**
 * One highlight that slides to the chosen item of a small group (aria-pressed="true" or aria-current).
 * Put the ref on the group and give it the class "glide" (globals.css). Until JavaScript has measured the group,
 * and without JavaScript, each item keeps its own normal "selected" look, so nothing flashes.
 */
export function useGlide<T extends HTMLElement>(selected: unknown) {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const box = ref.current;
    if (!box) return;
    const place = () => {
      const on = box.querySelector<HTMLElement>('[aria-pressed="true"], [aria-current="page"], [aria-current="true"]');
      if (!on || !on.offsetWidth) {
        box.removeAttribute("data-glide");
        return;
      }
      box.style.setProperty("--glide-x", `${on.offsetLeft}px`);
      box.style.setProperty("--glide-y", `${on.offsetTop}px`);
      box.style.setProperty("--glide-w", `${on.offsetWidth}px`);
      box.style.setProperty("--glide-h", `${on.offsetHeight}px`);
      if (!box.hasAttribute("data-glide")) {
        // first placement: jump there, slide only from the next change on
        box.setAttribute("data-glide", "still");
        void box.offsetWidth;
        box.setAttribute("data-glide", "on");
      }
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(box);
    for (const item of box.children) ro.observe(item);
    return () => ro.disconnect();
  }, [selected]);

  return ref;
}
