import type { Metadata } from 'next';
import Navbar from '../../components/ui/Navbar';
import Footer from '../../components/ui/Footer';
import Loader from '../../components/ui/Loader';
import FloatingContactGroup from '../../components/ui/FloatingContactGroup';

export const metadata: Metadata = {
  title: 'Logitrix Solutions — Premium Digital Agency Pakistan',
  description:
    'Pakistan\'s top digital agency for web development, app development, AI automation, SAAS development, and digital strategy. We Build. We Automate. We Scale.',
};

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Loader />
      <Navbar />
      <main>{children}</main>
      <Footer />
      <FloatingContactGroup />
    </>
  );
}
