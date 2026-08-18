'use client';

import React from 'react';
import PageWrapper from '@/components/common/PageWrapper';
import SectionHeading from '@/components/common/SectionHeading';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Input from '@/components/ui/Input';
import { SkeletonBox, SkeletonText, SkeletonCard } from '@/components/ui/Skeleton';
import ProductCard from '@/components/product/ProductCard';
import StarRating from '@/components/product/StarRating';
import CountdownTimer from '@/components/common/CountdownTimer';
import { useToast } from '@/components/ui/Toast';
import { products } from '@/lib/data';
import WhatsAppFAB from '@/components/common/WhatsAppFAB';
import { Search } from 'lucide-react';

export default function DesignSystemPage() {
  const toast = useToast();

  return (
    <PageWrapper className="bg-brand-light">
      <SectionHeading
        tag="Reference"
        title="Mengal Sales Design System"
        subtitle="Comprehensive showcase of all UI components, tokens, and interactions."
      />

      <div className="space-y-24">
        {/* ── Colors ── */}
        <section>
          <h3 className="font-heading text-h3 mb-6">Colors</h3>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            <ColorSwatch name="Orange" hex="#E8591A" bgClass="bg-brand-orange" textClass="text-white" />
            <ColorSwatch name="Amber" hex="#F5A623" bgClass="bg-brand-amber" textClass="text-brand-black" />
            <ColorSwatch name="Black" hex="#1A1A1A" bgClass="bg-brand-black" textClass="text-white" />
            <ColorSwatch name="Gray" hex="#6B7280" bgClass="bg-brand-gray" textClass="text-white" />
            <ColorSwatch name="Light" hex="#FAFAFA" bgClass="bg-brand-light" textClass="text-brand-black border" />
            <ColorSwatch name="Surface" hex="#FFFFFF" bgClass="bg-brand-surface" textClass="text-brand-black border" />
          </div>
        </section>

        {/* ── Typography ── */}
        <section>
          <h3 className="font-heading text-h3 mb-6">Typography</h3>
          <div className="bg-white p-8 rounded-xl shadow-card space-y-8">
            <div className="space-y-2">
              <span className="text-brand-gray text-sm font-mono">text-display (56px) - Plus Jakarta Sans</span>
              <div className="font-heading text-[56px] leading-[1.1] font-bold">Display Heading</div>
            </div>
            <div className="space-y-2">
              <span className="text-brand-gray text-sm font-mono">text-h1 (40px) - Plus Jakarta Sans</span>
              <h1 className="font-heading text-[40px] leading-[1.2] font-bold">Heading Level 1</h1>
            </div>
            <div className="space-y-2">
              <span className="text-brand-gray text-sm font-mono">text-h2 (32px) - Plus Jakarta Sans</span>
              <h2 className="font-heading text-[32px] leading-[1.25] font-semibold">Heading Level 2</h2>
            </div>
            <div className="space-y-2">
              <span className="text-brand-gray text-sm font-mono">text-h3 (24px) - Plus Jakarta Sans</span>
              <h3 className="font-heading text-[24px] leading-[1.3] font-semibold">Heading Level 3</h3>
            </div>
            <div className="space-y-2">
              <span className="text-brand-gray text-sm font-mono">text-h4 (20px) - Plus Jakarta Sans</span>
              <h4 className="font-heading text-[20px] leading-[1.4] font-semibold">Heading Level 4</h4>
            </div>
            <div className="space-y-2">
              <span className="text-brand-gray text-sm font-mono">text-body-lg (18px) - Inter</span>
              <p className="font-body text-[18px] leading-[1.7]">Large body text for introductory paragraphs.</p>
            </div>
            <div className="space-y-2">
              <span className="text-brand-gray text-sm font-mono">text-body (16px) - Inter</span>
              <p className="font-body text-[16px] leading-[1.7]">Standard body text for most content blocks.</p>
            </div>
            <div className="space-y-2">
              <span className="text-brand-gray text-sm font-mono">text-body-sm (14px) - Inter</span>
              <p className="font-body text-[14px] leading-[1.6]">Small body text for secondary information.</p>
            </div>
            <div className="space-y-2">
              <span className="text-brand-gray text-sm font-mono">text-caption (12px) - Inter</span>
              <p className="font-body text-[12px] leading-[1.5] uppercase tracking-wider text-brand-gray">Caption Text</p>
            </div>
          </div>
        </section>

        {/* ── Buttons ── */}
        <section>
          <h3 className="font-heading text-h3 mb-6">Buttons</h3>
          <div className="bg-white p-8 rounded-xl shadow-card space-y-8">
            <div className="flex flex-wrap gap-4 items-center">
              <Button variant="primary" size="md">Primary Button</Button>
              <Button variant="secondary" size="md">Secondary Button</Button>
              <Button variant="outline" size="md">Outline Button</Button>
              <Button variant="ghost" size="md">Ghost Button</Button>
              <Button variant="danger" size="md">Danger Button</Button>
            </div>
            <div className="flex flex-wrap gap-4 items-center">
              <Button size="sm">Small (sm)</Button>
              <Button size="md">Medium (md)</Button>
              <Button size="lg">Large (lg)</Button>
              <Button size="xl">Extra Large (xl)</Button>
            </div>
            <div className="flex flex-wrap gap-4 items-center">
              <Button loading>Loading State</Button>
              <Button disabled>Disabled State</Button>
              <Button icon={<Search className="w-4 h-4" />}>With Icon</Button>
            </div>
          </div>
        </section>

        {/* ── Badges ── */}
        <section>
          <h3 className="font-heading text-h3 mb-6">Badges</h3>
          <div className="bg-white p-8 rounded-xl shadow-card flex flex-wrap gap-4">
            <Badge variant="cod" />
            <Badge variant="sale" />
            <Badge variant="new" />
            <Badge variant="hot" />
            <Badge variant="free-ship" />
            <Badge variant="out-stock" />
            <Badge variant="low-stock" />
            <Badge variant="success" label="Verified" />
            <Badge variant="info" label="Pre-order" />
            <Badge variant="custom" label="Custom Badge" className="bg-purple-100 text-purple-800" />
          </div>
        </section>

        {/* ── Inputs ── */}
        <section>
          <h3 className="font-heading text-h3 mb-6">Form Inputs</h3>
          <div className="bg-white p-8 rounded-xl shadow-card grid md:grid-cols-2 gap-8">
            <Input label="Standard Input" placeholder="Enter your name" hint="This is a hint message." />
            <Input label="With Icon" placeholder="Search..." iconPrefix={<Search className="w-4 h-4" />} />
            <Input label="Error State" placeholder="Email address" error="Please enter a valid email." defaultValue="invalid-email" />
            <Input label="Success State" placeholder="Username" success="Username is available!" defaultValue="mengalsales" />
          </div>
        </section>

        {/* ── Skeletons ── */}
        <section>
          <h3 className="font-heading text-h3 mb-6">Skeletons</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-card space-y-6">
              <SkeletonBox width="100%" height="40px" />
              <SkeletonText lines={4} />
            </div>
            <div className="w-64">
              <SkeletonCard />
            </div>
          </div>
        </section>

        {/* ── Toasts & Interactions ── */}
        <section>
          <h3 className="font-heading text-h3 mb-6">Toasts & Feedback</h3>
          <div className="bg-white p-8 rounded-xl shadow-card flex gap-4">
            <Button onClick={() => toast.success('Item added to cart successfully!')} variant="outline" className="text-feedback-success border-feedback-success hover:bg-feedback-success hover:text-white">
              Success Toast
            </Button>
            <Button onClick={() => toast.error('Failed to process payment.')} variant="outline" className="text-feedback-error border-feedback-error hover:bg-feedback-error hover:text-white">
              Error Toast
            </Button>
            <Button onClick={() => toast.info('Your order has been dispatched.')} variant="outline" className="text-feedback-info border-feedback-info hover:bg-feedback-info hover:text-white">
              Info Toast
            </Button>
            <Button onClick={() => toast.success('Item removed', { label: 'Undo', onClick: () => console.log('undo') })} variant="secondary">
              Toast w/ Action
            </Button>
          </div>
        </section>

        {/* ── Components ── */}
        <section>
          <h3 className="font-heading text-h3 mb-6">Complex Components</h3>
          <div className="space-y-12">
            <div>
              <h4 className="text-sm font-semibold text-brand-gray mb-4 uppercase tracking-wider">Product Cards</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {products.slice(0, 3).map(p => <ProductCard key={p.id} {...p} />)}
              </div>
            </div>

            <div className="flex gap-16">
              <div>
                <h4 className="text-sm font-semibold text-brand-gray mb-4 uppercase tracking-wider">Star Rating</h4>
                <div className="space-y-4">
                  <StarRating rating={4.5} reviewCount={128} size="md" />
                  <StarRating rating={3} interactive size="lg" />
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-brand-gray mb-4 uppercase tracking-wider">Countdown Timer</h4>
                {/* Fixed target date 2 days from now to always show something */}
                <CountdownTimer targetDate={new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString()} variant="orange" />
              </div>
            </div>
          </div>
        </section>

      </div>
      
      {/* WhatsAppFAB is automatically injected by Layout, but this confirms it's there. */}
      <WhatsAppFAB />
    </PageWrapper>
  );
}

function ColorSwatch({ name, hex, bgClass, textClass }: { name: string; hex: string; bgClass: string; textClass: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div className={`h-24 rounded-lg flex items-end p-3 ${bgClass} shadow-sm`}>
        <span className={`text-[12px] font-semibold uppercase tracking-wider ${textClass}`}>{name}</span>
      </div>
      <span className="text-[14px] font-mono text-brand-gray">{hex}</span>
    </div>
  );
}
