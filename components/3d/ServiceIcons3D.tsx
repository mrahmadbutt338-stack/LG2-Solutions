'use client';

import { motion } from 'framer-motion';
import { Code, Smartphone, Cpu, Network, Server, BarChart3 } from 'lucide-react';

const FloatingBase = ({ children }: { children: React.ReactNode }) => (
  <div className="relative w-full h-full flex items-center justify-center" style={{ perspective: '800px', transformStyle: 'preserve-3d' }}>
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      className="relative flex items-center justify-center w-full h-full"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* 3D Base Pad */}
      <div 
        className="absolute bottom-4 w-20 h-20 rounded-xl"
        style={{
          transform: 'rotateX(65deg) rotateZ(45deg) translateZ(-20px)',
          background: 'linear-gradient(135deg, rgba(212,175,55,0.1), rgba(10,10,10,0.8))',
          boxShadow: '0 0 15px rgba(212,175,55,0.2), inset 0 0 10px rgba(212,175,55,0.3)',
          border: '1px solid rgba(212,175,55,0.2)',
        }}
      />
      {children}
    </motion.div>
  </div>
);

// 1. Web Development -> Code Cube
export const CodeCube3D = () => {
  return (
    <FloatingBase>
      <motion.div 
        animate={{ rotateY: [0, 360] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        className="relative w-12 h-12"
        style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-20deg) rotateY(35deg)' }}
      >
        {/* Front */}
        <div className="absolute inset-0 border border-[#ffd700]/50 bg-black/60 flex items-center justify-center shadow-[0_0_15px_rgba(255,215,0,0.3)] backdrop-blur-sm" style={{ transform: 'translateZ(24px)' }}>
          <span className="text-[#ffd700] font-black text-lg tracking-tighter">{'</>'}</span>
        </div>
        {/* Back */}
        <div className="absolute inset-0 border border-[#ffd700]/30 bg-black/80" style={{ transform: 'rotateY(180deg) translateZ(24px)' }} />
        {/* Right */}
        <div className="absolute inset-0 border border-[#ffd700]/40 bg-[#111]/80" style={{ transform: 'rotateY(90deg) translateZ(24px)' }} />
        {/* Left */}
        <div className="absolute inset-0 border border-[#ffd700]/40 bg-[#111]/80" style={{ transform: 'rotateY(-90deg) translateZ(24px)' }} />
        {/* Top */}
        <div className="absolute inset-0 border border-[#ffd700]/40 bg-[#222]/80" style={{ transform: 'rotateX(90deg) translateZ(24px)' }} />
        {/* Bottom */}
        <div className="absolute inset-0 border border-[#ffd700]/30 bg-black/90" style={{ transform: 'rotateX(-90deg) translateZ(24px)' }} />
      </motion.div>
    </FloatingBase>
  );
};

// 2. App Development -> Smartphone
export const Smartphone3D = () => {
  return (
    <FloatingBase>
      <motion.div
        animate={{ rotateY: [-10, 10, -10] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-12 h-20 rounded-[4px] border-[2px] border-[#d4af37]/60 bg-[#111] shadow-[0_0_20px_rgba(212,175,55,0.2)] flex flex-col items-center justify-center"
        style={{ transformStyle: 'preserve-3d', transform: 'rotateX(10deg) rotateY(-15deg)' }}
      >
        <div className="absolute -left-[3px] top-3 w-[2px] h-3 bg-[#d4af37]/50 rounded-l-sm" />
        <div className="absolute -left-[3px] top-7 w-[2px] h-4 bg-[#d4af37]/50 rounded-l-sm" />
        <div className="w-[90%] h-[90%] border border-[#333] rounded-[2px] bg-gradient-to-b from-[#222] to-[#0a0a0a] flex items-center justify-center relative overflow-hidden">
           <Smartphone size={16} className="text-[#ffd700] drop-shadow-[0_0_5px_rgba(255,215,0,0.8)]" />
           {/* Screen reflection */}
           <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent w-[200%] h-[200%] -translate-x-1/4 -translate-y-1/4 rotate-45 pointer-events-none" />
        </div>
      </motion.div>
    </FloatingBase>
  );
};

// 3. AI Automation -> AI Chip
export const AiChip3D = () => {
  return (
    <FloatingBase>
      <motion.div
        animate={{ rotateY: [-15, 15, -15], rotateZ: [-5, 5, -5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-16 h-16 flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d', transform: 'rotateX(40deg) rotateZ(10deg)' }}
      >
        {/* Bottom layer */}
        <div className="absolute inset-0 bg-[#1a1a1a] border border-[#d4af37]/30 rounded-md shadow-[0_10px_20px_rgba(0,0,0,0.8)]" style={{ transform: 'translateZ(0px)' }} />
        {/* Middle layer */}
        <div className="absolute w-[80%] h-[80%] bg-[#222] border border-[#ffd700]/50 rounded-sm" style={{ transform: 'translateZ(6px)' }} />
        {/* Top layer (Core) */}
        <div className="absolute w-[50%] h-[50%] bg-gradient-to-br from-[#ffd700]/20 to-transparent border border-[#ffd700] rounded-sm flex items-center justify-center shadow-[0_0_15px_rgba(255,215,0,0.5),inset_0_0_10px_rgba(255,215,0,0.5)] backdrop-blur-sm" style={{ transform: 'translateZ(12px)' }}>
          <span className="text-[#ffd700] font-black text-xs">AI</span>
        </div>
        
        {/* Traces */}
        {[...Array(4)].map((_, i) => (
          <div key={i} className={`absolute w-[4px] h-[10px] bg-[#d4af37]/80 rounded-sm shadow-[0_0_5px_rgba(212,175,55,0.8)]
            ${i === 0 ? '-top-2 left-1/4' : i === 1 ? '-bottom-2 left-3/4' : i === 2 ? '-left-2 top-3/4 w-[10px] h-[4px]' : '-right-2 top-1/4 w-[10px] h-[4px]'}`}
            style={{ transform: 'translateZ(3px)' }}
          />
        ))}
      </motion.div>
    </FloatingBase>
  );
};

// 4. Social Media -> Interconnected Sphere
export const SocialSphere3D = () => {
  return (
    <FloatingBase>
      <motion.div
        animate={{ rotateY: [0, 360], rotateX: [0, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="relative w-16 h-16 flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="absolute inset-0 rounded-full border border-[#d4af37]/40 shadow-[0_0_15px_rgba(212,175,55,0.1)]" style={{ transform: 'rotateY(0deg)' }} />
        <div className="absolute inset-0 rounded-full border border-[#d4af37]/40 shadow-[0_0_15px_rgba(212,175,55,0.1)]" style={{ transform: 'rotateY(60deg)' }} />
        <div className="absolute inset-0 rounded-full border border-[#d4af37]/40 shadow-[0_0_15px_rgba(212,175,55,0.1)]" style={{ transform: 'rotateY(120deg)' }} />
        <div className="absolute inset-0 rounded-full border border-[#d4af37]/40 shadow-[0_0_15px_rgba(212,175,55,0.1)]" style={{ transform: 'rotateX(90deg)' }} />
        
        <div className="w-6 h-6 rounded-full bg-[#ffd700]/20 border border-[#ffd700] shadow-[0_0_20px_rgba(255,215,0,0.6),inset_0_0_10px_rgba(255,215,0,0.5)] flex items-center justify-center backdrop-blur-md">
          <Network size={12} className="text-[#ffd700]" />
        </div>
      </motion.div>
    </FloatingBase>
  );
};

// 5. SAAS Development -> Server Stack
export const ServerStack3D = () => {
  return (
    <FloatingBase>
      <motion.div
        animate={{ rotateY: [-20, 20, -20] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-14 h-16 flex flex-col justify-between"
        style={{ transformStyle: 'preserve-3d', transform: 'rotateX(15deg) rotateY(-25deg)' }}
      >
        {[...Array(3)].map((_, i) => (
          <div key={i} className="relative w-full h-[14px] bg-[#1a1a1a] border border-[#d4af37]/50 shadow-[0_4px_10px_rgba(0,0,0,0.8)] rounded-[2px] flex items-center px-1" style={{ transformStyle: 'preserve-3d' }}>
            {/* Front face dots */}
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-[#ffd700] shadow-[0_0_5px_rgba(255,215,0,0.8)]" />
              <div className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_5px_rgba(96,165,250,0.8)]" />
            </div>
            {/* Top face of server */}
            <div className="absolute -top-[14px] left-0 w-full h-[14px] bg-[#2a2a2a] border border-[#d4af37]/30 origin-bottom" style={{ transform: 'rotateX(90deg)' }} />
            {/* Side face of server */}
            <div className="absolute top-0 -right-[8px] w-[8px] h-[14px] bg-[#111] border border-[#d4af37]/30 origin-left" style={{ transform: 'rotateY(90deg)' }} />
          </div>
        ))}
      </motion.div>
    </FloatingBase>
  );
};

// 6. Digital Strategy -> Analytics Dashboard
export const AnalyticsBoard3D = () => {
  return (
    <FloatingBase>
      <motion.div
        animate={{ rotateY: [-10, 10, -10], rotateZ: [-5, 5, -5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-16 h-12 bg-[#111]/80 backdrop-blur-md border border-[#d4af37]/60 shadow-[0_0_20px_rgba(212,175,55,0.15)] rounded-sm flex items-end justify-center gap-1 p-1"
        style={{ transformStyle: 'preserve-3d', transform: 'rotateX(30deg) rotateY(-20deg)' }}
      >
        {/* Bars */}
        <motion.div animate={{ scaleY: [0.5, 1, 0.5] }} transition={{ duration: 3, repeat: Infinity }} className="w-2.5 h-[40%] bg-[#d4af37]/50 border border-[#ffd700] shadow-[0_0_10px_rgba(212,175,55,0.4)] rounded-t-sm origin-bottom" style={{ transform: 'translateZ(4px)' }} />
        <motion.div animate={{ scaleY: [0.7, 1.2, 0.7] }} transition={{ duration: 4, repeat: Infinity }} className="w-2.5 h-[60%] bg-[#ffd700]/70 border border-[#ffd700] shadow-[0_0_10px_rgba(255,215,0,0.5)] rounded-t-sm origin-bottom" style={{ transform: 'translateZ(8px)' }} />
        <motion.div animate={{ scaleY: [0.3, 0.8, 0.3] }} transition={{ duration: 2.5, repeat: Infinity }} className="w-2.5 h-[30%] bg-blue-500/50 border border-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.5)] rounded-t-sm origin-bottom" style={{ transform: 'translateZ(4px)' }} />
        <motion.div animate={{ scaleY: [0.8, 1.4, 0.8] }} transition={{ duration: 3.5, repeat: Infinity }} className="w-2.5 h-[80%] bg-[#ffd700] border border-white/50 shadow-[0_0_15px_rgba(255,215,0,0.8)] rounded-t-sm origin-bottom" style={{ transform: 'translateZ(12px)' }} />
      </motion.div>
    </FloatingBase>
  );
};
