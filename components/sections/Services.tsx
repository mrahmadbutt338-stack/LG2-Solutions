'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import {
  CodeCube3D, Smartphone3D, AiChip3D, SocialSphere3D, ServerStack3D, AnalyticsBoard3D
} from '../3d/ServiceIcons3D';

const services = [
  {
    title: 'Web Development',
    description: 'Stunning, high-performance websites and web applications built with React, Next.js, and Node.js.',
    features: ['Custom Web Apps', 'E-Commerce', 'CMS & Portals', 'API Integration'],
    tech: 'React · Next.js · Node.js · PostgreSQL',
    slug: 'web-development',
    Icon3D: CodeCube3D,
    direction: { x: -100, y: 0 } // Slide from left
  },
  {
    title: 'App Development',
    description: 'Cross-platform mobile apps that deliver exceptional user experiences on iOS and Android.',
    features: ['iOS Apps', 'Android Apps', 'React Native', 'App Store Deploy'],
    tech: 'React Native · Flutter · Swift · Kotlin',
    slug: 'app-development',
    Icon3D: Smartphone3D,
    direction: { x: 0, y: -100 } // Slide from top
  },
  {
    title: 'AI Automation',
    description: 'Intelligent automation solutions powered by the latest LLMs, chatbots, and AI agents.',
    features: ['Custom Chatbots', 'LLM Integration', 'AI Agents', 'Workflow Automation'],
    tech: 'OpenAI · LangChain · Python · FastAPI',
    slug: 'ai-automation',
    Icon3D: AiChip3D,
    direction: { x: 100, y: 0 } // Slide from right
  },
  {
    title: 'Social Media',
    description: 'Strategic social media management that builds your brand and drives real engagement.',
    features: ['Content Strategy', 'Post Design', 'Paid Ads', 'Community Growth'],
    tech: 'Instagram · Facebook · LinkedIn · X',
    slug: 'social-media',
    Icon3D: SocialSphere3D,
    direction: { x: 100, y: 0 } // Slide from right
  },
  {
    title: 'SAAS Development',
    description: 'Scalable, multi-tenant SAAS platforms with subscription billing and admin dashboards.',
    features: ['Multi-Tenant Arch', 'Stripe Billing', 'Cloud Deploy', 'Admin Panel'],
    tech: 'Next.js · PostgreSQL · Redis · AWS',
    slug: 'saas-development',
    Icon3D: ServerStack3D,
    direction: { x: 0, y: 100 } // Slide from bottom
  },
  {
    title: 'Digital Strategy',
    description: 'Data-driven SEO and digital marketing strategies that put you at the top of Google.',
    features: ['SEO Audit', 'Keyword Research', 'Google Ads', 'Analytics Setup'],
    tech: 'SEMrush · Ahrefs · GA4 · Search Console',
    slug: 'digital-strategy',
    Icon3D: AnalyticsBoard3D,
    direction: { x: -100, y: 0 } // Slide from left
  },
];

export default function Services() {
  return (
    <section className="relative overflow-hidden py-32" style={{ background: '#232322', perspective: '1200px' }}>
      {/* Premium Background Lighting */}
      <div className="absolute inset-0 pointer-events-none z-0">
         <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-[#d4af37]/5 rounded-full blur-[150px] mix-blend-screen" />
         <div className="absolute bottom-1/4 right-1/4 w-[800px] h-[800px] bg-[#ffd700]/5 rounded-full blur-[120px] mix-blend-screen" />
         {/* Subtle ambient particles in background */}
         <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#ffd700 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
      </div>

      <div className="container mx-auto px-4 max-w-[1500px] relative z-10">
        <SectionHeader
          badge="What We Do"
          title="Premium"
          titleAccent="Services"
          subtitle="Cinematic digital solutions designed for ambitious brands. Explore our award-winning expertise."
        />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-16">
          {services.map((service, i) => (
            <PremiumServiceCard key={i} service={service} index={i} />
          ))}
        </div>

        {/* Global CTA */}
        <div className="text-center mt-16">
          <Link href="/services" className="btn-gold inline-flex items-center gap-2 text-[11px] font-bold tracking-widest uppercase px-10 py-4 group hover:scale-105 transition-transform duration-300">
            Explore All Services 
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function PremiumServiceCard({ service, index }: { service: any; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Advanced mouse-following tilt
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    // Limit rotation to a premium 6 degrees max
    const rotateX = ((y - centerY) / centerY) * -6; 
    const rotateY = ((x - centerX) / centerX) * 6;
    
    // Apply transform and update CSS variables for dynamic lighting
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (cardRef.current) {
      cardRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    }
  };

  return (
    <motion.div
      initial={{ x: service.direction.x, y: service.direction.y, opacity: 0 }}
      whileInView={{ x: 0, y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.8, 
        ease: [0.22, 1, 0.36, 1], // Cinematic ease-out
        delay: (index % 3) * 0.15 // Stagger inside rows
      }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        className="group relative h-full flex flex-col sm:flex-row items-center sm:items-stretch gap-6 p-5 lg:p-6 rounded-[24px] bg-[#111111]/90 backdrop-blur-xl border border-white/5 cursor-pointer will-change-transform"
        style={{ 
          transformStyle: 'preserve-3d', 
          transition: 'transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)' 
        }}
      >
        {/* Dynamic Hover Glow (Mouse follow) */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[24px] pointer-events-none z-0"
          style={{
            background: 'radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(212,175,55,0.06), transparent 40%)'
          }}
        />

        {/* Animated Golden Border on Hover */}
        <div className="absolute inset-0 rounded-[24px] border border-[#d4af37]/0 group-hover:border-[#d4af37]/40 transition-colors duration-500 shadow-[inset_0_0_0_rgba(212,175,55,0)] group-hover:shadow-[inset_0_0_30px_rgba(212,175,55,0.1)] pointer-events-none z-10" />

        {/* Left Side: Custom 3D Object Area */}
        <div 
          className="relative w-full sm:w-[140px] shrink-0 h-[160px] sm:h-auto rounded-[16px] bg-[#161616] border border-white/5 flex items-center justify-center overflow-hidden z-20"
          style={{ transform: 'translateZ(25px)' }} // Parallax pop-out
        >
          {/* Subtle grid background inside 3D viewer */}
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '14px 14px' }} />
          
          <service.Icon3D />

          {/* Hover reaction particles */}
          <div className={`absolute inset-0 transition-opacity duration-500 pointer-events-none ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            <motion.div animate={{ y: [0, -30], opacity: [0, 1, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute top-1/2 left-1/4 w-1 h-1 bg-[#ffd700] rounded-full blur-[1px]" />
            <motion.div animate={{ y: [0, -40], opacity: [0, 1, 0] }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }} className="absolute top-1/2 right-1/4 w-1.5 h-1.5 bg-[#d4af37] rounded-full blur-[1px]" />
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="flex flex-col justify-center flex-1 py-1 text-center sm:text-left z-20" style={{ transform: 'translateZ(35px)' }}>
          <h3 className="text-[17px] xl:text-[19px] font-black text-white mb-2 tracking-tight group-hover:text-[#ffd700] transition-colors duration-300 drop-shadow-md">
            {service.title}
          </h3>
          <p className="text-[12px] xl:text-[13px] text-[#999999] leading-[1.6] mb-4">
            {service.description}
          </p>
          
          {/* Features List */}
          <ul className="space-y-1.5 mb-5 text-left flex-1">
            {service.features.map((f: string, j: number) => (
              <li key={j} className="flex items-center justify-center sm:justify-start gap-2 text-[10px] xl:text-[11px] font-inter text-[#888888]">
                <span className="w-1 h-1 rounded-full bg-[#d4af37] flex-shrink-0" />
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-4 border-t border-white/5 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            <span className="text-[8px] xl:text-[9px] font-bold tracking-[0.2em] text-[#666] uppercase">
              {service.tech}
            </span>
            <Link 
              href={`/services/${service.slug}`}
              className="inline-flex items-center justify-center sm:justify-start gap-2 text-[10px] font-black tracking-widest text-[#ffd700] hover:text-white uppercase transition-colors duration-300 group/btn"
            >
              Learn More
              <motion.span 
                animate={{ x: [0, 4, 0] }} 
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="group-hover/btn:text-[#d4af37]"
              >
                <ArrowRight size={14} />
              </motion.span>
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
