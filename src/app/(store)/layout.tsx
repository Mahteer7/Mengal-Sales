'use client';

import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { fadeUp } from '@/lib/animations';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppFAB from '@/components/common/WhatsAppFAB';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Store Layout — wraps all public-facing pages
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isCheckout = pathname === '/checkout';

  return (
    <>
      {/* Navbar includes AnnouncementBar + CartDrawer */}
      {!isCheckout && <Navbar />}

      {/* Page transition wrapper */}
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
        >
          {children}
        </motion.div>
      </AnimatePresence>

      {!isCheckout && <Footer />}
      <WhatsAppFAB />
    </>
  );
}
