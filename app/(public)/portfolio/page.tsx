import type { Metadata } from 'next';
import { generateSEO } from '../../../lib/seo';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';

export const metadata: Metadata = generateSEO({
  title: 'Portfolio — Web, App & AI Projects by Logitrix Solutions',
  description: 'Browse Logitrix Solutions\' project portfolio — web applications, mobile apps, AI chatbots, SAAS platforms, and social media campaigns.',
  keywords: ['web design portfolio Pakistan', 'app development portfolio', 'agency projects Pakistan'],
  url: '/portfolio',
});

const projects = [
  { id: 1, title: 'TechFlow SAAS Platform', category: 'SAAS', description: 'Multi-tenant project management platform with AI-powered task automation.', tags: ['Next.js', 'PostgreSQL', 'AI', 'Stripe'], emoji: '🚀', gradient: 'from-blue-900/60 to-purple-900/60', results: '300% faster task completion', slug: 'techflow-saas' },
  { id: 2, title: 'MedAssist AI Chatbot', category: 'AI', description: 'Healthcare AI assistant powered by GPT-4 for patient query handling.', tags: ['OpenAI', 'LangChain', 'FastAPI', 'React'], emoji: '🤖', gradient: 'from-green-900/60 to-teal-900/60', results: '85% reduction in support tickets', slug: 'medassist-ai' },
  { id: 3, title: 'EcomVibe Store', category: 'Web', description: 'High-performance e-commerce platform with dynamic pricing and Stripe checkout.', tags: ['Next.js', 'Shopify API', 'Stripe', 'TypeScript'], emoji: '🛒', gradient: 'from-orange-900/60 to-red-900/60', results: '2.4x conversion rate increase', slug: 'ecomvibe' },
  { id: 4, title: 'FitTrack Mobile App', category: 'Mobile', description: 'Cross-platform fitness tracking app with AI coaching and nutrition plans.', tags: ['React Native', 'Node.js', 'ML', 'Firebase'], emoji: '💪', gradient: 'from-yellow-900/60 to-orange-900/60', results: '50K+ downloads in month 1', slug: 'fittrack-app' },
  { id: 5, title: 'BrandBoost Social Campaign', category: 'Social', description: 'Integrated social strategy driving organic growth across Instagram and LinkedIn.', tags: ['Strategy', 'Content', 'Ads', 'Analytics'], emoji: '📣', gradient: 'from-pink-900/60 to-rose-900/60', results: '400% follower growth in 90 days', slug: 'brandboost' },
  { id: 6, title: 'FinDash Analytics', category: 'SAAS', description: 'Real-time financial dashboard with predictive analytics and multi-currency support.', tags: ['React', 'Python', 'D3.js', 'PostgreSQL'], emoji: '📊', gradient: 'from-indigo-900/60 to-blue-900/60', results: '$2M revenue tracked monthly', slug: 'findash' },
  { id: 7, title: 'LegalAI Assistant', category: 'AI', description: 'AI-powered legal research assistant for Pakistan law firms using GPT-4 and RAG.', tags: ['OpenAI', 'RAG', 'Python', 'React'], emoji: '⚖️', gradient: 'from-slate-900/60 to-gray-900/60', results: '70% faster research time', slug: 'legalai' },
  { id: 8, title: 'PropTrack Real Estate', category: 'Web', description: 'Full-featured property listing and management platform for Pakistan real estate.', tags: ['Next.js', 'Google Maps', 'PostgreSQL', 'Stripe'], emoji: '🏠', gradient: 'from-emerald-900/60 to-green-900/60', results: '10K+ properties listed', slug: 'proptrack' },
  { id: 9, title: 'DeliverPak App', category: 'Mobile', description: 'Last-mile delivery app with real-time tracking, driver management, and analytics.', tags: ['React Native', 'WebSockets', 'Node.js', 'Redis'], emoji: '🛵', gradient: 'from-cyan-900/60 to-sky-900/60', results: '5,000+ daily deliveries', slug: 'deliverpak' },
];

const filters = ['All', 'Web', 'Mobile', 'AI', 'SAAS', 'Social'];

export default function PortfolioPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-28 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0d0d0c 0%, #1a1408 50%, #0d0d0c 100%)' }}>
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h1 className="font-inter font-black text-white mb-4 tracking-tight uppercase" style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)' }}>
            Our <span className="gold-text">Portfolio</span>
          </h1>
          <p className="font-inter text-accent-mid text-lg max-w-2xl mx-auto mb-10 opacity-70">
            Real projects. Real results. Explore our work across web, mobile, AI, and SAAS.
          </p>
          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-10">
            {[['50+', 'Projects'], ['30+', 'Clients'], ['9+', 'Industries'], ['100%', 'Satisfaction']].map(([val, label]) => (
              <div key={label} className="text-center">
                <div className="font-inter font-black text-3xl mb-1 tracking-tighter" style={{ color: '#ffd700' }}>{val}</div>
                <div className="font-inter text-[9px] tracking-[0.2em] text-accent-dark uppercase font-bold">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="section-padding" style={{ background: '#232322' }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/portfolio/${project.slug}`}
                className="glass rounded-2xl overflow-hidden group gold-glow-hover block"
                style={{ border: '1px solid rgba(212,175,55,0.1)' }}
              >
                <div className={`relative h-52 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}>
                  <span className="text-6xl group-hover:scale-125 transition-transform duration-500">{project.emoji}</span>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                    style={{ background: 'rgba(0,0,0,0.6)' }}>
                    <span className="font-inter font-bold text-white text-[10px] tracking-[0.2em] uppercase flex items-center gap-2">
                      View Case Study <ExternalLink size={14} />
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="tag-gold text-[10px] font-bold uppercase tracking-wider">{project.category}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-inter font-bold text-white text-base mb-2 tracking-tight uppercase tracking-wide">{project.title}</h3>
                  <p className="font-inter text-accent-mid text-sm leading-relaxed mb-4 line-clamp-2 opacity-70">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-[9px] font-inter font-bold uppercase tracking-wider text-accent-dark border border-accent-dark/20 px-2 py-1 rounded bg-white/5 opacity-60">{tag}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 pt-4 border-t border-white/5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0 shadow-[0_0_8px_#22c55e]" />
                    <span className="font-inter text-[10px] font-bold uppercase tracking-widest text-accent-mid opacity-60">{project.results}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: '#1a1a18' }}>
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-cinzel font-bold text-white text-3xl mb-4">
            Ready to Be Our <span className="gold-text">Next Success Story?</span>
          </h2>
          <Link href="/contact" className="btn-gold inline-flex items-center gap-2 text-base px-10 py-4 mt-4">
            Start Your Project
          </Link>
        </div>
      </section>
    </div>
  );
}
