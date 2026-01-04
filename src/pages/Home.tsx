import { Hero } from '../components/home/Hero';
import { TrendingGames } from '../components/home/TrendingGames';
import { NewsSection } from '../components/home/NewsSection';
import { CTASection } from '../components/home/CTASection';

export const Home = () => {
  return (
    <main className="flex-grow pt-20">
      <Hero />
      <div className="w-full border-y border-white/5 bg-[#130c1a] py-8">
        <div className="container mx-auto px-6 flex flex-wrap justify-center lg:justify-between items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
           {/* Placeholder brands */}
           <div className="flex items-center gap-2 text-white font-bold text-xl">UNREAL ENGINE</div>
           <div className="flex items-center gap-2 text-white font-bold text-xl">STEAM</div>
           <div className="flex items-center gap-2 text-white font-bold text-xl">EPIC GAMES</div>
           <div className="flex items-center gap-2 text-white font-bold text-xl">UNITY</div>
        </div>
      </div>
      <TrendingGames />
      <NewsSection />
      <CTASection />
    </main>
  );
};
