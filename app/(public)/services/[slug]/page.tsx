import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { generateSEO } from '../../../../lib/seo';
import Link from 'next/link';
import { Check, ArrowRight, ArrowLeft } from 'lucide-react';
import SectionHeader from '../../../../components/ui/SectionHeader';

const services = [
  {
    icon: '🌐',
    title: 'Web Development',
    slug: 'web-development',
    description: 'We build stunning, high-performance websites and web applications that convert visitors into customers. From landing pages to complex enterprise platforms.',
    fullDescription: 'Our web development service goes beyond just writing code. We focus on building digital experiences that drive business growth. Whether you need a high-converting landing page, a robust e-commerce store, or a complex enterprise web application, our team of expert developers uses the latest technologies like Next.js, React, and TypeScript to deliver pixel-perfect, lightning-fast solutions.',
    features: [
      'Custom Website Design & Development',
      'E-Commerce Stores (Shopify, WooCommerce, Custom)',
      'Web Applications & SaaS Portals',
      'CMS Development (WordPress, Headless)',
      'API Design & Integration',
      'Performance Optimization & SEO',
      'Responsive & Mobile-First Design',
      '3-Month Post-Launch Support',
    ],
    process: [
      { title: 'Discovery', desc: 'Understanding your business goals and user needs.' },
      { title: 'Architecture', desc: 'Planning the technical stack and site structure.' },
      { title: 'Design', desc: 'Crafting premium UI/UX that aligns with your brand.' },
      { title: 'Development', desc: 'Building with clean, scalable, and secure code.' },
      { title: 'Optimization', desc: 'Ensuring top-tier performance and SEO.' },
    ],
    tech: ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
    timeline: '2-8 weeks',
    color: '#4a9eff',
  },
  {
    icon: '📱',
    title: 'App Development',
    slug: 'app-development',
    description: 'Cross-platform mobile applications that deliver exceptional user experiences on both iOS and Android. Built with React Native and Flutter for maximum performance.',
    fullDescription: 'In today\'s mobile-first world, having a powerful app is critical. We specialize in building cross-platform mobile applications that feel native and perform exceptionally. Our development process ensures that your app is not only visually stunning but also secure, scalable, and user-friendly. We handle everything from initial wireframing to App Store and Play Store submission.',
    features: [
      'iOS App Development',
      'Android App Development',
      'Cross-Platform (React Native / Flutter)',
      'UI/UX Design & Prototyping',
      'App Store & Play Store Submission',
      'Push Notifications & Analytics',
      'Offline-First Architecture',
      'Ongoing Maintenance & Updates',
    ],
    process: [
      { title: 'Prototyping', desc: 'Creating interactive wireframes and mockups.' },
      { title: 'Frontend Dev', desc: 'Building the cross-platform UI components.' },
      { title: 'Backend Dev', desc: 'Setting up secure APIs and databases.' },
      { title: 'QA Testing', desc: 'Rigorous testing on real iOS and Android devices.' },
      { title: 'Submission', desc: 'Handling the complex store approval process.' },
    ],
    tech: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'Expo'],
    timeline: '6-14 weeks',
    color: '#7c5cbf',
  },
  {
    icon: '🤖',
    title: 'AI Automation',
    slug: 'ai-automation',
    description: 'Leverage the power of artificial intelligence to automate your business workflows, build intelligent chatbots, and integrate cutting-edge AI capabilities.',
    fullDescription: 'AI is transforming how businesses operate. We help you stay ahead of the curve by integrating intelligent automation into your existing workflows. From custom AI chatbots that handle 80% of customer support to intelligent data pipelines that provide actionable insights, our AI solutions are designed to save you time and increase efficiency.',
    features: [
      'Custom AI Chatbot Development',
      'LLM Integration (GPT-4, Claude, Gemini)',
      'RAG (Retrieval-Augmented Generation)',
      'Workflow & Process Automation',
      'AI Agent Development (LangChain)',
      'Data Pipeline & ETL Automation',
      'Natural Language Processing',
      'AI Model Fine-Tuning',
    ],
    process: [
      { title: 'Needs Analysis', desc: 'Identifying automation opportunities in your business.' },
      { title: 'Model Selection', desc: 'Choosing the right LLM and AI architecture.' },
      { title: 'Integration', desc: 'Connecting AI with your existing data and tools.' },
      { title: 'Fine-Tuning', desc: 'Optimizing the AI for your specific domain.' },
      { title: 'Monitoring', desc: 'Continuous performance tracking and updates.' },
    ],
    tech: ['OpenAI', 'LangChain', 'Python', 'FastAPI', 'Pinecone', 'Hugging Face'],
    timeline: '3-10 weeks',
    color: '#00c896',
  },
  {
    icon: '📣',
    title: 'Social Media Management',
    slug: 'social-media',
    description: 'Strategic social media management that builds your brand, grows your following, and drives real engagement that converts into business.',
    fullDescription: 'Social media is the heartbeat of modern brand identity. Our management service goes beyond just posting; we create a strategic presence that resonates with your audience. We combine professional content creation, data-driven strategy, and active community engagement to turn your social channels into powerful growth engines.',
    features: [
      'Social Media Strategy & Planning',
      'Professional Content Creation',
      'Graphic Design & Video Editing',
      'Community Management & Engagement',
      'Paid Advertising (Meta, Google Ads)',
      'Influencer Marketing',
      'Monthly Analytics Reports',
      'Brand Voice Development',
    ],
    process: [
      { title: 'Audit', desc: 'Analyzing your current social presence and competitors.' },
      { title: 'Strategy', desc: 'Defining content pillars and brand voice.' },
      { title: 'Creation', desc: 'Producing high-quality visuals and copy.' },
      { title: 'Engagement', desc: 'Building relationships with your community.' },
      { title: 'Reporting', desc: 'Analyzing results and optimizing strategy.' },
    ],
    tech: ['Instagram', 'Facebook', 'LinkedIn', 'X/Twitter', 'TikTok', 'YouTube'],
    timeline: 'Ongoing / Monthly',
    color: '#ff6b6b',
  },
  {
    icon: '☁️',
    title: 'SAAS Development',
    slug: 'saas-development',
    description: 'End-to-end SAAS platform development — from architecture to deployment. Multi-tenant, scalable, and built with enterprise-grade security.',
    fullDescription: 'Building a successful SAAS requires more than just a great idea; it needs a rock-solid technical foundation. We specialize in building scalable, multi-tenant SAAS platforms that are designed to handle thousands of users. We handle the complex aspects like subscription billing, user role management, and cloud infrastructure, so you can focus on your product vision.',
    features: [
      'Multi-Tenant Architecture',
      'Subscription & Billing (Stripe)',
      'Custom Admin Dashboard',
      'User Authentication & Roles',
      'API-First Design',
      'Cloud Deployment (AWS/Vercel)',
      'Scalable Infrastructure',
      'Analytics & Reporting',
    ],
    process: [
      { title: 'Architecture', desc: 'Designing multi-tenant and scalable systems.' },
      { title: 'Core Dev', desc: 'Building the essential SAAS features and engine.' },
      { title: 'Billing', desc: 'Integrating Stripe and subscription logic.' },
      { title: 'Admin Panel', desc: 'Creating robust management dashboards.' },
      { title: 'Scaling', desc: 'Setting up auto-scaling cloud infrastructure.' },
    ],
    tech: ['Next.js', 'PostgreSQL', 'Redis', 'AWS', 'Stripe', 'Prisma'],
    timeline: '12-24 weeks',
    color: '#fdbe33',
  },
  {
    icon: '📈',
    title: 'Digital Strategy & SEO',
    slug: 'digital-strategy',
    description: 'Data-driven digital strategies and technical SEO that put your business at the top of Google and drive qualified organic traffic.',
    fullDescription: 'Visibility is the key to online success. Our digital strategy and SEO services are designed to put your business in front of the right people at the right time. We combine deep technical SEO audits with high-impact content strategies to ensure your website not only ranks high on Google but also converts that traffic into loyal customers.',
    features: [
      'Comprehensive SEO Audit',
      'Keyword Research & Strategy',
      'On-Page & Technical SEO',
      'Content Strategy & Creation',
      'Link Building',
      'Google Ads Management',
      'Conversion Rate Optimization',
      'Monthly Performance Reports',
    ],
    process: [
      { title: 'Audit', desc: 'Technical analysis of your site\'s SEO health.' },
      { title: 'Research', desc: 'Finding high-converting keywords for your niche.' },
      { title: 'Implementation', desc: 'Optimizing code and content for search engines.' },
      { title: 'Content', desc: 'Creating high-authority articles and pages.' },
      { title: 'Monitoring', desc: 'Tracking rankings and organic traffic growth.' },
    ],
    tech: ['SEMrush', 'Ahrefs', 'Google Analytics 4', 'Search Console', 'Screaming Frog'],
    timeline: 'Ongoing / 3 months min',
    color: '#ff9f43',
  },
];

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return {};

  return generateSEO({
    title: `${service.title} — Logitrix Solutions`,
    description: service.description,
    url: `/services/${service.slug}`,
  });
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = services.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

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
        <div className="container mx-auto px-6 relative z-10">
          <Link href="/services" className="inline-flex items-center gap-2 text-accent-mid hover:text-gold-light transition-colors mb-8 font-inter text-[10px] font-bold uppercase tracking-widest opacity-60">
            <ArrowLeft size={14} /> Back to All Services
          </Link>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="text-5xl mb-6">{service.icon}</div>
              <h1 className="font-inter font-black text-white mb-6 tracking-tight uppercase" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
                {service.title.split(' ')[0]} <span className="gold-text">{service.title.split(' ').slice(1).join(' ')}</span>
              </h1>
              <p className="font-inter text-accent-mid text-lg leading-relaxed opacity-70">
                {service.description}
              </p>
            </div>
            <div className="glass rounded-2xl p-8 lg:w-80" style={{ border: '1px solid rgba(212,175,55,0.2)' }}>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-[11px] font-inter uppercase tracking-wider font-bold">
                  <span className="text-accent-dark">Timeline</span>
                  <span className="text-white">{service.timeline}</span>
                </div>
                <div className="flex justify-between text-[11px] font-inter uppercase tracking-wider font-bold">
                  <span className="text-accent-dark">Revisions</span>
                  <span className="text-white">Unlimited</span>
                </div>
                <div className="flex justify-between text-[11px] font-inter uppercase tracking-wider font-bold">
                  <span className="text-accent-dark">Support</span>
                  <span className="text-white">3 Months</span>
                </div>
              </div>
              <Link href={`/contact?service=${encodeURIComponent(service.title)}`} className="btn-gold w-full text-center block text-[10px] py-4 font-bold tracking-widest uppercase">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="section-padding" style={{ background: '#232322' }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-inter font-black text-white text-3xl mb-6 tracking-tight uppercase">Service <span className="gold-text">Overview</span></h2>
              <p className="font-inter text-accent-mid text-lg leading-relaxed mb-8 opacity-70">
                {service.fullDescription}
              </p>
              <div className="grid grid-cols-2 gap-4">
                {service.tech.map((t) => (
                  <div key={t} className="flex items-center gap-2 text-accent-mid font-inter text-sm font-bold uppercase tracking-wider opacity-60">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: service.color }} />
                    {t}
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              {service.features.map((f, i) => (
                <div key={i} className="glass rounded-xl p-5 flex items-start gap-4 gold-glow-hover transition-all duration-300" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
                  <Check size={18} className="mt-0.5 flex-shrink-0" style={{ color: service.color }} />
                  <span className="font-inter text-white leading-tight font-medium opacity-90">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding" style={{ background: '#1a1a18' }}>
        <div className="container mx-auto px-6">
          <SectionHeader 
            badge="The Workflow"
            title="Our"
            titleAccent="Process"
            subtitle="How we take your project from initial concept to successful launch."
          />
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {service.process.map((p, i) => (
              <div key={i} className="glass rounded-xl p-6 relative group" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
                <span className="font-inter font-black text-5xl absolute -top-4 -right-2 opacity-5 group-hover:opacity-10 transition-opacity uppercase tracking-tighter" style={{ color: service.color }}>0{i+1}</span>
                <h4 className="font-inter font-bold text-white mb-3 text-[10px] tracking-[0.2em] uppercase opacity-80">{p.title}</h4>
                <p className="font-inter text-accent-mid text-[11px] leading-relaxed opacity-60">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden" style={{ background: '#232322' }}>
        <div className="absolute inset-0 opacity-5" style={{ background: `radial-gradient(circle at center, ${service.color}, transparent 70%)` }} />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="font-inter font-black text-white text-4xl mb-6 tracking-tight uppercase">
            Ready to Start Your <span className="gold-text">{service.title}</span>?
          </h2>
          <p className="font-inter text-accent-mid text-xl mb-10 max-w-2xl mx-auto opacity-70 leading-relaxed">
            Book a free consultation today and let&apos;s discuss how we can help your business grow.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="btn-gold inline-flex items-center gap-2 px-12 py-5 text-[11px] font-bold tracking-widest uppercase">
              Start Your Project <ArrowRight size={18} />
            </Link>
            <a href="https://wa.me/923714744978" target="_blank" rel="noopener noreferrer" className="btn-outline-gold px-12 py-5 text-[11px] font-bold tracking-widest uppercase border-white/10 text-white">
              <span>💬</span> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
