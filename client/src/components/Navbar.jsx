import { useEffect, useState } from 'react';
import { STUDIO_INFO, makeWhatsAppUrl } from '../data/studioInfo';
import { IconInbox, IconMenu, IconWhatsApp, IconX } from './Icons';

export default function Navbar({ enquiryCount, onOpenInbox }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const waHref = makeWhatsAppUrl(
    STUDIO_INFO.phones[0].raw,
    'Hello akmusic.com! I would like to enquire about studio booking / music classes.'
  );

  const navItems = [
    { href: '#services', label: 'Services & Rates' },
    { href: '#studio', label: 'Studio' },
    { href: '#classes', label: 'Music Classes' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#top" className="brand" aria-label="akmusic.com home">
            <span className="brand-mark">
              <img
                src="/images/akmusic-logo.jpg"
                alt="AK Music logo"
                className="brand-logo-img"
              />
            </span>
            <span>
              akmusic<span className="brand-domain">.com</span>
            </span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="nav-links">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="inbox-btn"
              onClick={onOpenInbox}
              title="View saved enquiries from database"
            >
              <IconInbox size={15} />
              <span className="hide-mobile">Enquiries</span>
              <span className="inbox-badge">{enquiryCount}</span>
            </button>

            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp btn-sm hide-mobile"
            >
              <IconWhatsApp size={15} />
              WhatsApp
            </a>

            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <IconX size={19} /> : <IconMenu size={19} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="btn btn-whatsapp-solid btn-full"
            onClick={() => setMenuOpen(false)}
          >
            <IconWhatsApp size={16} />
            Chat on WhatsApp (7021699393)
          </a>
        </div>
      )}
    </>
  );
}
