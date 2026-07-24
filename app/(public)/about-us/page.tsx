import type { Metadata } from 'next';
import { generateSEO } from '../../../lib/seo';
import Link from 'next/link';
import { ArrowRight, Linkedin, Mail } from 'lucide-react';

export const metadata: Metadata = generateSEO({
  title: 'About Logitrix Solutions — Pakistan\'s Premium Digital Agency',
  description: 'Learn about Logitrix Solutions — our story, mission, values, and the expert team behind Pakistan\'s most trusted digital agency.',
  keywords: ['about digital agency Pakistan', 'web agency team Lahore', 'best agency Pakistan'],
  url: '/about-us',
});

const values = [
  { icon: '💡', title: 'Innovation', desc: 'We embrace cutting-edge technologies and creative solutions to stay ahead of industry trends.' },
  { icon: '🏆', title: 'Excellence', desc: 'Every project is executed with meticulous attention to detail and relentless pursuit of quality.' },
  { icon: '🤝', title: 'Integrity', desc: 'Transparent communication and ethical business practices in everything we do.' },
  { icon: '🎯', title: 'Results-Driven', desc: 'We measure success by the real business outcomes we deliver for our clients.' },
  { icon: '👥', title: 'Collaboration', desc: 'Your team becomes our team. We work as true partners invested in your success.' },
  { icon: '⚡', title: 'Client-First', desc: 'Your vision, goals, and satisfaction are always at the center of every decision we make.' },
];

const timeline = [
  { year: '2021', title: 'Founded', desc: 'Logitrix Solutions was founded by Madha Arif with a vision to bring world-class digital solutions to Pakistan.' },
  { year: '2022', title: 'First 10 Clients', desc: 'Delivered 15+ projects, earning trust across web development and digital strategy.' },
  { year: '2023', title: 'AI Integration', desc: 'Launched AI automation services, helping clients automate workflows with cutting-edge LLMs.' },
  { year: '2024', title: 'SAAS Specialization', desc: 'Became Pakistan\'s leading SAAS development agency with 5 flagship platforms.' },
  { year: '2025', title: 'Scale & Growth', desc: '50+ projects, 30+ clients, expanded services, and a growing team of expert engineers.' },
];

const techCategories = [
  { name: 'Frontend', techs: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Three.js'] },
  { name: 'Backend', techs: ['Node.js', 'Python', 'FastAPI', 'GraphQL', 'REST APIs', 'WebSockets'] },
  { name: 'Mobile', techs: ['React Native', 'Flutter', 'Expo', 'Swift', 'Kotlin'] },
  { name: 'AI & ML', techs: ['OpenAI GPT-4', 'LangChain', 'Pinecone', 'Hugging Face', 'TensorFlow'] },
  { name: 'Database', techs: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma', 'Supabase'] },
  { name: 'Cloud', techs: ['AWS', 'Vercel', 'Docker', 'Nginx', 'CI/CD'] },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Page Hero */}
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
            <span className="font-inter text-[10px] tracking-[0.4em] text-gold-dark uppercase font-bold">Who We Are</span>
          </div>
          <h1 className="font-inter font-black text-white mb-4 tracking-tight"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)' }}>
            About <span className="gold-text">Logitrix</span>
          </h1>
          <p className="font-inter text-accent-mid text-lg max-w-2xl mx-auto opacity-70">
            Pakistan&apos;s premier SAAS-based digital agency — transforming ideas into powerful digital experiences since 2021.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding" style={{ background: '#232322' }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-inter font-black text-white text-3xl mb-6 tracking-tight">Our <span className="gold-text">Story</span></h2>
              <p className="font-inter text-accent-mid leading-relaxed text-base mb-5 opacity-80">
                Logitrix Solutions was founded with a simple but powerful belief: that Pakistan deserves world-class digital services. We started as a small web development studio and grew into a full-service SAAS agency.
              </p>
              <p className="font-inter text-accent-mid leading-relaxed mb-5 text-base opacity-80">
                Today, we&apos;re a team of passionate engineers, designers, and strategists who combine technical expertise with creative excellence. Our focus is simple — deliver measurable results that transform businesses.
              </p>
              <p className="font-inter text-accent-mid leading-relaxed mb-8 text-base opacity-80">
                From AI automation to enterprise SAAS platforms, from social media growth to complete digital transformation — we&apos;ve helped 30+ businesses across Pakistan and beyond achieve their digital goals.
              </p>
              <Link href="/contact" className="btn-gold inline-flex items-center gap-2 text-[11px] font-bold tracking-widest uppercase px-10 py-4">
                Work With Us <ArrowRight size={16} />
              </Link>
            </div>

            {/* Timeline */}
            <div className="space-y-6">
              {timeline.map((item, i) => (
                <div key={i} className="flex gap-5 group">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center font-inter font-black text-[10px] flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                      style={{
                        background: 'linear-gradient(135deg, #b8860b, #ffd700)',
                        color: '#000',
                        boxShadow: '0 0 20px rgba(212,175,55,0.3)',
                      }}>
                      {item.year.slice(2)}
                    </div>
                    {i < timeline.length - 1 && (
                      <div className="w-px flex-1 mt-2" style={{ background: 'linear-gradient(to bottom, rgba(212,175,55,0.4), rgba(212,175,55,0.05))' }} />
                    )}
                  </div>
                  <div className="pb-6">
                    <p className="font-inter text-gold-dark text-[10px] font-bold uppercase tracking-widest mb-1">{item.year}</p>
                    <h4 className="font-inter font-bold text-white mb-1 tracking-tight">{item.title}</h4>
                    <p className="font-inter text-accent-mid text-xs opacity-70 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding" style={{ background: '#1a1a18' }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass rounded-2xl p-10"
              style={{ border: '1px solid rgba(212,175,55,0.2)' }}>
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="font-inter font-black text-white text-xl mb-4 tracking-tight uppercase tracking-widest">Our Mission</h3>
              <p className="font-inter text-accent-mid leading-relaxed text-sm opacity-70">
                To empower businesses across Pakistan and beyond with cutting-edge digital solutions — making enterprise-grade technology accessible, affordable, and impactful for every business, regardless of size.
              </p>
            </div>
            <div className="glass rounded-2xl p-10"
              style={{ border: '1px solid rgba(212,175,55,0.2)' }}>
              <div className="text-4xl mb-4">🔮</div>
              <h3 className="font-inter font-black text-white text-xl mb-4 tracking-tight uppercase tracking-widest">Our Vision</h3>
              <p className="font-inter text-accent-mid leading-relaxed text-sm opacity-70">
                To become South Asia&apos;s most trusted digital agency — recognized globally for AI-powered SAAS solutions, exceptional client outcomes, and for positioning Pakistan as a leading hub of premium digital innovation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-padding" style={{ background: '#0d0d0c' }}>
        <div className="container mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="h-px w-8" style={{ background: 'linear-gradient(90deg, transparent, #d4af37)' }} />
            <span className="font-inter text-[10px] tracking-[0.4em] uppercase text-gold-dark font-bold">Leadership</span>
            <span className="h-px w-8" style={{ background: 'linear-gradient(90deg, #d4af37, transparent)' }} />
          </div>
          <h2 className="font-inter font-black text-white text-3xl mb-12 tracking-tight">Meet Our <span className="gold-text">Founder & CEO</span></h2>
          
          <div className="max-w-md mx-auto">
            {/* Outer Container */}
            <div className="relative rounded-3xl py-1 px-4 md:px-6 overflow-hidden group shadow-2xl transition-all duration-500 bg-[#050505]">
              
              {/* Animated Dotted Background Layer (Blinks on hover) */}
              <div 
                className="absolute inset-0 opacity-40 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-500 z-0"
                style={{ 
                  backgroundImage: 'radial-gradient(rgba(212,175,55,0.5) 1px, transparent 1px)',
                  backgroundSize: '8px 8px'
                }}
              />
              
              {/* Inner Container with huge border radius to reveal dotted edges */}
              <div className="bg-[#0a0a0a] w-full h-full rounded-[50px] p-8 md:p-10 relative z-10 border-y border-[#d4af37]/30 flex flex-col items-center transition-colors duration-500 group-hover:bg-[#0f0f0f]">
                
                {/* Stunning Hover Light Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.15)_0%,transparent_50%)] animate-[pulseGlow_3s_ease-in-out_infinite]" />
                  {/* Subtle top sweeping light */}
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 shadow-[0_0_15px_rgba(212,175,55,0.8)]" />
                </div>
                
                {/* Diamond Initials Avatar */}
                <div className="w-20 h-20 rounded-2xl mx-auto mb-8 border-[1.5px] border-[#d4af37] flex items-center justify-center bg-black relative z-10 shadow-[0_0_20px_rgba(212,175,55,0.15)] group-hover:shadow-[0_0_40px_rgba(212,175,55,0.6)] group-hover:border-white transition-all duration-500 rotate-45 group-hover:rotate-[225deg]">
                  <span className="text-xl font-bold text-[#d4af37] tracking-widest font-inter -rotate-45 group-hover:-rotate-[225deg] transition-transform duration-500">MA</span>
                </div>
                
                {/* Name & Title */}
                <h3 className="font-inter font-medium text-white text-2xl mb-1 relative z-10 group-hover:text-[#d4af37] transition-colors duration-300">Madha Arif</h3>
                <div className="flex flex-col items-center mb-6 relative z-10">
                  <p className="font-inter text-[#d4af37] text-[10.5px] font-bold uppercase tracking-[0.2em] mb-3 group-hover:text-white transition-colors duration-300">Founder & CEO</p>
                  <div className="w-10 h-[2px] bg-[#d4af37]/80 group-hover:w-20 transition-all duration-500 group-hover:bg-white shadow-[0_0_10px_rgba(212,175,55,0)] group-hover:shadow-[0_0_15px_rgba(255,255,255,0.5)]"></div>
                </div>
                
                {/* Description */}
                <p className="font-inter text-gray-300 text-[12.5px] leading-[1.8] max-w-[280px] mx-auto text-center mb-8 relative z-10 group-hover:text-gray-100 transition-colors duration-300">
                  A visionary entrepreneur and technical leader dedicated to transforming Pakistan's digital landscape through innovation and excellence.
                </p>
                
                {/* Buttons */}
                <div className="flex justify-center gap-5 relative z-10">
                  <a 
                    href="https://www.linkedin.com/in/madhaarif/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-11 h-11 rounded-full border border-[#d4af37]/50 flex items-center justify-center text-[#d4af37] hover:bg-[#d4af37] hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0)] hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:-translate-y-1"
                  >
                    <Linkedin size={18} />
                  </a>
                  <a 
                    href="mailto:madha@logitrixsolutions.com" 
                    className="w-11 h-11 rounded-full border border-[#d4af37]/50 flex items-center justify-center text-[#d4af37] hover:bg-[#d4af37] hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0)] hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:-translate-y-1"
                  >
                    <Mail size={18} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding" style={{ background: '#232322' }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-inter font-black text-white text-3xl mb-4 tracking-tight">Our Core <span className="gold-text">Values</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <div key={i} className="glass rounded-xl p-6 gold-glow-hover"
                style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
                <div className="text-3xl mb-4">{v.icon}</div>
                <h4 className="font-inter font-bold text-white mb-2 tracking-tight uppercase tracking-wider text-sm">{v.title}</h4>
                <p className="font-inter text-accent-mid text-xs leading-relaxed opacity-70">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="section-padding" style={{ background: '#1a1a18' }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-inter font-black text-white text-3xl mb-4 tracking-tight">Our <span className="gold-text">Tech Stack</span></h2>
            <p className="font-inter text-accent-mid text-base opacity-70">We master the tools that power the modern web.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {techCategories.map((cat, i) => (
              <div key={i} className="glass rounded-xl p-6"
                style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
                <h4 className="font-inter font-bold text-white mb-4 text-[10px] tracking-[0.3em] uppercase opacity-40">{cat.name}</h4>
                <div className="flex flex-wrap gap-2">
                  {cat.techs.map((tech, idx) => (
                    <span 
                      key={tech} 
                      className="tag-gold text-[10px] font-bold uppercase tracking-wider inline-block"
                      style={{ 
                        animation: 'softFloat 3s ease-in-out infinite',
                        animationDelay: `${idx * 0.2}s`
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24" style={{ background: '#232322' }}>
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-inter font-black text-white text-3xl mb-4 tracking-tight">Ready to <span className="gold-text">Work Together?</span></h2>
          <p className="font-inter text-accent-mid text-lg mb-10 opacity-70">Let&apos;s build something extraordinary for your business.</p>
          <Link href="/contact" className="btn-gold inline-flex items-center gap-2 text-[11px] font-bold tracking-widest uppercase px-12 py-4">
            Start a Project <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
