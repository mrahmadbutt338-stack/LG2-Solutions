import type { Metadata } from 'next';
import { generateSEO } from '../../../lib/seo';
import Link from 'next/link';

export const metadata: Metadata = generateSEO({
  title: 'Blog — Web Dev, AI & Digital Marketing Insights',
  description: 'Read the Logitrix Solutions blog for expert insights on web development, AI automation, SAAS, digital marketing, and agency growth strategies.',
  keywords: ['web development blog Pakistan', 'AI automation insights', 'digital marketing tips', 'SAAS development blog'],
  url: '/blog',
});

const posts = [
  { slug: 'nextjs-14-vs-remix', category: 'Web Dev', title: 'Next.js 14 vs Remix: Which Framework Should You Choose in 2025?', excerpt: 'A comprehensive comparison of the two leading React meta-frameworks — performance, DX, and real-world use cases.', readTime: '8 min read', date: 'May 10, 2025', author: 'Logitrix Team', emoji: '⚡', featured: true },
  { slug: 'ai-automation-small-business', category: 'AI', title: 'How AI Automation Can Save Small Businesses 20+ Hours Per Week', excerpt: 'Real examples of AI workflow automations that are transforming how Pakistani SMEs operate and scale.', readTime: '6 min read', date: 'May 8, 2025', author: 'Logitrix Team', emoji: '🤖', featured: false },
  { slug: 'saas-pakistan-opportunity', category: 'SAAS', title: 'The $50M SAAS Opportunity in Pakistan No One is Talking About', excerpt: 'Pakistan\'s digital economy is booming. Here\'s why now is the perfect time to launch a SAAS product.', readTime: '5 min read', date: 'May 5, 2025', author: 'Logitrix Team', emoji: '🚀', featured: false },
  { slug: 'social-media-agency-pakistan', category: 'Marketing', title: '10 Social Media Strategies That Actually Work for Pakistani Brands', excerpt: 'Stop wasting money on social media that doesn\'t convert. These strategies drove 400% growth for our clients.', readTime: '7 min read', date: 'April 28, 2025', author: 'Logitrix Team', emoji: '📣', featured: false },
  { slug: 'react-native-vs-flutter-2025', category: 'Mobile', title: 'React Native vs Flutter in 2025: The Definitive Guide', excerpt: 'After building 15+ mobile apps with both frameworks, here\'s what we recommend for your next project.', readTime: '9 min read', date: 'April 20, 2025', author: 'Logitrix Team', emoji: '📱', featured: false },
  { slug: 'seo-guide-pakistan-2025', category: 'SEO', title: 'Complete SEO Guide for Pakistan Businesses in 2025', excerpt: 'Step-by-step technical SEO strategy to rank on Google.pk and dominate your local market.', readTime: '12 min read', date: 'April 15, 2025', author: 'Logitrix Team', emoji: '📈', featured: false },
];

const categories = ['All', 'Web Dev', 'AI', 'SAAS', 'Marketing', 'Mobile', 'SEO'];

export default function BlogPage() {
  const featured = posts.find(p => p.featured);
  const rest = posts.filter(p => !p.featured);

  return (
    <div className="pt-20">
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes smoothFloat {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-10px) scale(1.05); }
        }
        .animate-smooth-float {
          animation: smoothFloat 4s ease-in-out infinite;
        }
      `}} />
      {/* Hero */}
      <section className="relative py-28" style={{ background: 'linear-gradient(135deg, #0d0d0c, #1a1408, #0d0d0c)' }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h1 className="font-cinzel font-black text-white mb-4" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
            Logitrix <span className="gold-text">Blog</span>
          </h1>
          <p className="font-rajdhani text-accent-mid text-xl max-w-2xl mx-auto">
            Expert insights on web development, AI, SAAS, and digital growth strategies.
          </p>
        </div>
      </section>

      <section className="section-padding" style={{ background: '#232322' }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {posts.map((post, index) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="block group">
                <div className="glass rounded-2xl overflow-hidden gold-glow-hover h-full flex flex-col" style={{ border: '1px solid rgba(212,175,55,0.2)' }}>
                  <div className="flex flex-col flex-grow">
                    <div className="h-44 flex items-center justify-center text-7xl relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a1408, #0d0d0c)' }}>
                      {/* Subtle background glow */}
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.1)_0%,transparent_50%)]" />
                      <div className="animate-smooth-float" style={{ animationDelay: `${index * 0.2}s` }}>
                        <div className="group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500">{post.emoji}</div>
                      </div>
                    </div>
                    <div className="p-6 flex flex-col justify-between flex-grow bg-[#161616]">
                      <div>
                        <div className="flex items-center gap-3 mb-4">
                          <span className="tag-gold text-xs">{post.category}</span>
                          {post.featured && (
                            <span className="font-rajdhani text-xs text-accent-dark uppercase tracking-widest">Featured</span>
                          )}
                        </div>
                        <h2 className="font-cinzel font-bold text-white text-xl mb-3 leading-tight">{post.title}</h2>
                        <p className="font-rajdhani text-accent-mid mb-6 leading-relaxed text-sm line-clamp-3">{post.excerpt}</p>
                      </div>
                      
                      <div className="mt-auto">
                        <div className="flex items-center gap-4 text-xs font-rajdhani text-accent-dark mb-4">
                          <span>{post.date}</span>
                          <span>·</span>
                          <span>{post.readTime}</span>
                        </div>
                        <div className="inline-flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase text-gold-dark group-hover:text-gold-light transition-colors">
                          View Details <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
