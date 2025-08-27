import AppAndIndustryExplorer from '@/components/app-and-industry-explorer';
import Hero from '@/components/hero';
import Footer from '@/components/layout/footer';
import Header from '@/components/layout/header';
import { apps, industries } from '@/lib/data';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <AppAndIndustryExplorer apps={apps} industries={industries} />
      </main>
      <Footer />
    </div>
  );
}
