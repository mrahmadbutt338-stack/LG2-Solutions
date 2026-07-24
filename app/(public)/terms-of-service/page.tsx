import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service — Logitrix Solutions',
  description: 'Terms of Service for Logitrix Solutions. Please read these terms carefully before engaging our services.',
};

export default function TermsPage() {
  return (
    <div className="pt-20">
      <section className="relative py-20" style={{ background: '#0d0d0c' }}>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h1 className="font-cinzel font-black text-white mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}>
            Terms of <span className="gold-text">Service</span>
          </h1>
          <p className="font-rajdhani text-accent-mid">Last updated: May 1, 2025</p>
        </div>
      </section>
      <section className="py-16" style={{ background: '#232322' }}>
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="glass rounded-2xl p-8 md:p-12 space-y-8" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
            {[
              { title: '1. Acceptance of Terms', content: 'By engaging Logitrix Solutions for any services, you agree to these Terms of Service. These terms govern all projects, contracts, and professional relationships between Logitrix Solutions and its clients. If you do not agree, please do not use our services.' },
              { title: '2. Services Provided', content: 'Logitrix Solutions provides digital services including web development, mobile app development, AI automation, social media management, SAAS development, and digital strategy. Specific deliverables and timelines are defined in individual project proposals and contracts.' },
              { title: '3. Intellectual Property', content: 'Upon receipt of full payment, clients receive complete ownership of all custom-developed code, designs, and content created specifically for their project. We retain the right to showcase completed work in our portfolio unless otherwise agreed in writing. Third-party tools and libraries remain under their respective licenses.' },
              { title: '4. Revisions & Changes', content: 'Each plan includes a set number of revision rounds as specified in the project proposal. Major scope changes require a new written agreement and may affect project timelines.' },
              { title: '5. Confidentiality', content: 'We treat all client information as strictly confidential. We sign NDAs upon request before any project discussion. We will not disclose your business information, strategies, or technical details to any third party without your written consent.' },
              { title: '6. Limitation of Liability', content: 'Logitrix Solutions\' total liability for any claim arising from our services shall not exceed the amount paid for the specific project in question. We are not liable for indirect, incidental, or consequential damages, loss of revenue, or business interruption.' },
              { title: '7. Termination', content: 'Either party may terminate a project with 14 days written notice. Upon termination, you pay for all work completed to date. Deposits are non-refundable after work has commenced. We will deliver all completed work files upon final payment.' },
              { title: '8. Governing Law', content: 'These terms are governed by the laws of Pakistan. Any disputes shall first be resolved through good-faith negotiation. If unresolved, disputes shall be submitted to binding arbitration in Pakistan.' },
              { title: '9. Contact', content: 'For questions about these terms, contact us at logitrixsolutions@gmail.com or +92 371 474 4978. We\'re happy to clarify any aspect of our terms before you engage our services.' },
            ].map((section, i) => (
              <div key={i}>
                <h2 className="font-cinzel font-bold text-lg mb-3" style={{ color: '#d4af37' }}>{section.title}</h2>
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
