'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Star } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

const plans = [
  {
    name: 'Starter',
    monthlyPrice: 299,
    icon: '🚀',
    description: 'Perfect for startups and small businesses launching online.',
    features: [
      'Custom Landing Page',
      'Basic SEO Optimization',
      'Social Media (2 platforms)',
      'Monthly Performance Report',
      'Email Support',
      'SSL & Hosting Setup',
      '3 Revision Rounds',
    ],
    notIncluded: ['Mobile App', 'AI Integration', 'Priority Support'],
    theme: 'warm', // Orange, Amber, Bronze
  },
  {
    name: 'Professional',
    monthlyPrice: 799,
    icon: '⚡',
    description: 'The complete digital growth package for scaling businesses.',
    features: [
      'Full Web Application',
      'Mobile App (iOS + Android)',
      'AI Chatbot Integration',
      'Social Media (5 platforms)',
      'Analytics Dashboard',
      'Priority Support (24-48h)',
      'Unlimited Revisions',
      'SEO + Content Strategy',
      'Monthly Strategy Call',
    ],
    notIncluded: [],
    theme: 'gold', // Primary Gold
    popular: true,
  },
  {
    name: 'Enterprise',
    monthlyPrice: null,
    icon: '👑',
    description: 'Fully custom solutions for large-scale enterprise operations.',
    features: [
      'Custom SAAS Platform',
      'Full AI Suite',
      'Dedicated Development Team',
      '24/7 Priority Support',
      'White-Label Solutions',
      'Custom Integrations',
      'Dedicated Account Manager',
      'SLA Guarantee',
      'Quarterly Business Reviews',
    ],
    notIncluded: [],
    theme: 'cool', // Purple, Magenta, Pink
  },
];

const getThemeColors = (theme: string) => {
  if (theme === 'warm') {
    return {
      gradient: 'linear-gradient(135deg, #ff7e5f, #feb47b)',
      glow: 'rgba(255,126,95,0.4)',
      text: '#ff9a76',
      border: 'rgba(255,126,95,0.2)',
      hoverBorder: 'rgba(255,126,95,0.6)'
    };
  }
  if (theme === 'gold') {
    return {
      gradient: 'linear-gradient(135deg, #b8860b, #F4C542)',
      glow: 'rgba(244,197,66,0.4)',
      text: '#F4C542',
      border: 'rgba(244,197,66,0.3)',
      hoverBorder: 'rgba(244,197,66,0.8)'
    };
  }
  // cool
  return {
    gradient: 'linear-gradient(135deg, #c471ed, #f64f59)',
    glow: 'rgba(196,113,237,0.4)',
    text: '#e083f2',
    border: 'rgba(196,113,237,0.2)',
    hoverBorder: 'rgba(196,113,237,0.6)'
  };
};

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section className="section-padding relative" style={{ background: '#1a1a18' }}>
      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.06) 0%, transparent 60%)' }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader
          badge="Pricing"
          title="Transparent"
          titleAccent="Pricing"
          subtitle="Choose the plan that fits your ambition. No hidden fees. Scale as you grow."
        />

        {/* Toggle */}
        <div className="flex items-center justify-center gap-4 mb-14">
          <span className={`font-inter text-[11px] font-bold uppercase tracking-wider transition-colors duration-300 ${!yearly ? 'text-white' : 'text-accent-dark'}`}>Monthly</span>
          <button
            onClick={() => setYearly(!yearly)}
            className="relative w-14 h-7 rounded-full transition-all duration-300 shadow-[inset_0_0_10px_rgba(0,0,0,0.5)]"
            style={{ background: yearly ? 'linear-gradient(135deg, #b8860b, #F4C542)' : 'rgba(212,175,55,0.2)' }}
          >
            <span
              className="absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-all duration-300"
              style={{ left: yearly ? '30px' : '4px' }}
            />
          </button>
          <span className={`font-inter text-[11px] font-bold uppercase tracking-wider transition-colors duration-300 ${yearly ? 'text-white' : 'text-accent-dark'}`}>
            Yearly <span className="text-green-400 text-[10px] ml-1">(Save 20%)</span>
          </span>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch" style={{ perspective: '1500px' }}>
          {plans.map((plan, i) => (
            <PricingCard key={plan.name} plan={plan} index={i} yearly={yearly} />
          ))}
        </div>

        {/* Guarantee */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full"
            style={{ background: 'rgba(212,175,55,0.05)', border: '1px solid rgba(212,175,55,0.2)' }}>
            <span className="text-xl drop-shadow-md">🛡️</span>
            <span className="font-rajdhani text-sm text-[#b3b3b3]">
              <span style={{ color: '#F4C542' }} className="font-bold tracking-wide">30-day money-back guarantee</span> — No questions asked
            </span>
          </div>
        </div>

        <div className="text-center mt-6">
          <Link href="/pricing" className="font-rajdhani text-sm text-[#888] hover:text-[#F4C542] transition-colors underline underline-offset-4 tracking-wide">
            View full pricing details & add-ons →
          </Link>
        </div>
      </div>
    </section>
  );
}

function PricingCard({ plan, index, yearly }: { plan: any; index: number; yearly: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const colors = getThemeColors(plan.theme);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5; // max 5 deg tilt
    const rotateY = ((x - centerX) / centerX) * 5;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (cardRef.current) {
      cardRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.75, filter: 'blur(30px)', y: 150 }}
      whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 1.4, 
        delay: index * 0.15,
        ease: [0.16, 1, 0.3, 1] // Super smooth custom ease-out
      }}
      className={`relative flex flex-col ${plan.popular ? 'z-20' : 'z-10'}`}
    >
      <motion.div
        whileHover={{ scale: 1.05, y: -10 }}
        transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }} // easeOutExpo feel
        className="w-full h-full"
      >
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
          className="group flex flex-col h-full rounded-2xl p-5 md:p-6 bg-[#111111]/80 backdrop-blur-xl relative cursor-pointer will-change-transform"
          style={{
            border: `1px solid ${isHovered ? colors.hoverBorder : colors.border}`,
            boxShadow: isHovered 
              ? `0 20px 40px rgba(0,0,0,0.6), 0 0 30px ${colors.glow}` 
              : plan.popular 
                ? `0 10px 30px rgba(0,0,0,0.5), 0 0 20px ${colors.glow}` 
                : '0 10px 30px rgba(0,0,0,0.4)',
            transition: 'border-color 0.6s ease, box-shadow 0.6s ease, background-color 0.6s ease',
            transformStyle: 'preserve-3d',
            backgroundColor: isHovered ? 'rgba(17,17,17,0.4)' : 'rgba(17,17,17,0.8)' // Background glass becomes clearer
          }}
        >
          {/* Dynamic Flashlight Glow */}
          <div 
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-2xl pointer-events-none z-0"
            style={{
              background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), ${colors.glow}, transparent 40%)`
            }}
          />

          {/* Floating border particles on hover */}
          <div className={`absolute inset-0 pointer-events-none transition-opacity duration-500 overflow-hidden rounded-2xl ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
             <motion.div animate={{ y: [0, -40], opacity: [0, 1, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute bottom-10 left-2 w-1 h-1 rounded-full blur-[1px]" style={{ background: colors.text }} />
             <motion.div animate={{ y: [0, -30], opacity: [0, 1, 0] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }} className="absolute top-1/2 right-2 w-1.5 h-1.5 rounded-full blur-[1px]" style={{ background: colors.text }} />
             <motion.div animate={{ y: [0, -50], opacity: [0, 1, 0] }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.7 }} className="absolute top-10 left-10 w-1 h-1 rounded-full blur-[1px]" style={{ background: colors.text }} />
          </div>

          {/* Pulse animation for center card after load */}
          {plan.popular && (
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: [0, 0.5, 0] }}
              viewport={{ once: true }}
              transition={{ duration: 2, delay: 1.6 }} // Pulses after stagger finishes
              className="absolute inset-0 rounded-2xl pointer-events-none"
              style={{ boxShadow: `0 0 50px ${colors.glow}` }}
            />
          )}

          {plan.popular && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20" style={{ transform: 'translateZ(20px)' }}>
              <div className="flex items-center gap-1.5 px-5 py-1.5 rounded-full text-[10px] font-black tracking-widest text-black uppercase shadow-lg"
                style={{ background: colors.gradient }}>
                <Star size={12} fill="black" /> MOST POPULAR
              </div>
            </div>
          )}

          {/* Content (Z-translated for 3D depth) */}
          <div className="relative z-10 flex flex-col h-full" style={{ transform: 'translateZ(30px)' }}>
            
            {/* Header */}
            <div className="text-3xl mb-3 drop-shadow-lg">{plan.icon}</div>
            <h3 className="font-bold text-white text-xl mb-1 tracking-tight">{plan.name}</h3>
            <p className="text-[#a0a0a0] text-xs mb-4 leading-relaxed min-h-[36px]">{plan.description}</p>

            {/* Price section with AnimatePresence */}
            <div className="mb-5 min-h-[60px]">
              {plan.monthlyPrice ? (
                <div className="flex flex-col">
                  <div className="flex items-baseline gap-2 relative h-10 overflow-visible">
                    <AnimatePresence mode="popLayout">
                      <motion.div
                        key={yearly ? 'yearly' : 'monthly'}
                        initial={{ y: 20, opacity: 0, scale: 0.8 }}
                        animate={{ y: 0, opacity: 1, scale: 1 }}
                        exit={{ y: -20, opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="font-black text-4xl tracking-tighter"
                        style={{ color: colors.text, textShadow: `0 0 20px ${colors.glow}` }}
                      >
                        ${yearly ? Math.round(plan.monthlyPrice * 0.8) : plan.monthlyPrice}
                      </motion.div>
                    </AnimatePresence>
                    <span className="text-[#666] text-[10px] uppercase font-bold tracking-widest mt-auto mb-1">/month</span>
                  </div>
                  
                  {/* Subtle Save Tag */}
                  <div className="h-4 mt-1">
                    <AnimatePresence>
                      {yearly && (
                        <motion.p 
                          initial={{ opacity: 0, x: -10 }} 
                          animate={{ opacity: 1, x: 0 }} 
                          exit={{ opacity: 0, x: 10 }}
                          className="text-[#4ade80] text-[10px] font-bold uppercase tracking-wider"
                        >
                          Save ${Math.round(plan.monthlyPrice * 0.2 * 12)} annually
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              ) : (
                <div className="flex items-baseline h-10">
                  <span className="font-black text-4xl tracking-tighter" style={{ color: colors.text, textShadow: `0 0 20px ${colors.glow}` }}>Custom</span>
                </div>
              )}
            </div>

            {/* Features */}
            <ul className="space-y-2 mb-6 flex-1">
              {plan.features.map((f: string) => (
                <li key={f} className="flex items-start gap-2.5 text-[11px] font-medium text-[#d1d1d1]">
                  <Check size={14} className="mt-0.5 flex-shrink-0" style={{ color: colors.text }} />
                  <span>{f}</span>
                </li>
              ))}
              {plan.notIncluded.map((f: string) => (
                <li key={f} className="flex items-start gap-2.5 text-[11px] font-medium text-[#555] line-through decoration-1">
                  <Check size={14} className="mt-0.5 flex-shrink-0 opacity-40" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <Link
              href={`/contact?plan=${plan.name}`}
              className="mt-auto relative overflow-hidden group/btn rounded-xl"
            >
              <div 
                className={`w-full text-center text-[10px] py-3 font-black tracking-widest uppercase transition-all duration-300 relative z-10 
                  ${plan.popular ? 'text-black' : 'text-white border border-white/10 group-hover/btn:border-transparent'}`}
                style={{ 
                  background: plan.popular ? colors.gradient : 'transparent',
                }}
              >
                CHOOSE {plan.name}
              </div>
              
              {/* Button hover glow insert */}
              {!plan.popular && (
                <div className="absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300 z-0" style={{ background: colors.gradient }} />
              )}
            </Link>
            
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
