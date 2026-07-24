'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactSchema, type ContactFormData } from '../../lib/validations';
import { cn } from '../../lib/utils';
import toast from 'react-hot-toast';
import { Phone, Mail, MapPin, MessageSquare, Send, Clock } from 'lucide-react';

const contactInfo = [
  { icon: Phone, label: 'Phone', value: '+92 371 474 4978', href: 'tel:+923714744978', color: '#4a9eff' },
  { icon: Mail, label: 'Email', value: 'info@logitrixsolutions.com', href: 'mailto:info@logitrixsolutions.com', color: '#ffd700' },
  { icon: MessageSquare, label: 'WhatsApp', value: '+923714744978', href: 'https://wa.me/923714744978', color: '#25D366' },
  { icon: MapPin, label: 'Location', value: 'Pakistan', href: null, color: '#ff6b6b' },
  { icon: Clock, label: 'Response Time', value: 'Within 2 hours', href: null, color: '#cd7f32' },
];

const services = [
  'Web Development', 'App Development', 'AI Automation',
  'Social Media Management', 'SAAS Development', 'Digital Strategy', 'Other',
];

const budgets = ['< $500', '$500 - $1K', '$1K - $5K', '$5K - $10K', '$10K+', 'Let\'s Discuss'];
const timelines = ['ASAP', '1 Month', '2-3 Months', '3-6 Months', '6+ Months'];

export default function Contact() {
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        toast.success('Message sent! We\'ll reply within 2 hours. 🎉');
        reset();
      } else {
        toast.error('Something went wrong. Please try again.');
      }
    } catch {
      toast.error('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section-padding relative" style={{ background: '#232322' }}>
      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 70% 50%, rgba(212,175,55,0.05) 0%, transparent 60%)' }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="h-px w-8" style={{ background: 'linear-gradient(90deg, transparent, #d4af37)' }} />
            <span className="font-inter text-[10px] tracking-[0.4em] uppercase text-gold-dark font-bold">Get In Touch</span>
            <span className="h-px w-8" style={{ background: 'linear-gradient(90deg, #d4af37, transparent)' }} />
          </div>
          <h2 className="font-inter font-black text-white mb-4 tracking-tight" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
            Let&apos;s Build <span className="gold-text">Something Great</span>
          </h2>
          <p className="font-inter text-accent-mid text-lg max-w-xl mx-auto opacity-70">
            Tell us about your project and we&apos;ll get back to you within 2 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left: Contact Info */}
          <div className="lg:col-span-2 space-y-4">
            {contactInfo.map((item) => {
              const Icon = item.icon;
              const content = (
                <div
                  className="glass rounded-xl p-5 flex items-center gap-4 gold-glow-hover transition-all duration-300"
                  style={{ border: '1px solid rgba(212,175,55,0.1)' }}
                >
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: `${item.color}22`, border: `1px solid ${item.color}44` }}>
                    <Icon size={16} style={{ color: item.color }} />
                  </div>
                  <div>
                    <p className="font-inter text-[9px] tracking-widest text-accent-dark uppercase font-bold opacity-60">{item.label}</p>
                    <p className="font-inter text-white text-sm font-medium">{item.value}</p>
                  </div>
                </div>
              );

              return item.href ? (
                <a key={item.label} href={item.href} target={item.href && item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer" className="block">
                  {content}
                </a>
              ) : (
                <div key={item.label}>{content}</div>
              );
            })}

            {/* Quick WhatsApp */}
            <a
              href="https://wa.me/923714744978?text=Hi! I'd like to discuss a project with Logitrix Solutions."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold w-full text-center flex items-center justify-center gap-2 mt-4 text-[11px] font-bold tracking-widest uppercase py-4"
            >
              <span>💬</span> Chat on WhatsApp
            </a>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="glass rounded-2xl p-6 md:p-8"
              style={{ border: '1px solid rgba(212,175,55,0.15)', boxShadow: '0 0 60px rgba(0,0,0,0.4)' }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="font-inter text-[10px] tracking-widest text-accent-mid uppercase mb-2 block font-bold opacity-60">
                    Full Name *
                  </label>
                  <input
                    {...register('name')}
                    className="input-gold font-inter"
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="text-red-400 text-[10px] mt-1 font-inter font-bold uppercase tracking-wider">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="font-inter text-[10px] tracking-widest text-accent-mid uppercase mb-2 block font-bold opacity-60">
                    Email Address *
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    className="input-gold font-inter"
                    placeholder="john@company.com"
                  />
                  {errors.email && <p className="text-red-400 text-[10px] mt-1 font-inter font-bold uppercase tracking-wider">{errors.email.message}</p>}
                </div>
                <div>
                  <label className="font-inter text-[10px] tracking-widest text-accent-mid uppercase mb-2 block font-bold opacity-60">
                    Phone Number
                  </label>
                  <input
                    {...register('phone')}
                    className="input-gold font-inter"
                    placeholder="+92 300 000 0000"
                  />
                </div>
                <div>
                  <label className="font-inter text-[10px] tracking-widest text-accent-mid uppercase mb-2 block font-bold opacity-60">
                    Company
                  </label>
                  <input
                    {...register('company')}
                    className="input-gold font-inter"
                    placeholder="Your Company"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="font-inter text-[10px] tracking-widest text-accent-mid uppercase mb-2 block font-bold opacity-60">
                    Service *
                  </label>
                  <select {...register('service')} className="input-gold appearance-none font-inter"
                    style={{ background: 'rgba(255,255,255,0.03)' }}>
                    <option value="" style={{ background: '#232322' }}>Select...</option>
                    {services.map((s) => (
                      <option key={s} value={s} style={{ background: '#232322' }}>{s}</option>
                    ))}
                  </select>
                  {errors.service && <p className="text-red-400 text-[10px] mt-1 font-inter font-bold uppercase tracking-wider">{errors.service.message}</p>}
                </div>
                <div>
                  <label className="font-inter text-[10px] tracking-widest text-accent-mid uppercase mb-2 block font-bold opacity-60">
                    Budget
                  </label>
                  <select {...register('budget')} className="input-gold appearance-none font-inter"
                    style={{ background: 'rgba(255,255,255,0.03)' }}>
                    <option value="" style={{ background: '#232322' }}>Select...</option>
                    {budgets.map((b) => (
                      <option key={b} value={b} style={{ background: '#232322' }}>{b}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-inter text-[10px] tracking-widest text-accent-mid uppercase mb-2 block font-bold opacity-60">
                    Timeline
                  </label>
                  <select {...register('timeline')} className="input-gold appearance-none font-inter"
                    style={{ background: 'rgba(255,255,255,0.03)' }}>
                    <option value="" style={{ background: '#232322' }}>Select...</option>
                    {timelines.map((t) => (
                      <option key={t} value={t} style={{ background: '#232322' }}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label className="font-inter text-[10px] tracking-widest text-accent-mid uppercase mb-2 block font-bold opacity-60">
                  Message *
                </label>
                <textarea
                  {...register('message')}
                  rows={3}
                  className="input-gold resize-none font-inter"
                  placeholder="Tell us about your project, goals, and any specific requirements..."
                />
                {errors.message && <p className="text-red-400 text-[10px] mt-1 font-inter font-bold uppercase tracking-wider">{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-gold w-full flex items-center justify-center gap-2 py-4 text-[11px] font-bold tracking-widest uppercase"
              >
                {submitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    SENDING...
                  </>
                ) : (
                  <>
                    <Send size={16} /> SEND MESSAGE
                  </>
                )}
              </button>

              <p className="font-inter text-accent-dark text-[10px] text-center mt-4 uppercase tracking-widest font-bold opacity-40">
                🔒 Your data is secure. We reply within 2 hours.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
