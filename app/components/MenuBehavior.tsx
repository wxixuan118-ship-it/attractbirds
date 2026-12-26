"use client";
import { useEffect } from "react";

/** Closes open header menus on Escape, on a click elsewhere and after following a link. The menus themselves need no JavaScript. */
export function MenuBehavior() {
  useEffect(() => {
    const openMenus = () => document.querySelectorAll<HTMLDetailsElement>(".site-header details[open]");
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element;
      openMenus().forEach((menu) => { if (!menu.contains(target) || target.closest("a")) menu.open = false; });
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // Innermost first: Escape closes one level and returns focus to the control that opened it.
      const menu = [...openMenus()].pop();
      if (!menu) return;
      menu.open = false;
      menu.querySelector("summary")?.focus();
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("click", onClick); document.removeEventListener("keydown", onKey); };
  }, []);
  return null;
}
