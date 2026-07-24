'use client';

import { motion } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

const steps = [
  { num: '01', title: 'DISCOVERY', desc: 'We analyze your business, goals, target audience, and competitive landscape to build a solid foundation.', icon: '🔍' },
  { num: '02', title: 'STRATEGY', desc: 'A comprehensive roadmap is crafted covering tech stack, features, timelines, and success metrics.', icon: '🎯' },
  { num: '03', title: 'DESIGN', desc: 'Premium UI/UX designs that wow users — wireframes, prototypes, and pixel-perfect mockups.', icon: '🎨' },
  { num: '04', title: 'DEVELOP', desc: 'Expert engineers build your solution with clean, scalable, production-ready code.', icon: '⚙️' },
  { num: '05', title: 'TEST', desc: 'Rigorous QA, performance testing, security audits, and user acceptance testing.', icon: '✅' },
  { num: '06', title: 'LAUNCH', desc: 'Seamless deployment with zero downtime, monitoring setup, and go-live support.', icon: '🚀' },
  { num: '07', title: 'SUPPORT', desc: 'Ongoing maintenance, feature updates, performance optimization, and dedicated support.', icon: '🛡️' },
];

export default function Process() {
  const [mounted, setMounted] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    sectionRef.current.style.setProperty('--mouse-x', `${x}px`);
    sectionRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setAnimationKey(prev => prev + 1);
    }, 8500); // 3.5s for animation + 5s wait
    return () => clearInterval(interval);
  }, []);

  return (
    <section 
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[#141414] pt-16 pb-8 group"
    >
      {/* Background mimicking the provided screenshot */}
      <div className="absolute inset-0 z-0 pointer-events-none"
        style={{ background: 'radial-gradient(circle at top, #222222 0%, #141414 70%)' }}
      />
      {/* Dynamic Section Flashlight Glow */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none z-[1]"
        style={{
          background: 'radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(212,175,55,0.05), transparent 40%)'
        }}
      />
      {/* Header */}
      <div className="relative z-10 text-center mb-16 px-6">
        <h2 className="text-4xl md:text-[2.75rem] font-black text-white mb-6 tracking-wide">
          How We <span className="text-[#ffd700]">WORK</span>
        </h2>
        <p className="text-[#999999] max-w-3xl mx-auto text-[13px] md:text-[15px] leading-relaxed font-medium">
          A battle-tested process that ensures predictable results, transparent communication,<br className="hidden md:block"/> and exceptional outcomes.
        </p>
      </div>

      {/* Desktop Horizontal Timeline */}
      <div key={`desktop-${animationKey}`} className="hidden lg:block relative w-full max-w-[1500px] mx-auto h-[260px] px-4 z-10">
        {/* The horizontal connecting line */}
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: '90%' }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 3.5, ease: "linear" }}
          className="absolute top-[40px] left-[5%] h-[1px] bg-[#ffd700]/30 z-0" 
        />

        {mounted && steps.map((step, i) => {
          // Math to evenly distribute the 7 items along the 84% width (from 8% to 92%)
          const finalLeft = 8 + (i * (84 / (steps.length - 1)));
          // Start from the previous item's position
          const startLeft = i === 0 ? finalLeft : 8 + ((i - 1) * (84 / (steps.length - 1)));

          return (
            <motion.div
              key={i}
              initial={{ left: `${startLeft}%`, opacity: 0, scale: 0.5 }}
              whileInView={{ left: `${finalLeft}%`, opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ 
                duration: 0.6, 
                delay: i * 0.45, // Sequential pop-out delay
                ease: "easeOut"
              }}
              className="absolute top-0 w-[14%] -ml-[7%] z-10"
            >
              {/* Continuous floating animation */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
                className="flex flex-col items-center text-center w-full"
              >
                {/* Timeline Node Circle */}
                <div className="w-[80px] h-[80px] rounded-full border border-white/10 bg-[#1a1a1a] flex flex-col items-center justify-center gap-0.5 shadow-[0_5px_15px_rgba(0,0,0,0.5)] z-10 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[#ffd700]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="text-[22px] drop-shadow-md z-10 mt-1">{step.icon}</span>
                  <span className="text-[#ffd700] font-black text-[10px] tracking-widest z-10">{step.num}</span>
                </div>
                
                {/* Title with hover */}
                <motion.h3 
                  whileHover={{ color: '#ffd700', scale: 1.05 }} 
                  className="mt-6 text-[12px] xl:text-[13px] font-black text-white tracking-widest cursor-pointer uppercase transition-colors"
                >
                  {step.title}
                </motion.h3>
                
                {/* Description */}
                <p className="mt-3 text-[10px] xl:text-[11px] text-[#777777] leading-[1.6] max-w-[95%]">
                  {step.desc}
                </p>
              </motion.div>
            </motion.div>
          )
        })}
      </div>

      {/* Mobile Vertical Timeline */}
      <div key={`mobile-${animationKey}`} className="block lg:hidden relative w-full px-6 z-10">
        <motion.div 
          initial={{ height: 0 }}
          whileInView={{ height: '100%' }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 3.5, ease: "linear" }}
          className="absolute left-[39px] top-0 w-[1px] bg-[#ffd700]/30 z-0" 
        />
        
        <div className="flex flex-col gap-10">
          {mounted && steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.3 }}
              className="relative flex items-start gap-5 z-10"
            >
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
                className="w-[80px] h-[80px] shrink-0 rounded-full border border-white/10 bg-[#1a1a1a] flex flex-col items-center justify-center gap-0.5 shadow-lg relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-[#ffd700]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="text-[22px] drop-shadow-md z-10 mt-1">{step.icon}</span>
                <span className="text-[#ffd700] font-black text-[10px] tracking-widest z-10">{step.num}</span>
              </motion.div>
              
              <div className="pt-2">
                <motion.h3 
                  whileHover={{ color: '#ffd700', x: 5 }} 
                  className="text-[13px] font-black text-white tracking-widest cursor-pointer uppercase mb-2 inline-block transition-colors"
                >
                  {step.title}
                </motion.h3>
                <p className="text-[11px] text-[#777777] leading-[1.6]">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
