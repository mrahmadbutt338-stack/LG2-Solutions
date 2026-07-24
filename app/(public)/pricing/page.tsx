import type { Metadata } from 'next';
import { generateSEO } from '../../../lib/seo';
import Pricing from '../../../components/sections/Pricing';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = generateSEO({
  title: 'Pricing — Logitrix Solutions',
  description: 'Flexible and transparent pricing for web development, app development, and AI solutions.',
  keywords: ['pricing', 'cost', 'web development cost', 'Logitrix Solutions pricing'],
  url: '/pricing',
});

export default function PricingPage() {
  return (
    <div className="pt-20">
      {/* Pricing Section */}
      <Pricing />

      {/* CTA */}
      <section className="py-24" style={{ background: '#0d0d0c' }}>
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-inter font-black text-white text-3xl mb-4 tracking-tight">
            Need a Custom Plan? <span className="gold-text">Let&apos;s Talk.</span>
          </h2>
          <p className="font-inter text-accent-mid text-lg mb-10 max-w-xl mx-auto opacity-70">
            Book a free 30-minute consultation and we&apos;ll create a tailored package just for you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="btn-gold inline-flex items-center gap-2 px-10 py-4 text-[11px] font-bold tracking-widest uppercase">
              Contact Us <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
