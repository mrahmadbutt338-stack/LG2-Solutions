"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, ExternalLink, ArrowUp } from 'lucide-react';
import { FaWhatsapp, FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok } from 'react-icons/fa';

const footerLinks = {
  company: [
    { href: '/about-us', label: 'About Us' },
    { href: '/portfolio', label: 'Our Work' },
    { href: '/blog', label: 'Blog' },
    { href: '/careers', label: 'Careers' },
    { href: '/case-studies', label: 'Case Studies' },
  ],
  services: [
    { href: '/services/web-development', label: 'Web Development' },
    { href: '/services/app-development', label: 'App Development' },
    { href: '/services/ai-automation', label: 'AI Automation' },
    { href: '/services/social-media', label: 'Social Media' },
    { href: '/services/saas-development', label: 'SAAS Development' },
    { href: '/services/digital-strategy', label: 'Digital Strategy' },
  ],
  legal: [
    { href: '/privacy-policy', label: 'Privacy Policy' },
    { href: '/terms-of-service', label: 'Terms of Service' },
    { href: '/faq', label: 'FAQ' },
    { href: '/contact', label: 'Contact Us' },
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-gold-dark/20 bg-black/50">
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'linear-gradient(rgba(212,175,55,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      <div className="relative z-10">
        {/* Main Footer */}
        <div className="container mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
            {/* Brand */}
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full flex items-center justify-center border border-gold-dark/30 overflow-hidden"
                  style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.2), transparent)' }}>
                  <img
                    src="/logo.png"
                    alt="Logitrix Logo"
                    className="w-8 h-8 object-contain"
                  />
                </div>
                <div>
                  <div className="font-inter font-black text-white tracking-tight">LOGITRIX</div>
                  <div className="font-inter text-[9px] tracking-[0.3em] text-accent-mid uppercase font-bold">Solutions</div>
                </div>
              </Link>
              <p className="text-accent-mid font-inter leading-relaxed mb-6 text-sm opacity-70">
                Pakistan&apos;s premier digital agency specializing in web development, AI automation, and SAAS solutions. We transform ideas into powerful digital experiences.
              </p>
              <p className="font-inter text-xs text-gold-dark italic mb-6 font-medium">
                &ldquo;We Build. We Automate. We Scale.&rdquo;
              </p>

              {/* Contact */}
              <div className="space-y-3">
                <a href="tel:+923714744978"
                  className="flex items-center gap-2 text-accent-mid hover:text-gold-light transition-colors text-sm font-inter">
                  <Phone size={14} style={{ color: '#d4af37' }} />
                  +92 371 474 4978
                </a>
                <a href="mailto:info@logitrixsolutions.com"
                  className="flex items-center gap-2 text-accent-mid hover:text-gold-light transition-colors text-sm font-inter">
                  <Mail size={14} style={{ color: '#d4af37' }} />
                  info@logitrixsolutions.com
                </a>
                <div className="flex items-center gap-2 text-accent-mid text-sm font-inter opacity-70">
                  <MapPin size={14} style={{ color: '#d4af37' }} />
                  Pakistan
                </div>
              </div>

              {/* Social */}
              <div className="flex items-center gap-4 mt-6">
                {[
                  { href: 'https://wa.me/923714744978', label: 'WhatsApp', icon: <FaWhatsapp size={16} /> },
                  { href: 'https://www.facebook.com/share/1bEBCbgwqq/', label: 'Facebook', icon: <FaFacebookF size={16} /> },
                  { href: 'https://www.instagram.com/p/DX6Q2FwE9Lw/?igsh=N3Z5M3E5ZTZ4MzVi', label: 'Instagram', icon: <FaInstagram size={16} /> },
                  { href: 'https://www.linkedin.com/posts/logitrix-solutions_aiautomation-softwaredevelopment-cybersecurity-activity-7456935643869474816-FzdG?utm_source=social_share_send&utm_medium=android_app&rcm=ACoAAE0M0hUB1tNb38IHLY3KnVoZ0IZS8IauujU&utm_campaign=copy_link', label: 'LinkedIn', icon: <FaLinkedinIn size={16} /> },
                  { href: 'https://www.tiktok.com/@logitrixsolutions?is_from_webapp=1&sender_device=pc', label: 'TikTok', icon: <FaTiktok size={16} /> },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.label}
                    className="w-9 h-9 rounded-full flex items-center justify-center border border-gold-dark/20 hover:border-gold-light/50 transition-all hover:scale-110 text-sm"
                    style={{ background: 'rgba(212,175,55,0.05)' }}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="font-inter text-white text-xs tracking-[0.2em] font-bold mb-6 uppercase opacity-50">COMPANY</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}
                      className="text-accent-mid hover:text-gold-light transition-colors font-inter text-sm flex items-center gap-1 group opacity-80 hover:opacity-100">
                      <span className="w-0 group-hover:w-3 overflow-hidden transition-all duration-300 text-gold-dark">›</span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Links */}
            <div>
              <h4 className="font-inter text-white text-xs tracking-[0.2em] font-bold mb-6 uppercase opacity-50">SERVICES</h4>
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}
                      className="text-accent-mid hover:text-gold-light transition-colors font-inter text-sm flex items-center gap-1 group opacity-80 hover:opacity-100">
                      <span className="w-0 group-hover:w-3 overflow-hidden transition-all duration-300 text-gold-dark">›</span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-inter text-white text-xs tracking-[0.2em] font-bold mb-6 uppercase opacity-50">LEGAL</h4>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}
                      className="text-accent-mid hover:text-gold-light transition-colors font-inter text-sm flex items-center gap-1 group opacity-80 hover:opacity-100">
                      <span className="w-0 group-hover:w-3 overflow-hidden transition-all duration-300 text-gold-dark">›</span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Newsletter mini */}
              <div className="mt-8">
                <h5 className="font-inter text-white text-xs tracking-[0.2em] font-bold mb-3 uppercase opacity-50">NEWSLETTER</h5>
                <Link href="/contact" className="btn-outline-gold text-xs py-2 px-4 w-full text-center block mb-8">
                  Subscribe
                </Link>
                
                <button 
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="flex items-center gap-3 text-gold-dark hover:text-gold-light transition-all cursor-pointer group hover:-translate-y-1 w-full"
                >
                  <div className="w-10 h-10 rounded-full border border-gold-dark/30 flex items-center justify-center group-hover:bg-gold-dark/10 transition-colors shadow-[0_0_10px_rgba(212,175,55,0.1)]">
                    <ArrowUp size={16} />
                  </div>
                  <span className="font-inter text-[10px] tracking-[0.2em] uppercase font-bold">Back to Top</span>
                </button>
              </div>
            </div>
          </div>
        </div>



        {/* Bottom bar */}
        <div className="border-t border-gold-dark/10">
          <div className="container mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-accent-dark font-rajdhani text-xs text-center md:text-left">
              © {new Date().getFullYear()} Logitrix Solutions. All rights reserved. | Proudly made in Pakistan 🇵🇰
            </p>
            <div className="flex items-center gap-6">
              <Link href="/privacy-policy" className="text-accent-dark hover:text-gold-light text-xs font-rajdhani transition-colors">Privacy</Link>
              <Link href="/terms-of-service" className="text-accent-dark hover:text-gold-light text-xs font-rajdhani transition-colors">Terms</Link>
              <a href="https://logitrixsolutions.com" className="flex items-center gap-1 text-accent-dark hover:text-gold-light text-xs font-rajdhani transition-colors">
                <ExternalLink size={10} /> logitrixsolutions.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
