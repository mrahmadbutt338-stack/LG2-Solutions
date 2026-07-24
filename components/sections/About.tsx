'use client';

import { motion } from 'framer-motion';
import { Target, Zap, Shield, UserCheck, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useRef, useEffect } from 'react';

const techStack = [
  'React', 'Next.js', 'Node.js', 'TypeScript', 'Python', 'Flutter',
  'React Native', 'PostgreSQL', 'MongoDB', 'AI Automation',
];

export default function About() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.5;
    }
  }, []);

  return (
    <section className="relative w-full bg-[#0c0c0c] overflow-hidden flex flex-col justify-between items-center py-20">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold-dark/15 via-[#0c0c0c]/90 to-[#050505]" />
        <div className="absolute inset-0 opacity-[0.04]" 
             style={{ backgroundImage: 'linear-gradient(rgba(212,175,55,1) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gold-dark/10 blur-[120px] rounded-[100%]" />
      </div>

      {/* Top Header */}
      <div className="relative z-10 w-full max-w-4xl px-6 text-center shrink-0 mb-6">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-3 border border-gold-dark/40 bg-black/40 backdrop-blur-md"
        >
          <span className="text-[7px] tracking-[0.2em] text-gold-light uppercase font-bold">Premium Digital Solutions</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-2xl md:text-3xl lg:text-[2.2rem] font-extrabold text-white tracking-tight mb-2 whitespace-nowrap"
        >
          Pakistan&apos;s Most <span className="gold-text">Trusted</span> Digital Agency
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-2xl mx-auto flex flex-col gap-1 mt-2"
        >
          <p className="text-accent-light text-[11px] md:text-[12px] leading-relaxed">
            Logitrix Solutions is a premium SAAS-based digital agency founded by <span className="name-hover cursor-pointer font-semibold text-white">Madha Arif</span>,
          </p>
          <p className="text-accent-mid text-[10px] md:text-[11px] leading-relaxed">
            dedicated to transforming businesses through cutting-edge technology. We specialize in web development, mobile apps, AI automation, and comprehensive digital strategies.
          </p>
        </motion.div>
      </div>

      {/* Middle Grid (Left Cards, Video, Right Cards) */}
      <div className="relative z-10 w-full max-w-6xl px-6 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-14 my-4">
        
        {/* Left Cards */}
        <div className="hidden lg:flex flex-col gap-8 w-[260px] shrink-0">
          <FeatureCard 
            icon={<Target size={18} className="text-[#ff4d4d]" />}
            title="RESULTS-DRIVEN"
            desc="Every decision backed by data."
            delay={0.2}
            beam="left"
          />
          <FeatureCard 
            icon={<Shield size={18} className="text-[#ffd700]" />}
            title="ENTERPRISE GRADE"
            desc="Secure, scalable solutions."
            delay={0.4}
            beam="left"
          />
        </div>

        {/* Center Showcase Video */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full max-w-[380px] aspect-[16/10] rounded-2xl overflow-hidden bg-black border border-gold-dark/40 shadow-[0_0_40px_rgba(212,175,55,0.2)] group shrink-0"
        >
          <video
            ref={videoRef}
            src="/Scene.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover scale-100 group-hover:scale-[1.05] transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/5 transition-colors duration-500" />
        </motion.div>

        {/* Right Cards */}
        <div className="hidden lg:flex flex-col gap-8 w-[260px] shrink-0">
          <FeatureCard 
            icon={<Zap size={18} className="text-[#ff8c00]" />}
            title="LIGHTNING FAST"
            desc="Rapid, high-quality delivery."
            delay={0.3}
            beam="right"
          />
          <FeatureCard 
            icon={<UserCheck size={18} className="text-[#ffd700]" />}
            title="CLIENT-FIRST"
            desc="Your success is our success."
            delay={0.5}
            beam="right"
          />
        </div>
      </div>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="relative z-10 flex gap-4 mt-6 mb-10 shrink-0"
      >
        <Link href="/about-us" className="btn-gold !text-[11px] !px-6 !py-2.5 shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:shadow-[0_0_25px_rgba(255,215,0,0.5)] transition-all">
          Our Story <ArrowRight size={14} />
        </Link>
        <a href="https://wa.me/923714744978" target="_blank" rel="noopener noreferrer" className="btn-outline-gold !text-[11px] !px-6 !py-2.5 hover:bg-gold-dark/20 transition-all cursor-pointer">
          Talk To Us <ArrowRight size={14} />
        </a>
      </motion.div>

      {/* Bottom Infinite Marquee */}
      <div className="relative z-10 w-full border-t border-gold-dark/20 py-2.5 bg-[#0a0a0a]/60 backdrop-blur-md shrink-0">
        <div className="marquee-container">
          <div className="marquee-track">
            {[...techStack, ...techStack, ...techStack].map((tech, i) => (
              <div key={i} className="flex items-center gap-3 whitespace-nowrap">
                <span className="w-1 h-1 rounded-full bg-gold-dark/70" />
                <span className="text-[10px] font-bold tracking-[0.1em] text-accent-mid uppercase">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon, title, desc, delay, beam }: { icon: React.ReactNode, title: string, desc: string, delay: number, beam: 'left' | 'right' }) {
  // If the card is on the left side, the video is to its right.
  // The beam should come out of the video (from right) and shoot leftwards towards the card.
  const isLeftCard = beam === 'left';

  return (
    <div className="relative flex items-center w-full">
      {/* Laser beam connecting video to card */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: delay, ease: "easeOut" }}
        style={{ originX: isLeftCard ? 1 : 0 }}
        className={`absolute top-1/2 -translate-y-1/2 w-12 xl:w-16 h-[2px] z-0 
          ${isLeftCard 
            ? 'right-[-3rem] xl:right-[-4rem] bg-gradient-to-l from-gold-bright to-transparent' 
            : 'left-[-3rem] xl:left-[-4rem] bg-gradient-to-r from-gold-bright to-transparent'
          }`}
      />

      {/* Glow dot where the beam hits the card */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.2, delay: delay + 0.4 }}
        className={`absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gold-light shadow-[0_0_15px_#ffd700] z-20 
          ${isLeftCard ? '-right-1' : '-left-1'}`}
      />

      {/* Actual Card */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: delay * 1.5 }}
        className="relative z-10 w-full"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4, delay: delay + 0.4 }}
          whileHover={{ y: -3, scale: 1.03 }}
          className="w-full bg-[#161616]/90 backdrop-blur-md rounded-xl p-5 lg:p-6 border border-gold-dark/40 hover:border-gold-light/80 transition-all duration-300 group shadow-[0_4px_20px_rgba(0,0,0,0.4)] hover:shadow-[0_4px_25px_rgba(212,175,55,0.2)] cursor-default"
        >
          <div className="w-10 h-10 rounded-full bg-black border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-inner">
            <div className="scale-110">{icon}</div>
          </div>
          <h3 className="text-[13px] font-extrabold text-white mb-2 tracking-wider">{title}</h3>
          <p className="text-[11.5px] text-accent-light leading-snug group-hover:text-white transition-colors duration-300">{desc}</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
