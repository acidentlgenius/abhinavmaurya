"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, Sun } from "lucide-react";
import { nav, site } from "@/content/portfolio";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Header() {
  const [dark, setDark] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));

    const sections = document.querySelectorAll<HTMLElement>("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActive(visible.target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setDark(next);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-[#f6f4ef]/90 backdrop-blur-md dark:border-stone-800 dark:bg-[#0e0f12]/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#hero" className="group flex items-center gap-3">
          <span className="flex size-8 items-center justify-center rounded-full bg-stone-950 font-mono text-xs font-semibold text-stone-50 dark:bg-stone-100 dark:text-stone-950">
            AM
          </span>
          <span className="text-sm font-semibold tracking-tight text-stone-950 dark:text-stone-50">
            {site.name}
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Sections">
          {nav.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-current={active === item.id ? "true" : undefined}
              className={`rounded-full px-3 py-1.5 text-sm transition-colors ${
                active === item.id
                  ? "bg-stone-950 text-stone-50 dark:bg-stone-100 dark:text-stone-950"
                  : "text-stone-600 hover:bg-stone-200/70 hover:text-stone-950 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-50"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            className="text-stone-700 hover:bg-stone-200/70 dark:text-stone-200 dark:hover:bg-stone-800"
          >
            {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-stone-700 hover:bg-stone-200/70 dark:text-stone-200 dark:hover:bg-stone-800"
                aria-label="Open menu"
              >
                <Menu className="size-4" />
              </Button>
            </SheetTrigger>
            <SheetContent className="w-72 bg-[#f6f4ef] dark:bg-[#0e0f12]">
              <SheetHeader>
                <SheetTitle>{site.name}</SheetTitle>
                <SheetDescription>AI Lead · LLM agents and Document AI</SheetDescription>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-1 px-4" aria-label="Mobile sections">
                {nav.map((item) => (
                  <SheetClose asChild key={item.id}>
                    <a
                      href={item.href}
                      className="rounded-lg px-3 py-3 text-base text-stone-800 hover:bg-stone-200/70 dark:text-stone-100 dark:hover:bg-stone-800"
                    >
                      {item.label}
                    </a>
                  </SheetClose>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
