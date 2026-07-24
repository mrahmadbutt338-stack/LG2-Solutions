'use client';

import { useEffect, useRef, useState } from 'react';

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const [isHoverDevice, setIsHoverDevice] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      setIsHoverDevice(true);
    }
  }, []);

  useEffect(() => {
    if (!isHoverDevice) return;
    const cursor = cursorRef.current;
    const dot = cursorDotRef.current;
    if (!cursor || !dot) return;

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let raf: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    };

    const animate = () => {
      cursorX += (mouseX - cursorX) * 0.08;
      cursorY += (mouseY - cursorY) * 0.08;
      cursor.style.left = `${cursorX}px`;
      cursor.style.top = `${cursorY}px`;
      raf = requestAnimationFrame(animate);
    };

    const onMouseEnterInteractive = () => {
      cursor.classList.add('scale-150', 'opacity-50');
      dot.classList.add('scale-0');
    };
    const onMouseLeaveInteractive = () => {
      cursor.classList.remove('scale-150', 'opacity-50');
      dot.classList.remove('scale-0');
    };

    const interactives = document.querySelectorAll('a, button, [role="button"], input, textarea, .glass');
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', onMouseEnterInteractive);
      el.addEventListener('mouseleave', onMouseLeaveInteractive);
    });

    document.addEventListener('mousemove', onMouseMove);
    raf = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(raf);
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', onMouseEnterInteractive);
        el.removeEventListener('mouseleave', onMouseLeaveInteractive);
      });
    };
  }, [isHoverDevice]);

  if (!isHoverDevice) return null;

  return (
    <>
      {/* Main cursor ring */}
      <div
        ref={cursorRef}
        className="fixed pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 transition-transform duration-300"
        style={{ left: '-100px', top: '-100px' }}
      >
        <div
          className="w-10 h-10 rounded-full border-2 transition-all duration-300"
          style={{ borderColor: '#d4af37', boxShadow: '0 0 15px rgba(212,175,55,0.5)' }}
        />
      </div>
      {/* Dot cursor */}
      <div
        ref={cursorDotRef}
        className="fixed pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full transition-transform duration-150"
        style={{
          left: '-100px',
          top: '-100px',
          background: '#ffd700',
          boxShadow: '0 0 8px rgba(255,215,0,0.8)',
        }}
      />
    </>
  );
}
