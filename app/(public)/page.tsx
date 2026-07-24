import Hero from '../../components/sections/Hero';
import Services from '../../components/sections/Services';
import AboutSection from '../../components/sections/About';
import LiveProjects from '../../components/sections/LiveProjects';
import Portfolio from '../../components/sections/Portfolio';
import Testimonials from '../../components/sections/Testimonials';
import Process from '../../components/sections/Process';
import Pricing from '../../components/sections/Pricing';
import Contact from '../../components/sections/Contact';
import CTA from '../../components/sections/CTA';
import JsonLd from '../../components/ui/JsonLd';
import type { Metadata } from 'next';
import { generateSEO } from '../../lib/seo';

export const metadata: Metadata = generateSEO({ 
  title: 'Logitrix Solutions — We Build. We Automate. We Scale.',
  description:
    'Pakistan\'s premium digital agency for web development, app development, AI automation & SAAS. 50+ projects delivered. Get started today.',
  keywords: ['digital agency', 'web development Pakistan', 'AI automation', 'SAAS development'],
  url: '/',
});

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Services />
      <AboutSection />
      <Process />
      <LiveProjects />
      <Portfolio />
      <Testimonials />
      <Pricing />
      <CTA />
    </main>
  );
}
