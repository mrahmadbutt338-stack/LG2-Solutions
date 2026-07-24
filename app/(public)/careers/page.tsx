import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Careers at Logitrix Solutions — Join Our Team',
  description: 'Join Logitrix Solutions — Pakistan\'s premium digital agency. Explore open positions in web development, AI, design, and digital marketing.',
};

const perks = [
  { icon: '🏠', title: 'Remote First', desc: 'Work from anywhere in Pakistan — or the world.' },
  { icon: '⏰', title: 'Flexible Hours', desc: 'Work when you\'re at your best. Results matter, not hours.' },
  { icon: '📚', title: 'Learning Budget', desc: 'Annual budget for courses, books, and conferences.' },
  { icon: '🚀', title: 'Career Growth', desc: 'Clear growth path from junior to senior to lead.' },
  { icon: '💰', title: 'Competitive Pay', desc: 'Market-competitive salaries.' },
  { icon: '🎉', title: 'Team Culture', desc: 'Monthly team events, annual retreats, and lots of fun.' },
];

const openPositions = [
  { title: 'Senior React Developer', dept: 'Engineering', type: 'Full-Time', location: 'Remote, Pakistan' },
  { title: 'Flutter Developer', dept: 'Mobile', type: 'Full-Time', location: 'Remote, Pakistan' },
  { title: 'AI/ML Engineer', dept: 'AI', type: 'Full-Time', location: 'Remote' },
  { title: 'UI/UX Designer', dept: 'Design', type: 'Full-Time', location: 'Remote, Pakistan' },
  { title: 'Social Media Manager', dept: 'Marketing', type: 'Full-Time', location: 'Remote, Pakistan' },
  { title: 'Business Development Executive', dept: 'Sales', type: 'Full-Time', location: 'Remote, Pakistan' },
];

export default function CareersPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-28" style={{ background: 'linear-gradient(135deg, #0d0d0c, #1a1408, #0d0d0c)' }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h1 className="font-cinzel font-black text-white mb-4" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
            Join <span className="gold-text">Our Team</span>
          </h1>
          <p className="font-rajdhani text-accent-mid text-xl max-w-2xl mx-auto">
            Build the future of Pakistan&apos;s digital economy with a team of world-class engineers and creatives.
          </p>
        </div>
      </section>

      {/* Perks */}
      <section className="section-padding" style={{ background: '#232322' }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-cinzel font-bold text-white text-3xl mb-4">Why <span className="gold-text">Logitrix?</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map((perk, i) => (
              <div key={i} className="glass rounded-xl p-6 gold-glow-hover" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
                <div className="text-3xl mb-3">{perk.icon}</div>
                <h4 className="font-cinzel font-bold text-white mb-2">{perk.title}</h4>
                <p className="font-rajdhani text-accent-mid text-sm">{perk.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="section-padding" style={{ background: '#1a1a18' }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-cinzel font-bold text-white text-3xl mb-4">Open <span className="gold-text">Positions</span></h2>
            <p className="font-rajdhani text-accent-mid">We&apos;re growing fast. Join us.</p>
          </div>
          <div className="space-y-4">
            {openPositions.map((pos, i) => (
              <div key={i} className="glass rounded-xl p-6 gold-glow-hover" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h3 className="font-cinzel font-bold text-white text-lg mb-1">{pos.title}</h3>
                    <div className="flex flex-wrap gap-3 text-xs font-rajdhani text-accent-mid">
                      <span className="tag-gold">{pos.dept}</span>
                      <span>📍 {pos.location}</span>
                      <span>⏰ {pos.type}</span>
                    </div>
                  </div>
                  <a href={`mailto:logitrixsolutions@gmail.com?subject=Application: ${pos.title}`}
                    className="btn-gold text-sm py-2.5 px-6 whitespace-nowrap">
                    Apply Now
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 glass rounded-xl p-8" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
            <p className="font-cinzel text-white text-lg mb-2">Don&apos;t see your role?</p>
            <p className="font-rajdhani text-accent-mid mb-4">Send us your portfolio and we&apos;ll reach out when there&apos;s a fit.</p>
            <a href="mailto:logitrixsolutions@gmail.com?subject=Open Application" className="btn-outline-gold text-sm">
              Send Open Application
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
