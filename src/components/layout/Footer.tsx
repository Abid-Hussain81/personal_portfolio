import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { serviceNavigationLinks } from "@/data/service-landings";
import { siteName } from "@/lib/metadata";
import { BrandMark } from "./BrandMark";
import { Container } from "./Container";
import "./footer.css";

const exploreLinks = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Experience" },
  { href: "/blog", label: "Blog" },
] as const;

export function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-main">
          <div className="footer-intro">
            <Link className="footer-brand" href="/" aria-label={`${siteName} home`}>
              <span className="footer-brand-mark"><BrandMark /></span>
              {siteName}
            </Link>
            <p className="footer-role">{profile.specialization} specializing in TravelTech.</p>
            <p className="footer-location">{profile.location} · Remote worldwide</p>
            <div className="footer-contact">
              <Link className="footer-project-link" href="/contact#contact-form">
                Discuss a project <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <a className="footer-email" href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <p className="footer-label">Explore</p>
            <ul className="footer-links">
              {exploreLinks.map(({ href, label }) => (
                <li key={href}><Link href={href}>{label}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Web development services">
            <Link className="footer-label footer-services-link" href="/services">
              Services <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
            <ul className="footer-links">
              {serviceNavigationLinks.map(({ href, label }) => (
                <li key={href}><Link href={href}>{label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {profile.name}</p>
          <div className="footer-socials">
            <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
