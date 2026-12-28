"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { MobileDrawer } from "@/components/header/MobileDrawer";
import { Img } from "@/components/ui/Img";
import { SITE } from "@/lib/content";
import { MAIN_NAV, ROUTES, activeNavLabel } from "@/lib/navigation";

export function Header() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeLabel = activeNavLabel(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`site-header${scrolled ? " is-scrolled" : ""}`}
        id="siteHeader"
      >
        <div className="container header-inner">
          <Link
            href={ROUTES.home}
            className="brand-logo"
            aria-label="PARCO Engineers Home"
          >
            <Img src={SITE.logo} alt={SITE.logoAlt} width={173} height={40} priority />
          </Link>

          <nav className="main-nav" aria-label="Primary">
            <ul className="nav-list">
              {MAIN_NAV.map((item) => {
                const isActive = activeLabel === item.label;
                const linkClass = `nav-link${isActive ? " active" : ""}`;

                if (!item.children) {
                  return (
                    <li className="nav-item" key={item.label}>
                      <Link
                        href={item.href}
                        className={linkClass}
                        aria-current={isActive ? "page" : undefined}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li className="nav-item has-dropdown" key={item.label}>
                    <Link
                      href={item.href}
                      className={linkClass}
                      aria-haspopup="true"
                      aria-current={isActive ? "page" : undefined}
                    >
                      {item.label}{" "}
                      <span className="nav-plus" aria-hidden="true">
                        +
                      </span>
                    </Link>
                    <ul className="dropdown-menu">
                      {item.children.map((child) => (
                        <li key={`${child.label}-${child.href}`}>
                          <Link
                            href={child.href}
                            className={
                              isActive && child.href === pathname
                                ? "is-current"
                                : undefined
                            }
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="header-actions">
            <Link href={ROUTES.contact} className="btn btn-primary btn-header main-btn">
              Request a Quote
            </Link>
            <button
              className="mobile-menu-toggle"
              type="button"
              aria-label="Toggle Menu"
              aria-expanded={drawerOpen}
              aria-controls="mobileDrawer"
              onClick={() => setDrawerOpen(true)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        activeLabel={activeLabel}
      />
    </>
  );
}
