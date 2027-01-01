"use client";

import Link from "next/link";
import { useState } from "react";
import { navGroups, site } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-40 border-b border-ocean/10 bg-ivory/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="min-w-0 shrink" onClick={() => setOpen(false)}>
          <p className="font-display text-2xl leading-none text-ocean">{site.shortName}</p>
          <p className="mt-1 max-w-[11.5rem] text-[9px] uppercase leading-tight tracking-[0.12em] text-turquoise sm:max-w-none sm:text-[10px] sm:tracking-[0.18em]">
            {site.wordmarkLine}
          </p>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-ocean lg:flex">
          {navGroups.map((group) => (
            <div
              key={group.label}
              className="relative"
              onMouseEnter={() => setMenu(group.label)}
              onMouseLeave={() => setMenu(null)}
            >
              <button type="button" className="hover:text-turquoise">
                {group.label}
              </button>
              {menu === group.label ? (
                <div className="absolute left-0 top-full min-w-44 rounded-2xl bg-white p-3 shadow-lg ring-1 ring-ocean/10">
                  {group.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block rounded-xl px-3 py-2 hover:bg-sand"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${site.phoneTel}`}
            className="hidden rounded-full border border-ocean/15 px-3 py-2 text-xs text-ocean sm:inline-flex"
          >
            Call
          </a>
          <Link
            href="/book"
            className="rounded-full bg-coral px-3 py-2 text-xs font-semibold text-white sm:px-4 sm:text-sm"
          >
            {site.cta}
          </Link>
          <button
            type="button"
            className="rounded-full border border-ocean/15 px-3 py-2 text-sm lg:hidden"
            aria-expanded={open}
            aria-label="Open menu"
            onClick={() => setOpen((value) => !value)}
          >
            Menu
          </button>
        </div>
      </div>

      {open ? (
        <nav className="border-t border-sand bg-ivory px-4 py-4 lg:hidden">
          <div className="grid gap-4">
            {navGroups.map((group) => (
              <div key={group.label}>
                <p className="text-xs uppercase tracking-[0.18em] text-turquoise">{group.label}</p>
                <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
                  {group.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-lg px-2 py-2 hover:bg-sand"
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
