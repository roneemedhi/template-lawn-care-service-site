import { Nav } from '@/components/Nav';
import { Hero } from '@/components/Hero';
import { QuoteCalculator } from '@/components/QuoteCalculator';
import { Plans } from '@/components/Plans';
import { HowItWorks } from '@/components/HowItWorks';
import { ServiceArea } from '@/components/ServiceArea';
import { StatsBar } from '@/components/StatsBar';
import { Reviews } from '@/components/Reviews';
import { Gallery } from '@/components/Gallery';
import { FAQ } from '@/components/FAQ';
import { BookingForm } from '@/components/BookingForm';
import { Footer } from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <QuoteCalculator />
        <Plans />
        <ServiceArea />
        <HowItWorks />
        <StatsBar />
        <Reviews />
        <Gallery />
        <FAQ />
        <BookingForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
