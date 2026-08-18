'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   CountdownTimer — Time remaining display with flip animation
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

interface CountdownTimerProps {
  targetDate: Date | string;
  label?: string;
  onExpire?: () => void;
  variant?: 'dark' | 'orange';
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function CountdownTimer({
  targetDate,
  label = 'Flash Sale Ends In',
  onExpire,
  variant = 'dark',
}: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    const target = new Date(targetDate).getTime();

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0) {
        setExpired(true);
        if (onExpire) onExpire();
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    };

    // Initial calculation
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      const remaining = calculateTimeLeft();
      setTimeLeft(remaining);
      if (remaining.days === 0 && remaining.hours === 0 && remaining.minutes === 0 && remaining.seconds === 0) {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate, onExpire]);

  if (expired) return null;

  const bgClass = variant === 'dark' ? 'bg-brand-black text-white' : 'bg-brand-orange text-white';

  const timeBlocks = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Mins', value: timeLeft.minutes },
    { label: 'Secs', value: timeLeft.seconds },
  ];

  return (
    <div className="flex flex-col items-start gap-3">
      {label && <p className="text-[14px] font-semibold text-brand-black uppercase tracking-wider">{label}</p>}
      <div className="flex items-center gap-3">
        {timeBlocks.map((block, idx) => (
          <div key={block.label} className="flex flex-col items-center">
            <div className={`w-14 h-14 md:w-16 md:h-16 flex items-center justify-center rounded-lg shadow-card relative overflow-hidden ${bgClass}`}>
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={block.value}
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="font-heading text-[24px] md:text-[32px] font-bold absolute"
                >
                  {block.value.toString().padStart(2, '0')}
                </motion.span>
              </AnimatePresence>
            </div>
            <span className="text-[10px] md:text-[12px] font-semibold uppercase tracking-wider text-brand-gray mt-2">
              {block.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
