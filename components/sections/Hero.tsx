'use client';

import { useEffect, useState, useRef } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { useIntroStore } from '@/lib/store/useIntroStore';
import HeroCanvas from '../3d/HeroCanvas';

const TAGLINES = [
  'We Build. We Automate. We Scale.',
  'Premium SAAS Solutions for Modern Businesses.',
  'AI-Powered Digital Experiences.',
  'From Pakistan to the World.',
];

function TypewriterText({ texts }: { texts: string[] }) {
  const [currentText, setCurrentText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const target = texts[textIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIndex < target.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), 60);
    } else if (!deleting && charIndex === target.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), 30);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setTextIndex((i) => (i + 1) % texts.length);
    }

    setCurrentText(target.slice(0, charIndex));
    return () => clearTimeout(timeout);
  }, [charIndex, deleting, textIndex, texts]);

  return (
    <span>
      {currentText}
      <span className="animate-pulse" style={{ color: '#ffd700' }}>|</span>
    </span>
  );
}

function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let start = 0;
        const step = value / 60;
        const timer = setInterval(() => {
          start += step;
          if (start >= value) {
            setCount(value);
            clearInterval(timer);
          } else {
            setCount(Math.floor(start));
          }
        }, 16);
        observer.disconnect();
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

const stats = [
  { value: 50, suffix: '+', label: 'Projects Delivered' },
  { value: 30, suffix: '+', label: 'Happy Clients' },
  { value: 6, suffix: '', label: 'Core Services' },
  { value: 24, suffix: '/7', label: 'Support' },
];

export default function Hero() {
  const [isDesktop, setIsDesktop] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const part1Ref = useRef<HTMLVideoElement>(null);
  
  const introFinished = useIntroStore((state) => state.introFinished);
  const setIntroFinished = useIntroStore((state) => state.setIntroFinished);
  const loaderFinished = useIntroStore((state) => state.loaderFinished);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    heroRef.current.style.setProperty('--mouse-x', `${x}px`);
    heroRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  useEffect(() => {
    if (!introFinished) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      // Force scroll to top
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [introFinished]);

  useEffect(() => {
    if (!loaderFinished || !part1Ref.current) return;
    
    // Ensure part 1 plays at faster speed
    part1Ref.current.playbackRate = 1.25;

    // Start initial video
    part1Ref.current.currentTime = 0;
    part1Ref.current.play().catch(e => console.log('Autoplay prevented:', e));
    
    let animationFrameId: number;

    const checkTime = () => {
      // 1. Check intro text trigger (Slide up at 8 seconds)
      if (!useIntroStore.getState().introFinished && part1Ref.current) {
        if (part1Ref.current.currentTime >= 8.0) {
          useIntroStore.getState().setIntroFinished(true);
        }
      }
      animationFrameId = requestAnimationFrame(checkTime);
    };
    
    animationFrameId = requestAnimationFrame(checkTime);
    return () => cancelAnimationFrame(animationFrameId);
  }, [loaderFinished]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    setIsDesktop(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <section 
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative w-full overflow-hidden group" 
      style={{ minHeight: '100vh', background: '#000000' }}
    >
      {/* 3D Background Animation */}
      <div className="absolute inset-0 z-0">
        <HeroCanvas />
      </div>

      {/* INTRO VIDEO - Slides up at 7 seconds */}
      <div 
        className={`absolute inset-0 z-[100] flex items-center justify-center pointer-events-none transition-transform duration-[1200ms] ease-[cubic-bezier(0.7,0,0.3,1)] mix-blend-screen ${introFinished ? '-translate-y-full' : 'translate-y-0'}`}
      >
        <video
          ref={part1Ref}
          src="/logitrix starting video.mp4"
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-contain scale-[0.65] mix-blend-screen"
          style={{ WebkitMaskImage: 'radial-gradient(closest-side, black 50%, transparent 95%)', maskImage: 'radial-gradient(closest-side, black 50%, transparent 95%)' }}
        />
      </div>

      {/* Dynamic Hero Flashlight Glow - Only show after intro */}
      <div 
        className={`absolute inset-0 opacity-0 transition-opacity duration-1000 pointer-events-none z-[1] ${introFinished ? 'group-hover:opacity-100' : ''}`}
        style={{
          background: 'radial-gradient(800px circle at var(--mouse-x) var(--mouse-y), rgba(212,175,55,0.1), transparent 40%)'
        }}
      />

      {/* Tech Grid overlay - Only show after intro */}
      <div className={`absolute inset-0 z-[1] transition-opacity duration-1000 pointer-events-none ${introFinished ? 'opacity-20' : 'opacity-0'}`}
        style={{
          backgroundImage: `
            linear-gradient(rgba(212,175,55,0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212,175,55,0.15) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)'
        }}
      />

      {/* Subtle Gradient overlay to ensure text readability */}
      <div className="absolute inset-0 z-[1]"
        style={{ background: 'radial-gradient(ellipse at center, rgba(13,13,12,0.85) 0%, rgba(13,13,12,0.4) 100%)' }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-32 z-[2]"
        style={{ background: 'linear-gradient(to top, #0d0d0c, transparent)' }}
      />

      {/* Content */}
      <div className={`container mx-auto relative z-20 h-full flex flex-col justify-center px-6 transition-all duration-[1200ms] ease-[cubic-bezier(0.7,0,0.3,1)] delay-300 ${introFinished ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <motion.div 
          className="flex flex-col items-center text-center max-w-4xl mx-auto"
          style={{ paddingTop: '100px', paddingBottom: '80px' }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: introFinished ? 1 : 0, y: introFinished ? 0 : 40 }}
          transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
        >

        {/* Badge */}
        <div
          className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full mb-10 relative group cursor-default overflow-hidden"
          style={{
            background: 'rgba(212,175,55,0.03)',
            border: '1px solid rgba(212,175,55,0.2)',
            backdropFilter: 'blur(10px)'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e]" />
          <span className="font-inter text-[10px] tracking-[0.2em] text-accent-mid uppercase font-semibold">System Online • Ready for New Projects</span>
        </div>

        {/* Main heading with 3D and typing-like appearance */}
        <div className="relative mb-8 flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, rotateX: 20, z: -50 }}
            animate={introFinished ? { opacity: 1, rotateX: 0, z: 0 } : { opacity: 0, rotateX: 20, z: -50 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="font-inter font-bold text-white leading-[1.1] tracking-tight drop-shadow-[0_10px_10px_rgba(0,0,0,0.8)] perspective-1000"
            style={{ 
              fontSize: 'clamp(2.2rem, 5.5vw, 4rem)'
            }}>
            LOGITRIX SOLUTIONS
          </motion.h1>
          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-gold-dark/60 to-transparent mt-8 mx-auto" />
        </div>

        {/* Tagline with typewriter */}
        <div className="font-inter text-sm md:text-base text-gold-light/90 mb-8 h-6 flex items-center justify-center gap-2 font-semibold tracking-wide">
          <TypewriterText texts={TAGLINES} />
        </div>

        {/* Subtitle */}
        <p className="font-inter text-accent-mid text-sm md:text-lg mb-8 leading-relaxed opacity-70 font-medium text-center">
          We engineer cutting-edge web apps, robust mobile architectures, and intelligent<br className="hidden md:block" />
          AI-driven automations. Pakistan&apos;s premium digital agency<br className="hidden md:block" />
          for modern brands.
        </p>

        {/* CTA Buttons - Cyberpunk Skewed Style */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16 w-full">
          <Link href="/contact" className="relative group/btn -skew-x-12 shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:shadow-[0_0_40px_rgba(255,215,0,0.6)] hover:-translate-y-1 hover:scale-105 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-r from-gold-dark to-gold-light group-hover/btn:from-gold-light group-hover/btn:to-[#fff3b0] transition-colors duration-300" />
            <div className="relative px-10 py-3.5 flex items-center justify-center gap-2 skew-x-12">
              <span className="font-inter font-bold text-[11px] text-black tracking-[0.2em] uppercase whitespace-nowrap">
                INITIALIZE PROJECT
              </span>
              <ArrowRight size={14} className="text-black group-hover/btn:translate-x-1 transition-transform" />
            </div>
          </Link>
          
          <Link href="/portfolio" className="relative group/btn -skew-x-12 border border-gold-dark/40 hover:border-gold-light transition-colors duration-300 overflow-hidden bg-black/40 backdrop-blur-md">
            <div className="absolute inset-0 bg-gold-light/0 group-hover/btn:bg-gold-light/10 transition-colors duration-300" />
            <div className="relative px-10 py-3.5 flex items-center justify-center gap-2 skew-x-12">
              <span className="font-inter font-bold text-[11px] text-white tracking-[0.2em] uppercase whitespace-nowrap group-hover/btn:text-gold-light transition-colors">
                OUR PORTFOLIO
              </span>
            </div>
          </Link>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span className="font-rajdhani text-[10px] tracking-[0.4em] text-accent-dark uppercase">Scroll</span>
            <ChevronDown size={18} className="text-accent-mid opacity-70" />
          </motion.div>
        </div>
        </motion.div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shine {
          0% { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%) skewX(-12deg); }
          100% { transform: translateX(200%) skewX(-12deg); }
        }
      `}} />
    </section>
  );
}
