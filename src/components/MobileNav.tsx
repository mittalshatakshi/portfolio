"use client";

import { useEffect, useState } from "react";
import { IconMenu, IconX } from "@/components/Icons";

interface NavItem {
  href: string;
  label: string;
}

export default function MobileNav({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-edge text-muted transition-colors hover:border-accent/50 hover:text-accent"
      >
        {open ? <IconX /> : <IconMenu />}
      </button>
      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-14 z-40 border-b border-edge bg-canvas/95 backdrop-blur"
        >
          <nav aria-label="Mobile" className="container-site py-3">
            <ul role="list" className="flex flex-col gap-1 font-mono text-sm">
              {items.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-3 py-2.5 text-muted transition-colors hover:bg-surface hover:text-accent"
                  >
                    <span aria-hidden="true" className="text-accent">
                      ./
                    </span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </div>
  );
}
