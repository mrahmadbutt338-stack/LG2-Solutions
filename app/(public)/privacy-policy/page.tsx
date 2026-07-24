import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy — Logitrix Solutions',
  description: 'Privacy Policy for Logitrix Solutions. Learn how we collect, use, and protect your personal data.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-20">
      <section className="relative py-20" style={{ background: '#0d0d0c' }}>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h1 className="font-cinzel font-black text-white mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}>
            Privacy <span className="gold-text">Policy</span>
          </h1>
          <p className="font-rajdhani text-accent-mid">Last updated: May 1, 2025</p>
        </div>
      </section>
      <section className="py-16" style={{ background: '#232322' }}>
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="glass rounded-2xl p-8 md:p-12 space-y-8" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
            {[
              { title: '1. Information We Collect', content: 'We collect information you provide directly to us, such as when you fill out our contact form, subscribe to our newsletter, or communicate with us. This includes your name, email address, phone number, company name, and any other details you choose to share. We also collect usage data through analytics tools to improve our website performance.' },
              { title: '2. How We Use Your Information', content: 'We use the information we collect to respond to your inquiries and provide services, send you updates and marketing communications (only with your consent), improve our website and services, analyze usage patterns to enhance user experience, comply with legal obligations, and send service-related announcements.' },
              { title: '3. Cookies & Tracking', content: 'We use essential cookies for website functionality and analytics cookies (Google Analytics) to understand how visitors interact with our website. You can control cookie settings through your browser preferences. We do not sell or share cookie data with third parties for advertising purposes.' },
              { title: '4. Third-Party Services', content: 'We may share your information with trusted third-party service providers who assist us in operating our website and delivering services. These include Google Analytics, email service providers, and cloud hosting platforms. All third parties are contractually bound to keep your information confidential.' },
              { title: '5. Data Security', content: 'We implement industry-standard security measures to protect your personal information, including SSL encryption, secure data storage, and restricted access controls. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.' },
              { title: '6. Your Rights', content: 'You have the right to access, correct, or delete your personal information at any time. You may opt out of marketing communications by clicking "unsubscribe" in any email or contacting us directly. For data deletion requests, email us at logitrixsolutions@gmail.com.' },
              { title: '7. Data Retention', content: 'We retain your personal information for as long as necessary to provide services and comply with legal obligations. Contact form submissions are retained for up to 2 years. Newsletter subscriptions are maintained until you unsubscribe.' },
              { title: '8. Contact Us', content: 'If you have questions about this Privacy Policy, please contact us at logitrixsolutions@gmail.com or call +92 371 474 4978. We will respond to your inquiry within 2 business days.' },
            ].map((section, i) => (
              <div key={i}>
                <h2 className="font-cinzel font-bold text-white text-lg mb-3" style={{ color: '#d4af37' }}>{section.title}</h2>
                <p className="font-rajdhani text-accent-mid leading-relaxed">{section.content}</p>
              </div>
            ))}
            <div className="pt-6 border-t border-gold-dark/10">
              <Link href="/contact" className="btn-gold text-sm">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
