import { CookieSettingsLink } from '@/components/cookie-consent';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Activity } from 'lucide-react';
import { PublicMobileMenu } from '@/components/public-mobile-menu';

const links = [
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/features', label: 'Features' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' }
];

export function BrandLogo({ light = false }: { light?: boolean }) {
  return (
    <span className={`brand ${light ? 'brand-light' : ''}`}>
      <span className="brand-mark"><Activity size={17} strokeWidth={1.6} /></span>
      <span>CoursePulse</span>
    </span>
  );
}

export function PublicHeader() {
  return <header className="public-header">
    <Link style={{ minHeight: 44, display: "inline-flex", alignItems: "center" }} href="/" aria-label="CoursePulse home" className="shrink-0">
      <BrandLogo />
    </Link>
    <nav className="public-nav" aria-label="Main navigation">{links.map(link => <Link style={{ minHeight: 44, display: "inline-flex", alignItems: "center" }} key={link.href} href={link.href}>{link.label}</Link>)}</nav>
    <div className="public-header-actions shrink-0">
      <Link style={{ minHeight: 44, display: "inline-flex", alignItems: "center" }} href="/login" aria-label="Student / Teacher sign in">Sign in</Link>
      <Link style={{ minHeight: 44, display: "inline-flex", alignItems: "center" }} className="button primary" href="/signup">Create account</Link>
    </div>
    <PublicMobileMenu />
  </header>;
}

export function PublicFooter() {
  return <footer className="public-footer">
    <div className="public-footer-brand">
      <Link style={{ minHeight: 44, display: "inline-flex", alignItems: "center" }} href="/" aria-label="CoursePulse home"><BrandLogo /></Link>
      <p>Course feedback, reviewed with care.</p>
    </div>
    <div className="public-footer-links">
      <div><b>Product</b><Link href="/#how-it-works">How it works</Link><Link href="/features">Features</Link><Link href="/about">About CoursePulse</Link><Link href="/dashboard" aria-label="Open workspace">Open workspace</Link></div>
      <div><b>Account</b><Link href="/signup">Create student account</Link><Link href="/login">Student / Teacher sign in</Link></div>
      <div><b>Help &amp; policies</b><Link href="/contact">Contact</Link><Link href="/support">Support</Link><Link href="/privacy">Privacy policy</Link><Link href="/cookies">Cookie policy</Link><Link href="/terms">Terms</Link><CookieSettingsLink /></div>
    </div>
    <p className="public-footer-bottom">© {new Date().getFullYear()} CoursePulse. Course feedback and learning reports.</p>
  </footer>;
}

export function PublicPage({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children: ReactNode }) {
  return <div className="public-shell"><PublicHeader /><main className="public-document"><div className="public-document-heading"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div><div className="public-document-content">{children}</div></main><PublicFooter /></div>;
}
