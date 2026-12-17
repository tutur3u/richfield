"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { CTA_BOX } from "@/app/_components/magazine/primitives/cta-link";
import { SHOP_PLATFORMS, type ShopPlatform } from "@/content/shops";

// A button that discloses links to the official online shops. Plain links in a
// disclosure (not role="menu"), so Tab and screen readers work as usual; Escape
// closes it and returns focus to the button. Following a link leaves it open, so focus is kept
// for when the visitor comes back to this tab.
export function ShopMenu({
  platforms = SHOP_PLATFORMS,
}: {
  platforms?: readonly ShopPlatform[];
}) {
  const t = useTranslations("ops.retailerWall.shops");
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const visible = platforms.filter((group) => group.shops.length > 0);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  if (visible.length === 0) return null;

  return (
    <div
      ref={rootRef}
      className="relative z-20 w-fit"
      onBlur={(event) => {
        // relatedTarget is null when a tap lands on something unfocusable; the
        // pointerdown listener handles that case.
        const next = event.relatedTarget as Node | null;
        if (next && !rootRef.current?.contains(next)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        setOpen(false);
        buttonRef.current?.focus();
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        className={`${CTA_BOX} min-h-11`}
      >
        {t("button")}
        <span aria-hidden>{open ? "▴" : "▾"}</span>
      </button>
      <div
        id={listId}
        hidden={!open}
        className="absolute left-0 top-full mt-2 min-w-full rounded-sm border border-line bg-cream p-2 shadow-[0_18px_40px_-20px_rgb(5_67_114/0.45)]"
      >
        {visible.map((group, index) => (
          <div key={group.platform} className={index > 0 ? "mt-2 border-t border-line pt-2" : ""}>
            <p id={`${listId}-${index}`} className="px-3 py-1 text-[12px] font-bold text-ink-soft">
              {group.platform}
            </p>
            <ul aria-labelledby={`${listId}-${index}`}>
              {group.shops.map((shop) => (
                <li key={shop.href}>
                  <a
                    href={shop.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center justify-between gap-6 whitespace-nowrap rounded-sm px-3 text-[15px] font-semibold text-ink transition-colors hover:bg-paper hover:text-accent-ink focus-visible:bg-paper focus-visible:text-accent-ink"
                  >
                    {shop.name}
                    <span aria-hidden>↗</span>
                    <span className="sr-only">{t("newTab")}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
