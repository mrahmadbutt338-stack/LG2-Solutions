"use client";

import Link from 'next/link';
import { Link as LinkIcon, GraduationCap, Mountain } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function LiveProjects() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section 
      ref={sectionRef}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onMouseMove={handleMouseMove}
      className="section-padding relative overflow-hidden border-t border-gold-dark/10"
      style={{ background: 'linear-gradient(to bottom, #050505 0%, #0a0a0a 100%)' }}
    >
      {/* Interactive Cursor Glow */}
      <div 
        className={`absolute pointer-events-none z-0 rounded-full blur-[100px] transition-opacity duration-500 ease-in-out ${isHovering ? 'opacity-30' : 'opacity-0'}`}
        style={{
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(212,175,55,0.4) 0%, transparent 70%)',
          left: mousePos.x - 250,
          top: mousePos.y - 250,
          animation: 'pulseGlow 2s infinite'
        }}
      />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-12 relative">
          <h2 className="font-cinzel font-black text-white text-2xl md:text-4xl tracking-widest uppercase">
            Our <span className="gold-text">Live</span> Projects
          </h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-px w-24 bg-gradient-to-r from-transparent to-gold-dark"></div>
            <div className="w-2 h-2 rotate-45 bg-gold-light shadow-[0_0_10px_rgba(255,215,0,0.8)]"></div>
            <div className="h-px w-24 bg-gradient-to-l from-transparent to-gold-dark"></div>
          </div>
        </div>

        {/* Main Side-by-Side Containers */}
        <div className="flex flex-col lg:flex-row justify-center lg:gap-0 max-w-[1000px] mx-auto py-4 relative">
          
          {/* Center glowing node (Desktop only) */}
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none"
          >
            {/* The bright star flare in the center */}
            <div className="w-1 h-12 bg-gold-light blur-[2px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
            <div className="w-12 h-1 bg-gold-light blur-[2px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
            <div className="w-3 h-3 bg-white rounded-full shadow-[0_0_30px_10px_rgba(255,215,0,1)] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[radial-gradient(circle,rgba(212,175,55,0.3)_0%,transparent_50%)] blur-xl"></div>
          </motion.div>

          {/* Center glowing node (Desktop only) */}

          {/* Left Project - PISC */}
          <motion.div 
            initial={{ opacity: 0, x: 150 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-1/2 relative flex items-center group"
          >
            
            {/* SVG Background (Desktop) */}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="hidden lg:block absolute inset-0 w-full h-full z-0 drop-shadow-2xl">
              <path 
                d="M 2,0 L 80,0 L 100,50 L 80,100 L 2,100 Q 0,100 0,98 L 0,2 Q 0,0 2,0 Z"
                stroke="rgba(212,175,55,0.8)" 
                strokeWidth="2" 
                fill="#111111" 
                vectorEffect="non-scaling-stroke"
                className="transition-all duration-500 group-hover:stroke-[rgba(255,215,0,1)]"
              />
            </svg>

            {/* Mobile Background */}
            <div className="lg:hidden absolute inset-0 bg-[#111111] border border-gold-dark/40 rounded-2xl z-0"></div>

            {/* Content Wrapper */}
            <div className="relative z-10 p-5 lg:py-5 lg:px-6 lg:pr-[80px] flex flex-col w-full h-full">
              {/* Top Row: Title */}
              <div className="w-full text-center mb-4">
                <h3 className="font-inter font-bold text-lg xl:text-xl text-gold-light tracking-wide">
                  Professional IT Skills College
                </h3>
              </div>

              {/* Middle Row: Image and Text */}
              <div className="flex flex-col xl:flex-row items-center gap-5 w-full mb-6">
                {/* Image */}
                <div className="w-full xl:w-[40%] perspective-1000">
                  <div className="relative transform transition-transform duration-700 group-hover:rotate-y-12 group-hover:scale-105">
                    <div className="bg-[#1c1c1c] p-1.5 rounded-t-xl border-t border-l border-r border-gray-700 shadow-2xl relative overflow-hidden">
                       <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent z-10 pointer-events-none"></div>
                       <img 
                          src="/images/pisc.png" 
                          alt="Professional IT Skills College" 
                          className="w-full aspect-[16/10] object-cover rounded-sm border border-black/50"
                          onError={(e) => {
                            e.currentTarget.src = "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800";
                          }}
                       />
                    </div>
                    <div className="bg-gradient-to-b from-gray-400 to-gray-500 h-2 rounded-b-xl shadow-lg relative z-20 border-t border-gray-300">
                       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/4 h-0.5 bg-gray-300 rounded-b-md"></div>
                    </div>
                  </div>
                </div>

                {/* Text */}
                <div className="w-full xl:w-[60%] text-left">
                  <p className="font-rajdhani text-gray-300 text-sm xl:text-base leading-relaxed">
                    Modern, responsive and user-friendly website for Professional IT Skills College Lahore. It includes courses, student information, admissions and more with a clean UI/UX.
                  </p>
                </div>
              </div>

              {/* Bottom Row: Button */}
              <div className="w-full mt-auto flex justify-center">
                <a 
                  href="https://professionalitskillscollege.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-gold-dark text-gold-light hover:bg-gold-dark hover:text-black transition-all duration-300 text-xs font-bold tracking-widest shadow-[0_0_15px_rgba(212,175,55,0.1)] hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                >
                  VIEW LIVE PROJECT <LinkIcon size={14} />
                </a>
              </div>
            </div>
            
            {/* Graduation Cap Icon on Diagonal */}
            <div className="hidden lg:flex absolute z-20 w-12 h-14 items-center justify-center pointer-events-none"
                 style={{ left: '90%', top: '25%', transform: 'translate(-50%, -50%)', animation: 'slideLeftDiagonal 6s ease-in-out infinite' }}>
               {/* Hexagon background */}
               <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full drop-shadow-[0_0_10px_rgba(212,175,55,0.3)]">
                  <polygon points="50,5 95,25 95,75 50,95 5,75 5,25" fill="#1a1a18" stroke="rgba(212,175,55,0.8)" strokeWidth="3" />
               </svg>
               <GraduationCap className="text-gold-light relative z-10" size={20} />
            </div>
          </motion.div>


          {/* Right Project - Shamal Tourism */}
          <motion.div 
            initial={{ opacity: 0, x: -150 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-1/2 relative flex items-center group mt-6 lg:mt-0"
          >
            
            {/* SVG Background (Desktop) */}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="hidden lg:block absolute inset-0 w-full h-full z-0 drop-shadow-2xl">
              <path 
                d="M 98,0 L 20,0 L 0,50 L 20,100 L 98,100 Q 100,100 100,98 L 100,2 Q 100,0 98,0 Z"
                stroke="rgba(212,175,55,0.8)" 
                strokeWidth="2" 
                fill="#111111" 
                vectorEffect="non-scaling-stroke"
                className="transition-all duration-500 group-hover:stroke-[rgba(255,215,0,1)]"
              />
            </svg>

            {/* Mobile Background */}
            <div className="lg:hidden absolute inset-0 bg-[#111111] border border-gold-dark/40 rounded-2xl z-0"></div>

            {/* Content Wrapper */}
            <div className="relative z-10 p-5 lg:py-5 lg:px-6 lg:pl-[80px] flex flex-col w-full h-full">
              {/* Top Row: Title */}
              <div className="w-full text-center mb-4">
                <h3 className="font-inter font-bold text-lg xl:text-xl text-gold-light tracking-wide">
                  ShamalTourism.com
                </h3>
              </div>

              {/* Middle Row: Text and Image */}
              <div className="flex flex-col xl:flex-row items-center gap-5 w-full mb-6">
                {/* Text */}
                <div className="w-full xl:w-[60%] text-left order-2 xl:order-1">
                  <p className="font-rajdhani text-gray-300 text-sm xl:text-base leading-relaxed">
                    A complete tourism platform highlighting the beauty of Pakistan, travel packages, destinations and tourism services with an engaging experience.
                  </p>
                </div>
                
                {/* Image */}
                <div className="w-full xl:w-[40%] perspective-1000 order-1 xl:order-2">
                  <div className="relative transform transition-transform duration-700 group-hover:-rotate-y-12 group-hover:scale-105">
                    <div className="bg-[#1c1c1c] p-1.5 rounded-t-xl border-t border-l border-r border-gray-700 shadow-2xl relative overflow-hidden">
                       <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent z-10 pointer-events-none"></div>
                       <img 
                          src="/images/shamal_live_new.png" 
                          alt="Shamal Tourism" 
                          className="w-full aspect-[16/10] object-cover rounded-sm border border-black/50"
                          onError={(e) => {
                            e.currentTarget.src = "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800";
                          }}
                       />
                    </div>
                    <div className="bg-gradient-to-b from-gray-400 to-gray-500 h-2 rounded-b-xl shadow-lg relative z-20 border-t border-gray-300">
                       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/4 h-0.5 bg-gray-300 rounded-b-md"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Row: Button */}
              <div className="w-full mt-auto flex justify-center">
                <a 
                  href="https://shamaltourism.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-gold-dark text-gold-light hover:bg-gold-dark hover:text-black transition-all duration-300 text-xs font-bold tracking-widest shadow-[0_0_15px_rgba(212,175,55,0.1)] hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                >
                  VIEW LIVE PROJECT <LinkIcon size={14} />
                </a>
              </div>
            </div>

            {/* Mountain Icon on Diagonal */}
            <div className="hidden lg:flex absolute z-20 w-12 h-14 items-center justify-center pointer-events-none"
                 style={{ left: '10%', top: '25%', transform: 'translate(-50%, -50%)', animation: 'slideRightDiagonal 6s ease-in-out infinite reverse' }}>
               {/* Hexagon background */}
               <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full drop-shadow-[0_0_10px_rgba(212,175,55,0.3)]">
                  <polygon points="50,5 95,25 95,75 50,95 5,75 5,25" fill="#1a1a18" stroke="rgba(212,175,55,0.8)" strokeWidth="3" />
               </svg>
               <Mountain className="text-gold-light relative z-10" size={20} />
            </div>
          </motion.div>

        </div>
      </div>
      
      {/* Custom styles */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.1); }
        }
        
        @keyframes slideLeftDiagonal {
          0%, 100% { left: 82%; top: 5%; }
          50% { left: 90%; top: 25%; }
        }
        
        @keyframes slideRightDiagonal {
          0%, 100% { left: 18%; top: 5%; }
          50% { left: 10%; top: 25%; }
        }
        
        .perspective-1000 {
          perspective: 1000px;
        }
        .rotate-y-12 {
          transform: rotateY(12deg);
        }
        .-rotate-y-12 {
          transform: rotateY(-12deg);
        }
      `}} />
    </section>
  );
}
