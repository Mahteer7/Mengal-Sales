'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle, Mail, ChevronDown, CheckCircle2 } from 'lucide-react';
import { fadeUp } from '@/lib/animations';
import SectionHeading from '@/components/common/SectionHeading';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Contact Page
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const faqs = [
  {
    q: 'How long does delivery take?',
    a: 'We deliver to most major Pakistani cities in 3–5 business days. Remote areas may take 5–7 days.',
  },
  {
    q: 'Is Cash on Delivery available everywhere?',
    a: "Yes! COD is available for all cities we cover. Pay the rider when your package arrives.",
  },
  {
    q: 'How do I return a product?',
    a: "Contact us within 7 days of delivery via WhatsApp or email. We'll arrange a free pickup.",
  },
  {
    q: 'Can I change my order after placing it?',
    a: 'Yes, contact us within 2 hours of placing your order. After dispatch we cannot make changes.',
  },
  {
    q: 'What courier services do you use?',
    a: 'We use Leopards Courier, TCS, and M&P (Trax) depending on your location.',
  },
  {
    q: 'Is my personal information safe?',
    a: 'Absolutely. We never share your data with third parties and use secure encryption for all transactions.',
  },
  {
    q: 'Do you offer bulk or wholesale orders?',
    a: 'Yes! For bulk orders of 10+ items contact us on WhatsApp for special pricing.',
  },
  {
    q: 'How do I track my order?',
    a: 'Visit our Track Order page and enter your Order ID or phone number.',
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-100">
      <button
        className="flex justify-between items-center py-4 w-full text-left cursor-pointer group"
        onClick={() => setOpen(!open)}
      >
        <span className="font-medium text-brand-black text-[15px] group-hover:text-brand-orange transition-colors pr-4">
          {q}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="flex-shrink-0"
        >
          <ChevronDown size={20} className="text-brand-gray" />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="text-[14px] leading-[1.7] text-brand-gray pb-4">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ContactPage() {
  const [formLoading, setFormLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setFormLoading(false);
    setSubmitted(true);
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-brand-light py-14 text-center">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeading
            tag="GET IN TOUCH"
            title="We're Here to Help"
            subtitle="Reach out and we'll get back to you as soon as possible"
            align="center"
          />
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* LEFT — Info + FAQ */}
          <div>
            {/* Contact Cards */}
            <div className="space-y-4 mb-10">
              {/* Phone */}
              <div className="bg-white rounded-xl shadow-card p-5 flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                  <Phone size={22} className="text-brand-orange" />
                </div>
                <div>
                  <p className="font-semibold text-brand-black text-[15px]">Call Us</p>
                  <p className="text-[14px] text-brand-gray mt-0.5">+92-300-1234567</p>
                  <p className="text-[12px] text-brand-gray mt-0.5">Mon–Sat, 9AM–9PM</p>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="bg-white rounded-xl shadow-card p-5 flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <MessageCircle size={22} className="text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-brand-black text-[15px]">WhatsApp</p>
                  <p className="text-[14px] text-brand-gray mt-0.5">Chat with us directly</p>
                  <Button
                    variant="primary"
                    size="sm"
                    className="mt-2 bg-[#25D366] border-[#25D366] hover:bg-[#1fb855]"
                    onClick={() => window.open('https://wa.me/923001234567')}
                  >
                    Chat Now →
                  </Button>
                </div>
              </div>

              {/* Email */}
              <div className="bg-white rounded-xl shadow-card p-5 flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Mail size={22} className="text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-brand-black text-[15px]">Email Us</p>
                  <p className="text-[14px] text-brand-gray mt-0.5">support@mengalsales.pk</p>
                  <p className="text-[12px] text-brand-gray mt-0.5">Reply within 24 hours</p>
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div>
              <SectionHeading title="Frequently Asked Questions" />
              <div className="mt-6">
                {faqs.map((faq) => (
                  <FAQItem key={faq.q} q={faq.q} a={faq.a} />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — Contact Form */}
          <div>
            <div className="bg-white rounded-xl shadow-card p-8 sticky top-24">
              <h2 className="font-heading text-[28px] font-bold text-brand-black">
                Send Us a Message
              </h2>
              <p className="text-brand-gray text-[14px] mt-1 mb-6">
                We typically reply within a few hours
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  label="Full Name *"
                  placeholder="e.g. Ahmed Khan"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <Input
                  label="Email or Phone *"
                  placeholder="you@example.com or 03001234567"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  required
                />
                <div>
                  <label className="block text-[14px] font-medium text-brand-black mb-1.5">
                    Subject
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 rounded-md border border-gray-300 text-[14px] bg-white focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition-all"
                  >
                    <option value="">Select a subject</option>
                    <option value="order-issue">Order Issue</option>
                    <option value="delivery">Delivery Problem</option>
                    <option value="return">Return Request</option>
                    <option value="product">Product Question</option>
                    <option value="general">General Inquiry</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-brand-black mb-1.5">
                    Message *
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Tell us how we can help you..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-md border border-gray-300 text-[14px] focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition-all resize-none"
                  />
                </div>

                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', bounce: 0.4 }}
                      className="bg-green-50 rounded-xl p-5 flex items-center gap-3"
                    >
                      <CheckCircle2 size={32} className="text-feedback-success flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-brand-black text-[15px]">
                          Message sent successfully!
                        </p>
                        <p className="text-[13px] text-brand-gray mt-0.5">
                          We'll get back to you within a few hours.
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div key="button" exit={{ opacity: 0 }}>
                      <Button
                        type="submit"
                        variant="primary"
                        size="xl"
                        fullWidth
                        loading={formLoading}
                        className="mt-2"
                      >
                        Send Message
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
