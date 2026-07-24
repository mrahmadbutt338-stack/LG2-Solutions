import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ background: '#0d0d0c' }}>
      {/* Grid background */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      {/* Glow */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(212,175,55,0.08) 0%, transparent 60%)' }} />

      <div className="relative z-10 text-center px-6">
        {/* 404 Glitch */}
        <div className="relative inline-block mb-6">
          <h1 className="font-cinzel font-black" style={{ fontSize: 'clamp(6rem, 20vw, 16rem)', color: 'transparent', WebkitTextStroke: '2px rgba(212,175,55,0.3)', lineHeight: 1 }}>
            404
          </h1>
          <h1 className="font-cinzel font-black absolute inset-0 gold-text" style={{ fontSize: 'clamp(6rem, 20vw, 16rem)', lineHeight: 1, opacity: 0.8 }}>
            404
          </h1>
        </div>

        <h2 className="font-cinzel font-bold text-white text-3xl mb-4">Page Not Found</h2>
        <p className="font-rajdhani text-accent-mid text-lg mb-10 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link href="/" className="btn-gold px-8 py-4">Go Home</Link>
          <Link href="/contact" className="btn-outline-gold px-8 py-4">Contact Us</Link>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {[
            { href: '/services', label: 'Our Services' },
            { href: '/portfolio', label: 'Portfolio' },
            { href: '/blog', label: 'Blog' },
            { href: '/about-us', label: 'About Us' },
          ].map((link) => (
            <Link key={link.href} href={link.href}
              className="font-rajdhani text-sm text-accent-mid hover:text-gold-light transition-colors underline underline-offset-4">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
