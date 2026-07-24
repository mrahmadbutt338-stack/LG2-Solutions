import type { Metadata } from 'next';
import { generateSEO } from '../../../lib/seo';
import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';

export const metadata: Metadata = generateSEO({
  title: 'Client Testimonials — What Our Clients Say',
  description: 'Read real testimonials from Logitrix Solutions clients. 30+ happy businesses across Pakistan and beyond.',
  url: '/testimonials',
});

const testimonials = [
  { name: 'Ahmed Raza', role: 'CEO', company: 'TechVenture PK', rating: 5, content: 'Logitrix Solutions transformed our entire digital presence. Their SAAS platform is absolutely world-class. The team\'s attention to detail and technical expertise is unmatched in Pakistan. Delivery was on time, and the results exceeded every expectation we had.', avatar: '👨‍💼', service: 'SAAS Development' },
  { name: 'Sara Malik', role: 'Founder', company: 'HealthBridge', rating: 5, content: 'The AI chatbot they built for us reduced our customer support load by 85%. Incredible results in just 6 weeks. The team was professional, responsive, and delivered beyond expectations. I can\'t recommend them enough.', avatar: '👩‍⚕️', service: 'AI Automation' },
  { name: 'Usman Ali', role: 'Marketing Director', company: 'RetailMax', rating: 5, content: 'Our social media following grew 400% in just 3 months. Logitrix\'s content strategy and execution is top-tier. ROI has been exceptional — best investment we\'ve made this year for digital marketing.', avatar: '👨‍💻', service: 'Social Media' },
  { name: 'Fatima Khan', role: 'CTO', company: 'FinTech Solutions', rating: 5, content: 'The web application they built handles millions in transactions daily with zero downtime. Their code quality, architecture decisions, and deployment process are enterprise-grade. Truly exceptional engineers.', avatar: '👩‍💻', service: 'Web Development' },
  { name: 'Hassan Shaikh', role: 'CEO', company: 'EduPlatform', rating: 5, content: 'They built our entire e-learning platform from scratch in just 10 weeks. The quality is outstanding and our 50,000+ students love the experience. Logitrix is the only agency we\'ll ever work with.', avatar: '👨‍🏫', service: 'Web Development' },
  { name: 'Ayesha Tariq', role: 'Founder', company: 'BeautyCart PK', rating: 5, content: 'My e-commerce store now converts 3x better and the mobile app has been downloaded 20K+ times. The team genuinely cares about your success. Worth every single rupee invested.', avatar: '👩‍💄', service: 'App Development' },
];

export default function TestimonialsPage() {
  return (
    <div className="pt-20">
      <section className="relative py-28" style={{ background: 'linear-gradient(135deg, #0d0d0c, #1a1408, #0d0d0c)' }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h1 className="font-cinzel font-black text-white mb-4" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
            Client <span className="gold-text">Testimonials</span>
          </h1>
          <p className="font-rajdhani text-accent-mid text-xl max-w-2xl mx-auto mb-8">
            30+ satisfied clients and counting. Don&apos;t take our word for it.
          </p>
          <div className="flex justify-center items-center gap-2">
            {Array(5).fill(0).map((_, i) => <Star key={i} size={20} fill="#ffd700" style={{ color: '#ffd700' }} />)}
            <span className="font-cinzel font-bold text-white ml-2">5.0 Average Rating</span>
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ background: '#232322' }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="glass rounded-2xl p-8 gold-glow-hover flex flex-col" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
                <div className="flex gap-1 mb-4">
                  {Array(t.rating).fill(0).map((_, j) => <Star key={j} size={14} fill="#ffd700" style={{ color: '#ffd700' }} />)}
                </div>
                <p className="font-rajdhani text-accent-mid leading-relaxed mb-6 italic flex-1">&ldquo;{t.content}&rdquo;</p>
                <div className="flex items-center gap-3 border-t border-gold-dark/10 pt-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                    style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.3)' }}>
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-cinzel font-bold text-white text-sm">{t.name}</p>
                    <p className="font-rajdhani text-accent-dark text-xs">{t.role}, {t.company}</p>
                    <span className="tag-gold text-[10px] mt-1 inline-block">{t.service}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-14">
            <Link href="/contact" className="btn-gold inline-flex items-center gap-2 text-base px-10 py-4">
              Join Our Happy Clients <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
