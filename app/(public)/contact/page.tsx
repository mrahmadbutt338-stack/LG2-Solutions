import type { Metadata } from 'next';
import { generateSEO } from '../../../lib/seo';
import { Phone, Mail, MapPin, MessageSquare, Clock } from 'lucide-react';
import ContactForm from '../../../components/sections/Contact';

export const metadata: Metadata = generateSEO({
  title: 'Contact Logitrix Solutions — Get a Free Consultation',
  description: 'Contact Logitrix Solutions for web development, app development, AI automation & SAAS projects. Call +92 371 474 4978 or email logitrixsolutions@gmail.com.',
  keywords: ['contact digital agency Pakistan', 'hire web developer Pakistan', 'get quote web development'],
  url: '/contact',
});

export default function ContactPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-28 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0d0d0c 0%, #1a1408 50%, #0d0d0c 100%)' }}>
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full"
            style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.3)' }}>
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="font-inter text-[10px] tracking-[0.4em] text-accent-mid uppercase font-bold">We reply within 2 hours</span>
          </div>
          <h1 className="font-inter font-black text-white mb-4 tracking-tight" style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)' }}>
            Get In <span className="gold-text">Touch</span>
          </h1>
          <p className="font-inter text-accent-mid text-lg max-w-2xl mx-auto opacity-70">
            Ready to start your project? We&apos;d love to hear about it. Drop us a message or reach out directly.
          </p>
        </div>
      </section>

      {/* Contact Section (reuse from sections) */}
      <ContactForm />
    </div>
  );
}
