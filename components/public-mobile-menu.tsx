'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Activity } from 'lucide-react';

const navigationLinks = [
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/features', label: 'Features' },
  { href: '/about', label: 'About' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/cookies', label: 'Cookies' },
  { href: '/contact', label: 'Contact' }
];

export function PublicMobileMenu() {
  const [open, setOpen] = useState(false);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <div className="public-mobile-menu">
      <button
        type="button"
        className="public-mobile-menu-trigger"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={open}
        aria-controls="coursepulse-mobile-navigation"
        onClick={() => setOpen((current) => !current)}
      >
        {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
      </button>
      {open && (
        <div className="public-mobile-menu-panel" id="coursepulse-mobile-navigation">
          <nav aria-label="Mobile navigation">
            {navigationLinks.map((link) => (
              <Link href={link.href} key={link.href} onClick={closeMenu}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="public-mobile-menu-actions">
            <Link href="/login" onClick={closeMenu}>Student / Teacher sign in</Link>
            <Link href="/signup" onClick={closeMenu}>Create student account</Link>
            <Link href="/dashboard" onClick={closeMenu}>
              <Activity size={15} aria-hidden="true" /> Open workspace
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
