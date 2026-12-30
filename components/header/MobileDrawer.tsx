"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Img } from "@/components/ui/Img";
import { SITE } from "@/lib/content";
import {
  APPLICATION_RANGE_LINKS,
  GALVANIZED_CATEGORY_TREE,
  ROUTES,
} from "@/lib/navigation";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  activeLabel: string | null;
}

export function MobileDrawer({ open, onClose, activeLabel }: MobileDrawerProps) {
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(
    activeLabel === "Products" || activeLabel === "Application Range"
      ? activeLabel
      : null,
  );
  const [galvanizedOpen, setGalvanizedOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState<string | null>(null);

  const [lastActiveLabel, setLastActiveLabel] = useState(activeLabel);
  if (lastActiveLabel !== activeLabel) {
    setLastActiveLabel(activeLabel);
    setOpenSubMenu(
      activeLabel === "Products" || activeLabel === "Application Range"
        ? activeLabel
        : null,
    );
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

          {/* Nested Products Accordion */}
          <li className="mobile-has-sub">
            <button
              className="mobile-sub-toggle"
              type="button"
              aria-expanded={openSubMenu === "Products"}
              onClick={() => toggleSubMenu("Products")}
            >
              Products <span>{openSubMenu === "Products" ? "−" : "+"}</span>
            </button>
            <div className={`mobile-sub-menu${openSubMenu === "Products" ? " is-open" : ""}`}>
              <Link href={ROUTES.products} onClick={onClose}>
                All Products
              </Link>

              <button
                type="button"
                className="mobile-nested-toggle"
                aria-expanded={galvanizedOpen}
                onClick={() => setGalvanizedOpen((v) => !v)}
              >
                <span>Galvanized Product</span>
                <span>{galvanizedOpen ? "−" : "+"}</span>
              </button>

              <div className={`mobile-nested-list${galvanizedOpen ? " is-open" : ""}`}>
                <Link href={ROUTES.galvanizedProducts} onClick={onClose}>
                  All Galvanized Categories
                </Link>
                {GALVANIZED_CATEGORY_TREE.map((group) => {
                  const isCatOpen = openCategory === group.label;
                  return (
                    <div key={group.href}>
                      <button
                        type="button"
                        className="mobile-nested-toggle"
                        aria-expanded={isCatOpen}
                        onClick={() =>
                          setOpenCategory((prev) =>
                            prev === group.label ? null : group.label,
                          )
                        }
                      >
                        <span>{group.label}</span>
                        <span>{isCatOpen ? "−" : "+"}</span>
                      </button>
                      <div
                        className={`mobile-nested-items mobile-nested-list${
                          isCatOpen ? " is-open" : ""
                        }`}
                      >
                        <Link href={group.href} onClick={onClose}>
                          Overview — {group.label}
                        </Link>
                        {group.items.map((item) => (
                          <Link key={item.href} href={item.href} onClick={onClose}>
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <Link href={ROUTES.siteBarricade} onClick={onClose}>
                Site Barricade System
              </Link>
              <Link href={ROUTES.galvanizedFencing} onClick={onClose}>
                Galvanized Fencing System
              </Link>
            </div>
          </li>

          {/* Application Range Accordion */}
          <li className="mobile-has-sub">
            <button
              className="mobile-sub-toggle"
              type="button"
              aria-expanded={openSubMenu === "Application Range"}
              onClick={() => toggleSubMenu("Application Range")}
            >
              Application Range{" "}
              <span>{openSubMenu === "Application Range" ? "−" : "+"}</span>
            </button>
            <ul
              className={`mobile-sub-menu${
                openSubMenu === "Application Range" ? " is-open" : ""
              }`}
            >
              {APPLICATION_RANGE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={onClose}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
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
          <li>
            <Link
              href={ROUTES.blogs}
              className={activeLabel === "Blogs" ? "active" : undefined}
              onClick={onClose}
            >
              Blogs
            </Link>
          </li>
          <li>
            <Link
              href={ROUTES.contact}
              className={activeLabel === "Contact Us" ? "active" : undefined}
              onClick={onClose}
            >
              Contact Us
            </Link>
          </li>
        </ul>

        <Link
          href={ROUTES.contact}
          className="btn btn-primary mobile-drawer-cta"
          onClick={onClose}
        >
          <span>Request a Quote</span>
        </Link>
      </div>
    </div>
  );
}
