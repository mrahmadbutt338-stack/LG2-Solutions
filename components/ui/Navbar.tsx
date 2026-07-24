'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useIntroStore } from '@/lib/store/useIntroStore';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about-us', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const introFinished = useIntroStore((state) => state.introFinished);
  
  // Is this the home page where the intro animation should run?
  const isHome = pathname === '/';
  
  // If we are on the home page and intro is not finished, hide the navbar
  const hideNav = isHome && !introFinished;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      {/* Top bar */}
      <div 
        className={cn(
          "hidden md:block relative z-50 bg-black/50 border-b border-gold-dark/20 py-1.5 transition-all duration-[1000ms] ease-[cubic-bezier(0.19,1,0.22,1)]",
          hideNav ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
        )}
      >
        <div className="container mx-auto px-6 flex justify-between items-center text-[9px] text-accent-mid font-inter font-bold tracking-widest uppercase opacity-70">
          <span>🇵🇰 Pakistan&apos;s Premium Digital Agency</span>
          <div className="flex items-center gap-6">
            <a href="tel:+923061610701" className="flex items-center gap-1 hover:text-gold-light transition-colors">
              <Phone size={10} /> +92 306 161 0701
            </a>
            <a href="mailto:info@logitrixsolutions.com" className="flex items-center gap-1 hover:text-gold-light transition-colors">
              <Mail size={10} /> info@logitrixsolutions.com
            </a>
          </div>
        </div>
      </div>

      <nav
        className={cn(
          'fixed left-0 right-0 z-50 transition-all duration-[1000ms] ease-[cubic-bezier(0.19,1,0.22,1)]',
          scrolled
            ? 'top-0 bg-background/95 backdrop-blur-xl border-b border-gold-dark/20 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
            : 'top-0 md:top-[29px] bg-transparent',
          hideNav ? '-translate-y-[80px] opacity-0' : 'translate-y-0 opacity-100'
        )}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-16 md:h-18">
            {/* Brand */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 flex items-center justify-center">
                <div
                  className="absolute inset-0 rounded-full opacity-60 group-hover:opacity-100 transition-opacity"
                  style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.3), transparent)' }}
                />
                <img
                  src="/logo.png"
                  alt="Logitrix Logo"
                  className="w-7 h-7 object-contain relative z-10"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-inter font-black text-white text-base tracking-tight leading-none group-hover:text-gold-light transition-colors">
                  LOGITRIX
                </span>
                <span className="font-inter text-[7px] tracking-[0.4em] text-accent-mid uppercase font-bold">
                  Solutions
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'font-inter font-bold text-[10px] tracking-[0.2em] uppercase transition-all duration-300 relative group',
                    pathname === link.href
                      ? 'text-gold-light'
                      : 'text-accent-mid hover:text-white'
                  )}
                >
                  <span className="relative overflow-hidden block h-[16px]">
                    <span className="flex flex-col transition-transform duration-300 group-hover:-translate-y-1/2">
                      <span className="h-[16px] flex items-center leading-none">{link.label}</span>
                      <span className="h-[16px] flex items-center leading-none">{link.label}</span>
                    </span>
                  </span>
                  <span className={cn(
                    'absolute -bottom-1 left-0 h-[1px] bg-gold-light transition-all duration-300',
                    pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                  )} />
                </Link>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="https://wa.me/923061610701"
                target="_blank"
                className="flex items-center gap-2 text-[9px] font-inter font-bold tracking-widest text-accent-mid hover:text-green-400 transition-colors uppercase"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                WhatsApp
              </Link>
              <Link href="/contact" className="relative group -skew-x-12 shadow-[0_0_15px_rgba(212,175,55,0.2)] hover:shadow-[0_0_30px_rgba(255,215,0,0.6)] hover:-translate-y-0.5 hover:scale-105 transition-all duration-300">
                <div className="absolute inset-0 bg-gradient-to-r from-gold-dark to-gold-light group-hover:from-gold-light group-hover:to-[#fff3b0] transition-colors duration-300" />
                <div className="relative px-8 py-2.5 flex items-center justify-center skew-x-12">
                  <span className="font-inter font-bold text-[10px] text-black tracking-[0.2em] uppercase whitespace-nowrap">
                    GET STARTED
                  </span>
                </div>
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-accent-mid hover:text-gold-light transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          'fixed inset-0 z-40 lg:hidden transition-all duration-500',
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
      >
        <div className="absolute inset-0 bg-background/98 backdrop-blur-xl" onClick={() => setMobileOpen(false)} />
        <div
          className={cn(
            'absolute right-0 top-0 bottom-0 w-80 bg-background border-l border-gold-dark/20 p-8 flex flex-col transition-transform duration-500',
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          <div className="flex justify-end mb-8">
            <button onClick={() => setMobileOpen(false)} className="text-accent-mid hover:text-gold-light">
              <X size={24} />
            </button>
          </div>
          <div className="flex flex-col gap-6 flex-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'font-inter text-sm font-bold tracking-[0.2em] uppercase border-b border-gold-dark/10 pb-4 transition-colors',
                  pathname === link.href ? 'text-gold-light' : 'text-accent-mid hover:text-white'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="mt-8 space-y-4 border-t border-white/5 pt-8">
            <a href="tel:+923061610701" className="flex items-center gap-2 text-accent-mid hover:text-gold-light transition-colors font-inter text-xs font-bold uppercase tracking-widest opacity-60">
              <Phone size={14} /> +92 306 161 0701
            </a>
            <Link href="/contact" className="btn-gold w-full text-center text-[10px] py-4 font-bold tracking-widest uppercase">
              GET STARTED
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
