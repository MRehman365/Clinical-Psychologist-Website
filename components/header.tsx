"use client";

import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";
import { Burst, Button, Chevron } from "./ui";

export function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The menu button is hidden on wide screens, so the open menu must close too.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 80rem)");
    const onChange = () => menu.current?.close();
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  const closeMenu = () => menu.current?.close();  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-5 sm:px-[30px]">
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-[100px] backdrop-blur-xl transition-opacity duration-300 [mask-image:linear-gradient(black_70%,transparent)] ${scrolled ? "opacity-100" : "opacity-0"}`}
      />

      <div className="relative mx-auto grid h-[60px] max-w-[1365px] grid-cols-[1fr_auto_1fr] items-center rounded-full bg-white pr-[5px] pl-5">
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex">
            {nav.map((item) => (
              <li key={item.label} className="group relative">
                <a
                  href={item.href}
                  className="flex h-[60px] items-center gap-2 px-3 text-sm font-semibold hover:text-ink"
                >
                  {item.label}
                  {item.children && (
                    <Chevron className="size-3 rotate-90 transition-transform duration-300 group-hover:-rotate-90" />
                  )}
                </a>
                {item.children && (
                  <div className="invisible absolute top-full left-0 translate-y-2 pt-2 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <ul
                      className={`rounded-card bg-white p-4 shadow-[0_20px_60px_rgba(53,42,68,0.12)] ${item.children.length > 6 ? "grid w-[440px] grid-cols-2" : "w-[220px]"}`}
                    >
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <a
                            href={child.href}
                            className="block rounded-xl px-4 py-2 font-medium hover:bg-mint hover:text-ink"
                          >
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          aria-label="Open menu"
          aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}
          className="relative size-10 cursor-pointer xl:hidden"
        >
          <span className="absolute top-4 left-2 h-px w-6 bg-ink" />
          <span className="absolute top-6 left-2 h-px w-6 bg-ink" />
        </button>

        <a
          href="#top"
          className="flex items-center gap-2 font-serif text-xl whitespace-nowrap text-ink sm:text-2xl"
        >
          <Burst className="size-[26px]" />
          {site.name}
        </a>

        <div className="justify-self-end">
          <Button href="#book" className="max-sm:hidden">
            Book a session
          </Button>
          <a
            href="#book"
            aria-label="Book a session"
            className="grid size-[50px] place-items-center rounded-full bg-ink text-mint sm:hidden"
          >
            <Chevron className="size-3.5" />
          </a>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        data-lenis-prevent
        onClick={(event) => {
          // Only the backdrop reports the dialog itself as the target.
          if (event.target === event.currentTarget) closeMenu();
        }}
        className="drawer fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-[min(86vw,380px)] max-w-none overflow-y-auto overscroll-contain rounded-r-card bg-cream text-body"
      >
        <div className="flex min-h-full flex-col p-6">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 font-serif text-xl text-ink">
              <Burst className="size-[26px]" />
              {site.name}
            </span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={closeMenu}
              className="relative -mr-2 size-11 shrink-0 cursor-pointer rounded-full bg-white"
            >
              <span className="absolute top-1/2 left-1/2 h-px w-5 -translate-x-1/2 rotate-45 bg-ink" />
              <span className="absolute top-1/2 left-1/2 h-px w-5 -translate-x-1/2 -rotate-45 bg-ink" />
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-6">
            <ul className="divide-y divide-line">
              {nav.map((item, index) => (
                <li
                  key={item.label}
                  style={{ "--i": index } as React.CSSProperties}
                  className="drawer-item py-3"
                >
                  <a
                    href={item.href}
                    onClick={closeMenu}
                    className="block py-1 font-serif text-[26px] leading-tight text-ink"
                  >
                    {item.label}
                  </a>
                  {item.children && (
                    <ul className="mt-1">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <a
                            href={child.href}
                            onClick={closeMenu}
                            className="block py-2 text-[15px]"
                          >
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#book"
            onClick={closeMenu}
            style={{ "--i": nav.length } as React.CSSProperties}
            className="drawer-item mt-auto block shrink-0 rounded-full bg-ink px-6 py-4 text-center font-semibold text-mint"
          >
            Book a session
          </a>
        </div>
      </dialog>
    </header>
  );
}
