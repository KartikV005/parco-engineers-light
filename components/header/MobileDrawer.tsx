"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Img } from "@/components/ui/Img";
import { SITE } from "@/lib/content";
import {
  MOBILE_CAPABILITIES_SUBMENU,
  MOBILE_PRODUCTS_SUBMENU,
  ROUTES,
} from "@/lib/navigation";
import type { NavLink } from "@/types";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  activeLabel: string | null;
}

interface SubMenu {
  label: string;
  items: NavLink[];
}

const SUB_MENUS: Record<string, SubMenu> = {
  Products: { label: "Products", items: MOBILE_PRODUCTS_SUBMENU },
  Capabilities: { label: "Capabilities", items: MOBILE_CAPABILITIES_SUBMENU },
};

export function MobileDrawer({ open, onClose, activeLabel }: MobileDrawerProps) {
  const defaultSubMenu =
    activeLabel && SUB_MENUS[activeLabel] ? activeLabel : null;
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(defaultSubMenu);

  const [lastActiveLabel, setLastActiveLabel] = useState(activeLabel);
  if (lastActiveLabel !== activeLabel) {
    setLastActiveLabel(activeLabel);
    setOpenSubMenu(defaultSubMenu);
  }

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const toggleSubMenu = (label: string) =>
    setOpenSubMenu((current) => (current === label ? null : label));

  return (
    <div
      className={`mobile-drawer${open ? " is-open" : ""}`}
      id="mobileDrawer"
      aria-hidden={!open}
    >
      <div className="mobile-drawer-overlay" onClick={onClose} />
      <div
        className="mobile-drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
      >
        <div className="mobile-drawer-head">
          <Link href={ROUTES.home} className="brand-logo" onClick={onClose}>
            <Img src={SITE.logo} alt={SITE.logoAlt} width={147} height={34} />
          </Link>
          <button
            className="mobile-drawer-close"
            onClick={onClose}
            aria-label="Close Menu"
            type="button"
          >
            &times;
          </button>
        </div>

        <ul className="mobile-nav-list">
          <li>
            <Link
              href={ROUTES.home}
              className={activeLabel === "Home" ? "active" : undefined}
              onClick={onClose}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href={ROUTES.about}
              className={activeLabel === "About Us" ? "active" : undefined}
              onClick={onClose}
            >
              About Us
            </Link>
          </li>

          <li className="mobile-has-sub">
            <button
              className="mobile-sub-toggle"
              type="button"
              aria-expanded={openSubMenu === "Products"}
              onClick={() => toggleSubMenu("Products")}
            >
              Products <span>{openSubMenu === "Products" ? "−" : "+"}</span>
            </button>
            <ul
              className={`mobile-sub-menu${openSubMenu === "Products" ? " is-open" : ""}`}
            >
              {SUB_MENUS.Products.items.map((item) => (
                <li key={`${item.label}-${item.href}`}>
                  <Link href={item.href} onClick={onClose}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </li>

          <li>
            <Link
              href={ROUTES.industries}
              className={activeLabel === "Industries" ? "active" : undefined}
              onClick={onClose}
            >
              Industries
            </Link>
          </li>
          <li>
            <Link
              href={ROUTES.projects}
              className={activeLabel === "Projects" ? "active" : undefined}
              onClick={onClose}
            >
              Projects
            </Link>
          </li>

          <li className="mobile-has-sub">
            <button
              className="mobile-sub-toggle"
              type="button"
              aria-expanded={openSubMenu === "Capabilities"}
              onClick={() => toggleSubMenu("Capabilities")}
            >
              Capabilities <span>{openSubMenu === "Capabilities" ? "−" : "+"}</span>
            </button>
            <ul
              className={`mobile-sub-menu${openSubMenu === "Capabilities" ? " is-open" : ""}`}
            >
              {SUB_MENUS.Capabilities.items.map((item) => (
                <li key={`${item.label}-${item.href}`}>
                  <Link href={item.href} onClick={onClose}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </li>

          <li>
            <Link
              href={ROUTES.contact}
              className={activeLabel === "Contact" ? "active" : undefined}
              onClick={onClose}
            >
              Contact
            </Link>
          </li>
        </ul>

        <Link
          href={ROUTES.contact}
          className="btn btn-primary mobile-drawer-cta"
          onClick={onClose}
        >
          Request a Quote
        </Link>
      </div>
    </div>
  );
}
