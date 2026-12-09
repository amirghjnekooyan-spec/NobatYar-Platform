import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Specialties from '@/components/Specialties';
import Doctors from '@/components/Doctors';
import HowItWorks from '@/components/HowItWorks';
import Consultation from '@/components/Consultation';
import Testimonials from '@/components/Testimonials';
import Stats from '@/components/Stats';
import Faq from '@/components/Faq';
import Footer from '@/components/Footer';

function App() {
  return (
    <div dir="rtl" className="min-h-screen overflow-x-clip">
      <Header />
      <main>
        <Hero />
        <Specialties />
        <Doctors />
        <HowItWorks />
        <Consultation />
        <Testimonials />
        <Stats />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}

export default App;
