'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ExternalLink, Github, X } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';

const projects = [
  {
    id: 1,
    title: 'TechFlow SAAS Platform',
    category: 'SAAS',
    description: 'Multi-tenant project management platform with AI-powered task automation and real-time collaboration.',
    tags: ['Next.js', 'PostgreSQL', 'AI', 'Stripe'],
    gradient: 'from-blue-900/50 to-purple-900/50',
    emoji: '🚀',
    results: '300% faster task completion',
    slug: 'techflow-saas',
  },
  {
    id: 2,
    title: 'MedAssist AI Chatbot',
    category: 'AI',
    description: 'Healthcare AI assistant powered by GPT-4 that handles patient queries, appointment booking, and medical triage.',
    tags: ['OpenAI', 'LangChain', 'FastAPI', 'React'],
    gradient: 'from-green-900/50 to-teal-900/50',
    emoji: '🤖',
    results: '85% reduction in support tickets',
    slug: 'medassist-ai',
  },
  {
    id: 3,
    title: 'EcomVibe Store',
    category: 'Web',
    description: 'High-performance e-commerce platform with dynamic pricing, inventory management, and Stripe checkout.',
    tags: ['Next.js', 'Shopify API', 'Stripe', 'TypeScript'],
    gradient: 'from-orange-900/50 to-red-900/50',
    emoji: '🛒',
    results: '2.4x conversion rate increase',
    slug: 'ecomvibe',
  },
  {
    id: 4,
    title: 'FitTrack Mobile App',
    category: 'Mobile',
    description: 'Cross-platform fitness tracking app with workout plans, nutrition tracking, and AI coaching.',
    tags: ['React Native', 'Node.js', 'ML', 'Firebase'],
    gradient: 'from-yellow-900/50 to-orange-900/50',
    emoji: '💪',
    results: '50K+ downloads in month 1',
    slug: 'fittrack-app',
  },
  {
    id: 5,
    title: 'BrandBoost Social Campaign',
    category: 'Social',
    description: 'Integrated social media strategy driving organic growth across Instagram, LinkedIn, and TikTok.',
    tags: ['Strategy', 'Content', 'Ads', 'Analytics'],
    gradient: 'from-pink-900/50 to-rose-900/50',
    emoji: '📣',
    results: '400% follower growth in 90 days',
    slug: 'brandboost',
  },
  {
    id: 6,
    title: 'FinDash Analytics',
    category: 'SAAS',
    description: 'Real-time financial dashboard with predictive analytics, custom reports, and multi-currency support.',
    tags: ['React', 'Python', 'D3.js', 'PostgreSQL'],
    gradient: 'from-indigo-900/50 to-blue-900/50',
    emoji: '📊',
    results: '$2M revenue tracked monthly',
    slug: 'findash',
  },
];

const filters = ['All', 'Web', 'Mobile', 'AI', 'SAAS', 'Social'];

export default function Portfolio() {
  const [active, setActive] = useState('All');
  const [modal, setModal] = useState<typeof projects[0] | null>(null);

  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <section className="section-padding relative" style={{ background: '#232322' }}>
      <div className="container mx-auto px-6">
        <SectionHeader
          badge="Our Work"
          title="Featured"
          titleAccent="Portfolio"
          subtitle="Explore our handpicked projects that showcase our expertise across web, mobile, AI, and SAAS development."
        />

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-5 py-2 rounded-full text-[10px] font-inter tracking-[0.2em] uppercase transition-all duration-300 ${
                active === f
                  ? 'text-black font-bold'
                  : 'text-accent-mid hover:text-gold-light border border-gold-dark/20 hover:border-gold-dark/50'
              }`}
              style={active === f ? {
                background: 'linear-gradient(135deg, #b8860b, #ffd700)',
                boxShadow: '0 0 20px rgba(212,175,55,0.4)',
              } : {}}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <div
              key={project.id}
              className="glass rounded-2xl overflow-hidden group gold-glow-hover relative cursor-pointer"
              style={{ border: '1px solid rgba(212,175,55,0.1)' }}
              onClick={() => setModal(project)}
            >
              {/* Image/Preview area */}
              <div className={`relative h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}>
                <span className="text-6xl group-hover:scale-125 transition-transform duration-500">
                  {project.emoji}
                </span>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                  style={{ background: 'rgba(0,0,0,0.6)' }}>
                  <span className="font-inter font-bold text-white text-[10px] tracking-widest uppercase">View Project</span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="tag-gold text-[10px]">{project.category}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-inter font-bold text-white text-base mb-2 tracking-tight">{project.title}</h3>
                <p className="font-inter text-accent-mid text-sm leading-relaxed mb-4 line-clamp-2 opacity-70">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-[9px] font-inter font-bold uppercase tracking-wider text-accent-dark border border-accent-dark/20 px-2 py-1 rounded bg-white/5">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="font-inter text-[10px] text-gold-light font-bold uppercase tracking-widest">{project.results}</span>
                  <span className="text-gold-dark text-xs group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/portfolio" className="btn-outline-gold inline-flex items-center gap-2 text-[11px] font-bold tracking-widest uppercase px-10 py-4 border-white/10 text-white">
            View All Projects <ExternalLink size={14} />
          </Link>
        </div>
      </div>

      {/* Modal */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)' }}
          onClick={() => setModal(null)}
        >
          <div
            className="glass rounded-3xl p-8 max-w-lg w-full relative"
            style={{ border: '1px solid rgba(212,175,55,0.3)', boxShadow: '0 0 60px rgba(212,175,55,0.2)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setModal(null)}
              className="absolute top-5 right-5 text-accent-mid hover:text-white transition-colors">
              <X size={20} />
            </button>
            <div className="text-5xl mb-4">{modal.emoji}</div>
            <span className="tag-gold text-xs mb-3 inline-block">{modal.category}</span>
            <h3 className="font-inter font-bold text-white text-xl mb-3 tracking-tight">{modal.title}</h3>
            <p className="font-inter text-accent-mid leading-relaxed mb-4 text-sm opacity-70">{modal.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {modal.tags.map((t) => (
                <span key={t} className="text-[9px] font-inter font-bold uppercase tracking-wider text-accent-dark border border-accent-dark/20 px-2 py-1 rounded bg-white/5">{t}</span>
              ))}
            </div>
            <div className="glass rounded-xl p-4 mb-6" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
              <p className="font-inter text-[10px] text-accent-dark uppercase tracking-widest mb-1 font-bold opacity-60">Result</p>
              <p className="font-inter text-gold-light font-bold text-sm uppercase tracking-widest">{modal.results}</p>
            </div>
            <div className="flex gap-3">
              <Link href={`/portfolio/${modal.slug}`}
                className="btn-gold flex-1 text-center text-[10px] font-bold tracking-widest uppercase py-4">View Case Study</Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
