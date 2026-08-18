import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Footer — 4-column grid with brand, links, contact, payments
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Track Order', href: '/track' },
];

const serviceLinks = [
  { label: 'FAQ', href: '/faq' },
  { label: 'Returns & Refunds', href: '/returns' },
  { label: 'Shipping Policy', href: '/shipping' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms & Conditions', href: '/terms' },
];

/* Simple inline SVG social icons */
function FacebookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1 0-5.78 2.92 2.92 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.57 6.33 6.33 0 0 0 9.37 22a6.33 6.33 0 0 0 6.37-6.22V9.4a8.16 8.16 0 0 0 3.85.96V7.64a4.85 4.85 0 0 1-0-.95z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-brand-black text-gray-400">
      {/* Main Footer */}
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 xl:px-16 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8">
          {/* Col 1 — Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-1.5">
              <span className="text-brand-orange font-heading font-extrabold text-xl">MENGAL</span>
              <span className="text-white font-heading font-bold text-xl">SALES</span>
            </div>
            <p className="text-[14px] leading-relaxed">
              Pakistan&apos;s trusted online cosmetics store. Genuine skincare, makeup & beauty products delivered to your doorstep.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { Icon: FacebookIcon, href: '#', label: 'Facebook' },
                { Icon: InstagramIcon, href: '#', label: 'Instagram' },
                { Icon: () => <MessageCircle className="w-5 h-5" />, href: '#', label: 'WhatsApp' },
                { Icon: TikTokIcon, href: '#', label: 'TikTok' },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-gray-400 hover:text-brand-orange transition-colors"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h4 className="text-white font-heading font-semibold text-[16px] mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[14px] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Customer Service */}
          <div>
            <h4 className="text-white font-heading font-semibold text-[16px] mb-4">Customer Service</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[14px] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div>
            <h4 className="text-white font-heading font-semibold text-[16px] mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 mt-0.5 text-brand-orange shrink-0" />
                <span className="text-[14px]">+92-XXX-XXXXXXX</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 mt-0.5 text-brand-orange shrink-0" />
                <span className="text-[14px]">support@mengalsales.pk</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-brand-orange shrink-0" />
                <span className="text-[14px]">Quetta, Balochistan, Pakistan</span>
              </li>
            </ul>
            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/92XXXXXXXXXX?text=Hi,%20I%20need%20help%20with%20my%20order"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366] text-white text-[13px] font-semibold hover:bg-[#20BD5C] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 xl:px-16 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[13px] text-gray-500">
            © {new Date().getFullYear()} Mengal Sales. All rights reserved.
          </p>
          {/* Payment methods */}
          <div className="flex items-center gap-3">
            {['JazzCash', 'EasyPaisa', 'COD', 'Visa', 'Mastercard'].map((method) => (
              <span
                key={method}
                className="px-2.5 py-1 bg-gray-800/60 rounded text-[11px] font-medium text-gray-400"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
