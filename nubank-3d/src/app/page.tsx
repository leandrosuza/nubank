import Hero from '@/components/sections/Hero';
import Freedom from '@/components/sections/Freedom';
import CardSection from '@/components/sections/CardSection';
import Closing from '@/components/sections/Closing';
import LoadingScreen from '@/components/LoadingScreen';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="flex flex-col">
      <LoadingScreen />
      <Nav />
      <Hero />
      <Freedom />
      <CardSection />
      <Closing />
      <Footer />
    </main>
  );
}
