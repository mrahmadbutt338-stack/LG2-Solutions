"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Target } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Noor A.",
    rating: 5,
    text: "This platform changed the way I build my resume.",
  },
  {
    id: 2,
    name: "Ahmed R.",
    rating: 5,
    text: "Very smart features and super helpful support!",
  },
  {
    id: 3,
    name: "Lina S.",
    rating: 5,
    text: "Beautiful design and easy to customize.",
  },
  {
    id: 4,
    name: "Bilal K.",
    rating: 5,
    text: "Automated my entire workflow in just a few days.",
  },
  {
    id: 5,
    name: "Sarah M.",
    rating: 5,
    text: "The best digital agency I have ever worked with.",
  },
  {
    id: 6,
    name: "Omar T.",
    rating: 5,
    text: "Incredible attention to detail and premium quality.",
  }
];

export default function Testimonials() {
  const [isOpen, setIsOpen] = useState(false);
  const [introFinished, setIntroFinished] = useState(false);

  const handleUnlock = () => {
    if (!isOpen) {
      setIsOpen(true);
      setIntroFinished(false);
    } else {
      setIsOpen(false);
      setIntroFinished(false);
    }
  };

  // Duplicate reviews for infinite scroll
  const duplicatedReviews = [...reviews, ...reviews];

  return (
    <section className="relative w-full py-24 bg-[#111111] text-white overflow-hidden font-sans" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 items-center min-h-[400px]">
          
          {/* Left Side - Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-start space-y-4 w-full lg:w-1/3 shrink-0"
          >
            <div className="flex items-center gap-3 text-[#FFB800] text-xs font-black tracking-[0.2em] uppercase">
              <span className="w-8 h-[1px] bg-gradient-to-r from-transparent to-[#FFB800]"></span>
              SUCCESS STORIES
              <span className="w-8 h-[1px] bg-gradient-to-l from-transparent to-[#FFB800]"></span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold leading-tight text-white mt-4">
              What Our <br />
              <span className="text-[#FFB800]">
                Clients Say
              </span>
            </h2>
            
            <p className="text-[#A4A4A4] text-sm md:text-base max-w-sm leading-relaxed mt-4">
              Real results for real businesses. See why companies trust Logitrix Solutions.
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleUnlock}
              className={`flex items-center space-x-2 px-6 py-3 mt-6 font-bold transition-all duration-300 rounded-xl shadow-[0_0_15px_rgba(255,184,0,0.3)] ${
                isOpen ? "bg-[#333333] text-gray-400 hover:text-white shadow-none" : "bg-[#FFB800] hover:bg-[#E6A600] text-black"
              }`}
            >
              <Target className="w-5 h-5" />
              <span>{isOpen ? "Lock Stories" : "Unlock Stories"}</span>
            </motion.button>
          </motion.div>

          {/* Right Side - Timeline and Reviews */}
          <div className="w-full lg:w-2/3 h-[300px] relative overflow-hidden flex items-center">
            <AnimatePresence>
              {isOpen && (
                <motion.div 
                  className="absolute left-0 right-0 flex items-center"
                  initial={false}
                  animate={introFinished ? {
                    x: ["0%", "-50%"]
                  } : {
                    x: "0%"
                  }}
                  transition={introFinished ? {
                    repeat: Infinity,
                    ease: "linear",
                    duration: 12
                  } : {}}
                  onAnimationComplete={(definition) => {
                    // When the initial sequence finishes (which doesn't animate x, but we can use a separate useEffect for the timeout)
                  }}
                >
                  <div className="flex relative pl-4">
                    {/* The continuous horizontal line */}
                    <motion.div 
                      className="absolute top-[11px] left-0 h-[2px] bg-[#333] z-0"
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 1.5, ease: "easeInOut" }}
                    />

                    {duplicatedReviews.map((review, index) => {
                      // We only want the intro animation to stagger for the first 3-4 visible items
                      const isInitialSet = index < reviews.length;
                      const delay = isInitialSet ? index * 0.4 : 0;

                      return (
                        <div key={`${review.id}-${index}`} className="relative flex flex-col items-center mr-6 shrink-0 w-[260px]">
                          {/* Timeline Dot & Glow */}
                          <div className="relative flex justify-center w-full z-10 h-[24px]">
                            {introFinished || !isInitialSet ? (
                              <div className="w-[14px] h-[14px] rounded-full bg-[#FFB800] shadow-[0_0_10px_#FFB800,0_0_20px_#FFB800]" />
                            ) : (
                              <motion.div
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: delay + 0.5, duration: 0.3 }}
                                className="w-[14px] h-[14px] rounded-full bg-[#FFB800] shadow-[0_0_10px_#FFB800,0_0_20px_#FFB800]"
                                onAnimationComplete={() => {
                                  if (index === 2) { // Start slider after first 3 dots appear
                                    setTimeout(() => setIntroFinished(true), 1000);
                                  }
                                }}
                              />
                            )}
                          </div>

                          {/* Connection Line */}
                          <div className="w-[2px] h-[20px] bg-[#333]" />

                          {/* Review Card */}
                          <TestimonialCard 
                            review={review} 
                            isAnimated={!introFinished && isInitialSet} 
                            delay={delay} 
                          />
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ review, isAnimated, delay }: { review: any; isAnimated: boolean; delay: number }) {
  const cardRef = React.useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  const content = (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="w-full bg-[#1A1A1A] border border-[#333] rounded-2xl p-6 relative group overflow-hidden transition-colors duration-300 hover:border-[#FFB800]"
    >
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0"
        style={{
          background: 'radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), rgba(255,184,0,0.15), transparent 40%)'
        }}
      />
      <div className="relative z-10">
        <div className="absolute -top-2 -left-2">
          <span className="text-[#FFB800] font-serif text-4xl leading-none">"</span>
        </div>
        <p className="text-gray-300 text-sm mt-6 mb-8 h-[60px] line-clamp-3 relative z-10">
          {review.text}
        </p>
        <div className="flex flex-col gap-2 relative z-10">
          <span className="text-gray-400 text-sm font-medium">— {review.name}</span>
          <div className="flex">
            {[...Array(review.rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-[#FFB800] fill-[#FFB800]" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  if (isAnimated) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: delay + 0.7, duration: 0.5, ease: "easeOut" }}
        className="w-full"
      >
        {content}
      </motion.div>
    );
  }

  return <div className="w-full">{content}</div>;
}
