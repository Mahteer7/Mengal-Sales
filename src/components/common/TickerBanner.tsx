import React from 'react';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   TickerBanner — Scrolling text marquee (cosmetics-focused)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

export default function TickerBanner() {
  const content = [
    '100% Original Cosmetics',
    'COD Available',
    'Trusted by 10,000+ Customers',
    'Easy Returns',
    'Dermatologist Tested',
    'Same Day Dispatch',
    'Skincare • Makeup • Haircare',
  ];

  // Duplicate for seamless infinite scroll
  const duplicatedContent = [...content, ...content, ...content];

  return (
    <div className="w-full bg-brand-black text-white py-2.5 overflow-hidden flex relative">
      <div className="flex whitespace-nowrap animate-ticker ticker-track">
        {duplicatedContent.map((text, idx) => (
          <React.Fragment key={idx}>
            <span className="text-[12px] font-semibold tracking-widest uppercase px-6">
              {text}
            </span>
            <span className="text-brand-orange">·</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
