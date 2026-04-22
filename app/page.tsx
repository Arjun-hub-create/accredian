import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StatsSection from './components/StatsSection';
import ClientsSection from './components/ClientsSection';
import EdgeSection from './components/EdgeSection';
import DomainSection from './components/DomainSection';
import CourseSegmentation from './components/CourseSegmentation';
import CATSection from './components/CATSection';
import HowItWorksSection from './components/HowItWorksSection';
import TestimonialsSection from './components/TestimonialsSection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <ClientsSection />
      <EdgeSection />
      <DomainSection />
      <CourseSegmentation />
      <CATSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
