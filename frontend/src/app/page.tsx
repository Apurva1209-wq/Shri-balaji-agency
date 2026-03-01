import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Services from '@/components/Services';
import ROI from '@/components/ROI';
import DocsChecklist from '@/components/DocsChecklist';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <Features />
      <Services />
      <ROI />
      <DocsChecklist />
      <ContactForm />
      <Footer />
    </main>
  );
}
