import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { generateSEO } from '../../../../lib/seo';
import Link from 'next/link';
import { ArrowLeft, Clock, Calendar, User, Share2 } from 'lucide-react';

const posts = [
  {
    slug: 'nextjs-14-vs-remix',
    category: 'Web Dev',
    title: 'Next.js 14 vs Remix: Which Framework Should You Choose in 2025?',
    content: `
      <p>Choosing the right framework for your next project is critical. In 2025, the debate between Next.js 14 and Remix is more relevant than ever. Both frameworks offer powerful features for building high-performance React applications, but they take different approaches to routing, data fetching, and deployment.</p>
      
      <h2>Next.js 14: The Evolution of App Router</h2>
      <p>Next.js 14 continues to refine the App Router architecture, focusing on Server Components and Server Actions. With the introduction of the Turbo engine, development speeds have reached new heights.</p>
      <ul>
        <li><strong>Server Components:</strong> Reduce client-side JavaScript by default.</li>
        <li><strong>Server Actions:</strong> Simplify form handling and data mutations.</li>
        <li><strong>Partial Prerendering (PPR):</strong> Combine static and dynamic content seamlessly.</li>
      </ul>

      <h2>Remix: The Standard for Web Standards</h2>
      <p>Remix prides itself on sticking close to web standards. Its focus on loaders and actions makes it feel like writing "traditional" web applications but with the power of React.</p>
      
      <h2>Which one should you choose?</h2>
      <p>If you're already in the Vercel ecosystem and want the most cutting-edge features from the React team, Next.js is hard to beat. However, if you prefer a more standards-based approach and want absolute control over your server environment, Remix is an excellent choice.</p>
    `,
    excerpt: 'A comprehensive comparison of the two leading React meta-frameworks — performance, DX, and real-world use cases.',
    readTime: '8 min read',
    date: 'May 10, 2025',
    author: 'Logitrix Team',
    emoji: '⚡',
  },
  {
    slug: 'ai-automation-small-business',
    category: 'AI',
    title: 'How AI Automation Can Save Small Businesses 20+ Hours Per Week',
    content: `
      <p>AI is no longer just for big tech companies. Small businesses in Pakistan and across the globe are leveraging AI to automate repetitive tasks, allowing them to focus on high-value work.</p>
      
      <h2>1. Customer Support Chatbots</h2>
      <p>By implementing GPT-4 powered chatbots, businesses can handle up to 80% of routine customer inquiries instantly, 24/7.</p>

      <h2>2. Content Creation</h2>
      <p>AI tools can help generate social media posts, blog outlines, and email templates in seconds, maintaining a consistent brand voice with minimal effort.</p>

      <h2>3. Data Analysis</h2>
      <p>Automate your sales reporting and inventory tracking using AI-driven pipelines that provide real-time insights.</p>
    `,
    excerpt: 'Real examples of AI workflow automations that are transforming how Pakistani SMEs operate and scale.',
    readTime: '6 min read',
    date: 'May 8, 2025',
    author: 'Logitrix Team',
    emoji: '🤖',
  },
  {
    slug: 'saas-pakistan-opportunity',
    category: 'SAAS',
    title: 'The $50M SAAS Opportunity in Pakistan No One is Talking About',
    content: `
      <p>Pakistan's digital economy is booming. With increasing internet penetration and a rapidly growing tech talent pool, the landscape for building and scaling SAAS products has never been better.</p>
      
      <h2>Local Problems, Global Solutions</h2>
      <p>Many founders are looking outward, but there are massive inefficiencies in local industries like logistics, retail, and healthcare that are ripe for software disruption.</p>

      <h2>The Cost Advantage</h2>
      <p>Building in Pakistan offers a unique arbitrage opportunity. You can build world-class SAAS products at a fraction of the cost while targeting global markets.</p>

      <h2>Funding Landscape</h2>
      <p>While the global VC landscape has cooled, early-stage investors are increasingly looking at emerging markets for high-growth potential and capital efficiency.</p>
    `,
    excerpt: 'Pakistan\'s digital economy is booming. Here\'s why now is the perfect time to launch a SAAS product.',
    readTime: '5 min read',
    date: 'May 5, 2025',
    author: 'Logitrix Team',
    emoji: '🚀',
  },
  {
    slug: 'social-media-agency-pakistan',
    category: 'Marketing',
    title: '10 Social Media Strategies That Actually Work for Pakistani Brands',
    content: `
      <p>Stop wasting money on social media that doesn't convert. Many brands in Pakistan focus on vanity metrics like followers instead of engagement and ROI.</p>
      
      <h2>1. Video is King (and Queen)</h2>
      <p>Reels and TikToks are driving the highest organic reach. If you aren't producing short-form video content, you are leaving money on the table.</p>

      <h2>2. Influencer Micro-Targeting</h2>
      <p>Instead of paying macro-influencers, partner with 10-20 micro-influencers whose audiences perfectly align with your target demographic.</p>

      <h2>3. Interactive Stories</h2>
      <p>Use polls, Q&As, and quizzes in your Instagram stories to boost algorithmic favorability and directly interact with potential buyers.</p>
    `,
    excerpt: 'Stop wasting money on social media that doesn\'t convert. These strategies drove 400% growth for our clients.',
    readTime: '7 min read',
    date: 'April 28, 2025',
    author: 'Logitrix Team',
    emoji: '📣',
  },
  {
    slug: 'react-native-vs-flutter-2025',
    category: 'Mobile',
    title: 'React Native vs Flutter in 2025: The Definitive Guide',
    content: `
      <p>Building cross-platform apps has become the industry standard. But the choice between React Native and Flutter remains a heated debate among engineering teams.</p>
      
      <h2>Performance and Rendering</h2>
      <p>Flutter uses its own rendering engine (Skia/Impeller), guaranteeing consistent UIs across devices. React Native maps to native UI components, which can sometimes lead to platform-specific quirks but offers a truly native feel.</p>

      <h2>Ecosystem and Talent</h2>
      <p>React Native benefits from the massive React ecosystem and JavaScript talent pool. Flutter uses Dart, which is easy to learn but has a smaller overall talent pool.</p>

      <h2>Our Recommendation</h2>
      <p>If your team already knows React or your app relies heavily on web technologies, go with React Native. If you prioritize highly customized UIs and animations across multiple platforms, Flutter is your best bet.</p>
    `,
    excerpt: 'After building 15+ mobile apps with both frameworks, here\'s what we recommend for your next project.',
    readTime: '9 min read',
    date: 'April 20, 2025',
    author: 'Logitrix Team',
    emoji: '📱',
  },
  {
    slug: 'seo-guide-pakistan-2025',
    category: 'SEO',
    title: 'Complete SEO Guide for Pakistan Businesses in 2025',
    content: `
      <p>Ranking on Google.com.pk requires a localized approach combined with solid technical foundations. Here is how you can dominate the local search results.</p>
      
      <h2>1. Localize Your Content</h2>
      <p>Ensure your website mentions specific cities, neighborhoods, and uses local terminology. Register your business on Google My Business and local directories.</p>

      <h2>2. Mobile-First Indexing is Critical</h2>
      <p>Over 70% of internet traffic in Pakistan comes from mobile devices. If your site isn't perfectly optimized for mobile, you will not rank well.</p>

      <h2>3. Site Speed and Core Web Vitals</h2>
      <p>Given varying internet speeds across the country, optimizing your site for performance (compressing images, caching) is a major ranking factor.</p>
    `,
    excerpt: 'Step-by-step technical SEO strategy to rank on Google.pk and dominate your local market.',
    readTime: '12 min read',
    date: 'April 15, 2025',
    author: 'Logitrix Team',
    emoji: '📈',
  }
];

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) return {};

  return generateSEO({
    title: `${post.title} | Blog — Logitrix Solutions`,
    description: post.excerpt,
    url: `/blog/${post.slug}`,
  });
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden" style={{ background: '#0d0d0c' }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="container mx-auto px-6 relative z-10">
          <Link href="/blog" className="inline-flex items-center gap-2 text-accent-mid hover:text-gold-light transition-colors mb-8 font-rajdhani text-sm">
            <ArrowLeft size={14} /> Back to Blog
          </Link>
          
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
              <span className="tag-gold">{post.category}</span>
              <div className="flex items-center gap-2 text-accent-dark text-xs font-rajdhani">
                <Calendar size={12} /> {post.date}
              </div>
              <div className="flex items-center gap-2 text-accent-dark text-xs font-rajdhani">
                <Clock size={12} /> {post.readTime}
              </div>
            </div>
            
            <h1 className="font-cinzel font-black text-white mb-8" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', lineHeight: 1.1 }}>
              {post.title}
            </h1>

            <div className="flex items-center gap-4 border-t border-gold-dark/10 pt-8">
              <div className="w-12 h-12 rounded-full flex items-center justify-center bg-gold-dark/10 border border-gold-dark/20 text-2xl">
                {post.emoji}
              </div>
              <div>
                <p className="font-cinzel font-bold text-white text-sm">{post.author}</p>
                <p className="font-rajdhani text-accent-dark text-xs uppercase tracking-widest">Expert Contributor</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding" style={{ background: '#232322' }}>
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div 
              className="prose prose-invert prose-gold max-w-none font-rajdhani text-lg leading-relaxed text-accent-mid
                prose-headings:font-cinzel prose-headings:text-white prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-6
                prose-p:mb-6 prose-strong:text-gold-light prose-ul:list-disc prose-ul:pl-6 prose-li:mb-2"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
            
            <div className="mt-16 pt-8 border-t border-gold-dark/10 flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <span className="font-rajdhani text-accent-dark text-sm uppercase tracking-widest">Share this article:</span>
                <div className="flex gap-3">
                  {['Twitter', 'LinkedIn', 'Facebook'].map(s => (
                    <button key={s} className="w-10 h-10 rounded-full flex items-center justify-center border border-gold-dark/20 text-accent-mid hover:text-gold-light hover:border-gold-light transition-all">
                      <span className="text-xs">{s[0]}</span>
                    </button>
                  ))}
                </div>
              </div>
              <button className="flex items-center gap-2 text-gold-light font-rajdhani hover:gap-3 transition-all">
                Copy Link <Share2 size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      <section className="section-padding" style={{ background: '#1a1a18' }}>
        <div className="container mx-auto px-6">
          <h3 className="font-cinzel font-bold text-white text-2xl mb-10 text-center">More from the <span className="gold-text">Blog</span></h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Filtered sample related posts */}
          </div>
          <div className="text-center mt-12">
            <Link href="/blog" className="btn-outline-gold px-10">
              View All Insights
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
