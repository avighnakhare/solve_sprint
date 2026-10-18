"use client";

import { useEffect } from "react";

export function HomeInteractions() {
  useEffect(() => {
    const menu = document.querySelector<HTMLDetailsElement>(".ss-home .ss-mobile-menu");
    if (!menu) return;

    const close = () => { menu.open = false; };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !menu.open) return;
      close();
      menu.querySelector("summary")?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!menu.contains(event.target as Node)) close();
    };
    const onFocusOut = (event: FocusEvent) => {
      if (!menu.contains(event.relatedTarget as Node | null)) close();
    };
    const links = [...menu.querySelectorAll("a")];
    links.forEach(link => link.addEventListener("click", close));
    menu.addEventListener("focusout", onFocusOut);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      links.forEach(link => link.removeEventListener("click", close));
      menu.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return null;
}
