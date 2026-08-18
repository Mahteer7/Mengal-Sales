'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Star, Heart } from 'lucide-react';
import { PAKISTANI_CITIES } from '@/lib/mockData';
import { staggerContainer, staggerItem, fadeUp, scaleIn } from '@/lib/animations';
import SectionHeading from '@/components/common/SectionHeading';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   About Page
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const values = [
  {
    icon: ShieldCheck,
    title: 'Honesty',
    desc: "We never overpromise. If we say 3 days, we mean 3 days.",
  },
  {
    icon: Zap,
    title: 'Speed',
    desc: 'Same day dispatch. Because your time matters to us.',
  },
  {
    icon: Star,
    title: 'Quality',
    desc: 'Every product is checked before it leaves our hands.',
  },
  {
    icon: Heart,
    title: 'Customer First',
    desc: 'We measure success by your satisfaction.',
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* SECTION 1 — Hero */}
      <section className="bg-brand-black py-28 text-center overflow-hidden">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-3xl mx-auto px-4"
        >
          <motion.div variants={staggerItem}>
            <span className="inline-flex items-center px-4 py-2 bg-brand-orange text-white rounded-full text-[14px] font-semibold">
              OUR STORY
            </span>
          </motion.div>
          <motion.h1
            variants={staggerItem}
            className="font-heading text-[48px] md:text-[60px] leading-[1.1] text-white font-bold mt-4"
          >
            Delivering Beauty to Every
            <br />
            <span className="text-brand-orange">Corner of Pakistan</span>
          </motion.h1>
          <motion.p
            variants={staggerItem}
            className="text-gray-400 text-[18px] leading-[1.7] max-w-xl mx-auto mt-4"
          >
            Founded with one simple mission: make premium beauty and skincare
            products accessible to everyone, everywhere in Pakistan.
          </motion.p>
        </motion.div>
      </section>

      {/* SECTION 2 — Story */}
      <section className="py-20 max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <SectionHeading tag="WHO WE ARE" title="The Mengal Sales Story" />
            <div className="mt-5 space-y-4 text-[16px] leading-[1.7] text-brand-gray">
              <p>
                Mengal Sales was born from a simple observation — premium beauty
                products shouldn't be hard to find or afford in Pakistan. We started
                as a small team passionate about skincare, makeup, and fragrances,
                driven by the desire to bring authentic cosmetics to every Pakistani.
              </p>
              <p>
                We understand Pakistan. We know that Cash on Delivery isn't just a payment
                method here — it's a trust signal. Whether you're ordering skincare in
                Quetta, makeup in Multan, or fragrances in Karachi — we deliver with
                care and speed.
              </p>
              <p>
                Today, Mengal Sales serves thousands of beauty enthusiasts across Pakistan.
                Every order we dispatch carries our promise: genuine products, careful
                packaging, and delivery you can actually count on.
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden shadow-card aspect-[6/5]"
          >
            <Image
              src="https://images.unsplash.com/photo-1553413077-190dd305871c?w=600&h=500&fit=crop"
              alt="Mengal Sales warehouse"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* SECTION 3 — Values */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeading
            tag="WHAT WE STAND FOR"
            title="Our Core Values"
            align="center"
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  variants={scaleIn}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="bg-white rounded-xl p-6 text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-orange-100 mx-auto flex items-center justify-center">
                    <Icon size={26} className="text-brand-orange" />
                  </div>
                  <h3 className="font-heading font-bold text-[20px] leading-[1.4] text-brand-black mt-4">
                    {v.title}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-brand-gray mt-2">{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4 — Coverage */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeading
            tag="WHERE WE DELIVER"
            title="We Deliver Nationwide"
            subtitle="Covering all major cities and expanding every day"
            align="center"
          />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="flex flex-wrap justify-center gap-3 mt-10"
          >
            {PAKISTANI_CITIES.map((city) => (
              <motion.span
                key={city}
                variants={staggerItem}
                className="bg-orange-50 text-brand-orange rounded-full px-4 py-2 text-[14px] font-medium border border-orange-100"
              >
                {city}
              </motion.span>
            ))}
          </motion.div>
          <p className="mt-8 text-center text-brand-gray text-[14px]">
            Don&apos;t see your city? We&apos;re expanding rapidly.{' '}
            <a
              href="https://wa.me/923001234567"
              target="_blank"
              rel="noreferrer"
              className="text-brand-orange hover:underline font-medium"
            >
              Contact us on WhatsApp
            </a>{' '}
            to check availability.
          </p>
        </div>
      </section>
    </div>
  );
}
