'use client';

import { useState } from 'react';
import { generateSEO } from '../../../lib/seo';
import SectionHeader from '../../../components/ui/SectionHeader';
import { ChevronDown } from 'lucide-react';
import Link from 'next/link';

const faqData: Record<string, { q: string; a: string }[]> = {
  General: [
    { q: 'What is Logitrix Solutions?', a: 'Logitrix Solutions is Pakistan\'s premium SAAS-based digital agency specializing in web development, mobile apps, AI automation, and digital strategy. We help businesses build, automate, and scale their digital presence.' },
    { q: 'Where are you located?', a: 'We are based in Pakistan and serve clients globally. Our team works remotely, enabling us to collaborate with clients across different time zones.' },
    { q: 'How do I get started?', a: 'Simply fill out our contact form, call us at +92 371 474 4978, or message us on WhatsApp. We\'ll schedule a free 30-minute consultation to discuss your project.' },
    { q: 'Do you sign NDAs?', a: 'Absolutely. We sign NDAs before any project discussion. Your ideas and business information are completely confidential.' },
    { q: 'What industries do you serve?', a: 'We work across all industries including e-commerce, healthcare, fintech, real estate, education, logistics, and more. Our solutions are adaptable to any business domain.' },
  ],
  Services: [
    { q: 'What services do you offer?', a: 'We offer web development, mobile app development, AI automation, social media management, SAAS development, and digital strategy & SEO. View our full services page for details.' },
    { q: 'Can you handle the full project lifecycle?', a: 'Yes! We manage everything from ideation, design, and development to testing, deployment, and ongoing maintenance. You get a complete end-to-end solution.' },
    { q: 'Do you work with startups or only enterprises?', a: 'We work with businesses of all sizes — from early-stage startups to established enterprises. Our flexible plans accommodate every budget and scale.' },
    { q: 'Can you revamp my existing website?', a: 'Absolutely. We specialize in website redesigns, performance optimization, and technology migrations. We can modernize any existing digital product.' },
    { q: 'Do you provide hosting and domain services?', a: 'We assist with hosting setup and domain configuration on platforms like Vercel, AWS, and DigitalOcean. We can manage your hosting or hand it over to you.' },
  ],
  Process: [
    { q: 'How long does a project take?', a: 'Timelines vary: landing pages take 1-2 weeks, web applications 4-12 weeks, mobile apps 8-16 weeks, and SAAS platforms 16-24+ weeks. We provide detailed timelines in our proposal.' },
    { q: 'How do you communicate during the project?', a: 'We use Slack, WhatsApp, and weekly video calls for communication. You\'ll have direct access to your project manager and lead developer throughout.' },
    { q: 'Will I see progress updates?', a: 'Yes! We provide weekly progress reports, milestone reviews, and staging environment access so you can review the work in real time.' },
    { q: 'What information do I need to provide to start?', a: 'We need your project brief, brand assets (logo, colors), content (or we can write it), and any specific requirements. We\'ll guide you through the entire onboarding process.' },
    { q: 'Do you provide post-launch support?', a: 'All projects include a 1-3 month support period after launch. We also offer ongoing maintenance packages for long-term support.' },
  ],
  Technical: [
    { q: 'What tech stack do you use?', a: 'We primarily use React/Next.js for web, React Native/Flutter for mobile, Node.js/Python for backends, PostgreSQL/MongoDB for databases, and AWS/Vercel for deployment.' },
    { q: 'Is the code I own after delivery?', a: 'Yes! Upon full payment, you receive complete ownership of all source code, assets, and intellectual property. No license fees or vendor lock-in.' },
    { q: 'Will my website be SEO optimized?', a: 'All our websites are built with SEO best practices: fast loading times, semantic HTML, proper meta tags, structured data, and Core Web Vitals optimization.' },
    { q: 'Do you build mobile-responsive websites?', a: 'Every project we build is mobile-first and fully responsive across all screen sizes from 320px to 4K displays.' },
    { q: 'Can you integrate with third-party APIs?', a: 'Yes! We have extensive experience integrating payment gateways (Stripe, PayPal), CRMs, analytics tools, shipping providers, and any REST/GraphQL API.' },
  ],
  Support: [
    { q: 'What does post-launch support include?', a: 'Post-launch support covers bug fixes, minor updates, security patches, performance monitoring, and technical guidance during the support period.' },
    { q: 'How quickly do you respond to queries?', a: 'We respond within 2 business hours via email/WhatsApp. For urgent production issues, our response time is under 1 hour.' },
    { q: 'Do you offer ongoing maintenance packages?', a: 'Yes! Our monthly maintenance packages include security updates, content updates, performance optimization, and priority support.' },
    { q: 'Can I request new features after launch?', a: 'Absolutely. We offer feature development as ongoing engagements or one-time projects, whichever suits your budget and timeline.' },
    { q: 'What if I\'m not satisfied with the work?', a: 'We have a rigorous revision process and work until you\'re completely satisfied. If there are fundamental issues, our 30-day guarantee protects your investment.' },
  ],
};

const tabs = Object.keys(faqData);

export default function FAQPage() {
  const [activeTab, setActiveTab] = useState('General');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-28" style={{ background: 'linear-gradient(135deg, #0d0d0c, #1a1408, #0d0d0c)' }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h1 className="font-cinzel font-black text-white mb-4" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
            Frequently Asked <span className="gold-text">Questions</span>
          </h1>
          <p className="font-rajdhani text-accent-mid text-xl max-w-2xl mx-auto">
            Everything you need to know about working with Logitrix Solutions.
          </p>
        </div>
      </section>

      <section className="section-padding" style={{ background: '#232322' }}>
        <div className="container mx-auto px-6 max-w-4xl">
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {tabs.map((tab) => (
              <button key={tab} onClick={() => { setActiveTab(tab); setOpenIndex(0); }}
                className={`px-5 py-2.5 rounded-full text-xs font-cinzel tracking-widest uppercase transition-all duration-300 ${activeTab === tab ? 'text-black font-bold' : 'text-accent-mid border border-gold-dark/20 hover:border-gold-dark/40'}`}
                style={activeTab === tab ? { background: 'linear-gradient(135deg, #b8860b, #ffd700)' } : {}}>
                {tab}
              </button>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-3">
            {faqData[activeTab].map((faq, i) => (
              <div key={i} className="glass rounded-xl overflow-hidden" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-cinzel font-bold text-white text-sm pr-4">{faq.q}</span>
                  <ChevronDown size={18} style={{ color: '#d4af37', flexShrink: 0, transform: openIndex === i ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.3s ease' }} />
                </button>
                <div className={`overflow-hidden transition-all duration-400 ${openIndex === i ? 'max-h-96' : 'max-h-0'}`}>
                  <p className="font-rajdhani text-accent-mid px-6 pb-6 leading-relaxed text-sm border-t border-gold-dark/10 pt-4">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Still have questions */}
          <div className="text-center mt-14 glass rounded-2xl p-10" style={{ border: '1px solid rgba(212,175,55,0.2)' }}>
            <h3 className="font-cinzel font-bold text-white text-2xl mb-3">Still have questions?</h3>
            <p className="font-rajdhani text-accent-mid mb-6">Our team is happy to answer any specific questions about your project.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="btn-gold">Get in Touch</Link>
              <a href="https://wa.me/923714744978" target="_blank" rel="noopener noreferrer" className="btn-outline-gold">💬 WhatsApp Us</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
