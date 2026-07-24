import type { Metadata } from 'next';
import { generateSEO } from '../../../lib/seo';
import Link from 'next/link';
import { ArrowRight, BarChart3, Clock, Target } from 'lucide-react';
import SectionHeader from '../../../components/ui/SectionHeader';

export const metadata: Metadata = generateSEO({
  title: 'Case Studies — In-Depth Success Stories',
  description: 'Explore our detailed case studies to see how Logitrix Solutions solves complex business challenges through technology and innovation.',
  url: '/case-studies',
});

const caseStudies = [
  {
    title: 'Modernizing Project Management for Remote Teams',
    client: 'TechFlow',
    category: 'SAAS Development',
    stats: [
      { label: 'Efficiency', val: '+300%' },
      { label: 'Manual Work', val: '-80%' },
    ],
    imageEmoji: '🚀',
    slug: 'techflow-saas',
  },
  {
    title: 'AI-Powered Patient Care & Appointment Triage',
    client: 'MedAssist',
    category: 'AI Automation',
    stats: [
      { label: 'Support Load', val: '-85%' },
      { label: 'Bookings', val: '+40%' },
    ],
    imageEmoji: '🤖',
    slug: 'medassist-ai',
  },
  {
    title: 'Scaling High-Performance Headless E-Commerce',
    client: 'EcomVibe',
    category: 'Web Development',
    stats: [
      { label: 'Conversion', val: '+140%' },
      { label: 'Page Load', val: '0.4s' },
    ],
    imageEmoji: '🛒',
    slug: 'ecomvibe',
  },
];

export default function CaseStudiesPage() {
  return (
    <div className="pt-20">
      <section className="relative py-28 overflow-hidden" 
        style={{ background: 'linear-gradient(135deg, #0d0d0c 0%, #1a1408 50%, #0d0d0c 100%)' }}>
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full"
            style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.3)' }}>
            <span className="font-rajdhani text-xs tracking-[0.4em] text-gold-dark uppercase">Success Stories</span>
          </div>
          <h1 className="font-cinzel font-black text-white mb-4" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
            Case <span className="gold-text">Studies</span>
          </h1>
          <p className="font-rajdhani text-accent-mid text-xl max-w-2xl mx-auto">
            Deep dives into how we solve real business problems with engineering excellence.
          </p>
        </div>
      </section>

      <section className="section-padding" style={{ background: '#232322' }}>
        <div className="container mx-auto px-6">
          <div className="space-y-12">
            {caseStudies.map((cs, i) => (
              <Link 
                key={i} 
                href={`/portfolio/${cs.slug}`}
                className="glass rounded-3xl p-8 md:p-12 block group gold-glow-hover"
                style={{ border: '1px solid rgba(212,175,55,0.1)' }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className="h-64 md:h-80 rounded-2xl flex items-center justify-center text-8xl"
                    style={{ background: 'linear-gradient(135deg, #1a1408, #0d0d0c)', border: '1px solid rgba(212,175,55,0.1)' }}>
                    {cs.imageEmoji}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="tag-gold text-xs">{cs.category}</span>
                      <span className="font-rajdhani text-xs text-accent-dark uppercase tracking-widest">{cs.client}</span>
                    </div>
                    <h2 className="font-cinzel font-bold text-white text-3xl mb-6 leading-tight group-hover:text-gold-light transition-colors">
                      {cs.title}
                    </h2>
                    
                    <div className="grid grid-cols-2 gap-6 mb-8">
                      {cs.stats.map((s, j) => (
                        <div key={j}>
                          <p className="font-cinzel font-black text-4xl gold-text mb-1">{s.val}</p>
                          <p className="font-rajdhani text-accent-dark text-xs uppercase tracking-widest">{s.label}</p>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 text-white font-rajdhani group-hover:gap-4 transition-all">
                      Read Full Case Study <ArrowRight size={18} className="text-gold-light" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24" style={{ background: '#1a1a18' }}>
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-cinzel font-bold text-white text-3xl mb-4">
            Want to see <span className="gold-text">Your Story</span> here?
          </h2>
          <p className="font-rajdhani text-accent-mid text-lg mb-10 max-w-xl mx-auto">
            Let&apos;s collaborate and build something that delivers measurable results for your business.
          </p>
          <Link href="/contact" className="btn-gold inline-flex items-center gap-2 px-10 py-4">
            Start Your Journey
          </Link>
        </div>
      </section>
    </div>
  );
}
