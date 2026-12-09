import { useState } from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { AGENCY_CONTACT } from '../data/agencyData';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="bg-[#18181B] text-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-12 border-b border-zinc-800">
          {/* Brand & Taglines */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              {!logoError ? (
                <div className="rounded-lg bg-white p-1.5 shrink-0">
                  <img
                    src={AGENCY_CONTACT.logoPath}
                    alt="Beacher Media Works logo"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="h-9 w-9 object-contain"
                  />
                </div>
              ) : (
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#6D28D9] font-display text-lg font-bold text-white shrink-0"
                >
                  b
                </span>
              )}
              <span className="font-display text-xl font-bold tracking-tight text-white">
                {AGENCY_CONTACT.brandName}
              </span>
            </div>

            <p className="mt-4 text-sm font-medium text-[#F3E8FF]">
              {AGENCY_CONTACT.tagline}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-400">
              {AGENCY_CONTACT.footerTagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-zinc-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Phone & WhatsApp Details */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-white">Get in Touch</h3>
            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-2.5 text-sm text-zinc-300 select-all tabular-nums">
                <Phone className="h-4 w-4 text-[#F3E8FF] shrink-0" aria-hidden="true" />
                <span>Phone: {AGENCY_CONTACT.phoneDisplay}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-zinc-300 select-all tabular-nums">
                <MessageCircle className="h-4 w-4 text-[#F3E8FF] shrink-0" aria-hidden="true" />
                <span>WhatsApp: {AGENCY_CONTACT.phoneDisplay}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-zinc-400">
          <p>&copy; 2026 Beacher Media Works. All Rights Reserved.</p>
          <p>Creative Digital Marketing Agency</p>
        </div>
      </div>
    </footer>
  );
}
