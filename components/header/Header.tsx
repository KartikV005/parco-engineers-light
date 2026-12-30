"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { MobileDrawer } from "@/components/header/MobileDrawer";
import { ChevronRightIcon } from "@/components/ui/icons";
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

                if (!item.children && !item.groups) {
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
                      {item.groups ? (
                        <>
                          <li>
                            <Link
                              href={ROUTES.products}
                              className={pathname === ROUTES.products ? "is-current" : undefined}
                            >
                              All Products
                            </Link>
                          </li>
                          <li className="dropdown-has-sub">
                            <Link
                              href={ROUTES.galvanizedProducts}
                              className={
                                pathname.startsWith(ROUTES.galvanizedProducts)
                                  ? "is-current"
                                  : undefined
                              }
                            >
                              <span>Galvanized Product</span>
                              <ChevronRightIcon className="dropdown-caret" width={14} height={14} aria-hidden="true" />
                            </Link>
                            <ul className="dropdown-submenu">
                              {item.groups.map((group) => (
                                <li className="dropdown-has-sub" key={group.href}>
                                  <Link
                                    href={group.href}
                                    className={
                                      pathname.startsWith(group.href)
                                        ? "is-current"
                                        : undefined
                                    }
                                  >
                                    <span>{group.label}</span>
                                    <ChevronRightIcon
                                      className="dropdown-caret"
                                      width={14}
                                      height={14}
                                      aria-hidden="true"
                                    />
                                  </Link>
                                  <ul className="dropdown-submenu dropdown-submenu--wide">
                                    {group.items.map((prod) => (
                                      <li key={prod.href}>
                                        <Link
                                          href={prod.href}
                                          className={
                                            pathname === prod.href ? "is-current" : undefined
                                          }
                                        >
                                          {prod.label}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </li>
                              ))}
                            </ul>
                          </li>
                          <li>
                            <Link
                              href={ROUTES.siteBarricade}
                              className={pathname === ROUTES.siteBarricade ? "is-current" : undefined}
                            >
                              Site Barricade System
                            </Link>
                          </li>
                          <li>
                            <Link
                              href={ROUTES.galvanizedFencing}
                              className={
                                pathname === ROUTES.galvanizedFencing ? "is-current" : undefined
                              }
                            >
                              Galvanized Fencing System
                            </Link>
                          </li>
                        </>
                      ) : (
                        item.children?.map((child) => (
                          <li key={`${child.label}-${child.href}`}>
                            <Link
                              href={child.href}
                              className={pathname === child.href ? "is-current" : undefined}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))
                      )}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="header-actions">
            <Link href={ROUTES.contact} className="btn btn-primary btn-header main-btn">
              <span>Request a Quote</span>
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
