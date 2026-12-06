"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navLinks } from "@/data/profile";
import { serviceLandings } from "@/data/service-landings";
import { BrandMark } from "@/components/layout/BrandMark";

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const services = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 16);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setIsOpen(false); toggle.current?.focus(); }
    };
    window.addEventListener("keydown", escape);
    return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", escape); };
  }, [isOpen]);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setIsOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);
  const servicesActive = pathname === "/services" || pathname.startsWith("/services/");
  const refreshed = servicesActive || pathname.startsWith("/blog/") || ["/", "/about", "/projects", "/resume", "/contact", "/blog"].includes(pathname);
  return (
    <header className={"site-header" + (refreshed ? " portfolio-header" : "") + (pathname === "/" ? " home-header" : "") + (scrolled ? " is-scrolled" : "")}>
      <div className="container-base site-header-inner">
        <Link href="/" className="brand-symbol" aria-label="Abid Hussain — Home" onClick={() => setIsOpen(false)}><BrandMark /></Link>
        <nav className="hidden items-center gap-7 md:flex lg:gap-9" aria-label="Main navigation">
          {navLinks.map(link => link.href === "/services" ? (
            <details
              key={link.href}
              ref={services}
              className="services-navigation"
              onBlur={event => {
                if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
              }}
              onKeyDown={event => {
                if (event.key !== "Escape" || !event.currentTarget.open) return;
                event.preventDefault();
                event.currentTarget.open = false;
                event.currentTarget.querySelector("summary")?.focus();
              }}
            >
              <summary className="nav-link" data-current={servicesActive}>{link.label} <ChevronDown size={14} aria-hidden="true" /></summary>
              <ul className="services-navigation-links">
                <li><Link href={link.href} aria-current={pathname === link.href ? "page" : undefined} onClick={() => services.current?.removeAttribute("open")}>All services</Link></li>
                {serviceLandings.map(service => {
                  const href = `/services/${service.slug}`;
                  return <li key={service.slug}><Link href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => services.current?.removeAttribute("open")}>{service.shortLabel}</Link></li>;
                })}
              </ul>
            </details>
          ) : <Link key={link.href} href={link.href} className="nav-link" aria-current={pathname === link.href ? "page" : undefined}>{link.label}</Link>)}
        </nav>
        <span className="hidden text-eyebrow text-muted xl:inline-flex">Lahore, PK</span>
        <button ref={toggle} className="mobile-toggle inline-flex md:hidden" aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} aria-controls="mobile-navigation" type="button" onClick={() => setIsOpen(value => !value)}>{isOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}</button>
      </div>
      <nav id="mobile-navigation" className="container-base mobile-nav md:hidden" aria-label="Mobile navigation" hidden={!isOpen}>
        {navLinks.map(link => (
          <div key={link.href}>
            <Link href={link.href} className="nav-link" aria-current={pathname === link.href ? "page" : undefined} onClick={() => setIsOpen(false)}>{link.label}</Link>
            {link.href === "/services" && <ul className="mobile-services-links">
              {serviceLandings.map(service => {
                const href = `/services/${service.slug}`;
                return <li key={service.slug}><Link href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setIsOpen(false)}>{service.shortLabel}</Link></li>;
              })}
            </ul>}
          </div>
        ))}
        <p className="mt-5 border-t border-border pt-5 text-xs text-muted">Based in Lahore. Available for remote hotel projects and agency partnerships.</p>
      </nav>
    </header>
  );
}
