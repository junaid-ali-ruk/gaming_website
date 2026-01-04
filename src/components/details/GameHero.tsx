import { ShoppingCart, Play, Heart, Star } from 'lucide-react';

export const GameHero = () => {
  return (
    <div className="relative min-h-[85vh] w-full flex items-end pb-20 pt-32 lg:pt-0 overflow-hidden">
      {/* Background Image/Video Placeholder */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuApLqa1Zl9nkOL_qUb1qA5WzxvS1pV3HpJ9-AOyZ9MThnSz8jBYKsjS2yyUOl3q9NntQsYfEn2tYIgYXJrpYkKnQG3B_l4N-OKiMmdDiw1S3Wxozj6sh4T16M0cT_7UhgiK53s-JRSHIN-Izp8oFX5lI6ORi1q8nWxYZzz7GJJ7Kik3Y1eAGMMDw464qJTNzAES3F8Ny2is13LoLldMo11oCRcPZ1AMPV88vpQLhjdGADyS5MW5fbyr5addi2QCiF_2yjkI8aPtGnM')" }}
        ></div>
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-background-dark/90 via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-end gap-12">
        <div className="flex-1 space-y-6 max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-primary/20 text-primary border border-primary/30 rounded text-xs font-bold uppercase tracking-wider">RPG</span>
            <span className="px-3 py-1 bg-white/10 text-white/80 border border-white/10 rounded text-xs font-bold uppercase tracking-wider">Open World</span>
            <span className="px-3 py-1 bg-white/10 text-white/80 border border-white/10 rounded text-xs font-bold uppercase tracking-wider">Cyberpunk</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tighter uppercase drop-shadow-2xl">
            Cyber<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">Odyssey</span> 2077
          </h1>
          <p className="text-lg md:text-xl text-gray-300 font-light max-w-xl leading-relaxed">
            Immerse yourself in the neon-drenched streets of Neo-Tokyo. Modify your body, hack the mainframe, and survive the corporate wars in the most anticipated RPG of the decade.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button className="group flex items-center justify-center gap-2 h-14 px-8 bg-primary hover:bg-primary/90 text-white rounded-lg font-bold text-lg transition-all shadow-[0_0_20px_rgba(115,17,212,0.5)] hover:shadow-[0_0_30px_rgba(115,17,212,0.7)]">
              <ShoppingCart className="w-5 h-5 fill-white" />
              <span>Buy Now $59.99</span>
            </button>
            <button className="flex items-center justify-center gap-2 h-14 px-8 bg-white/10 hover:bg-white/20 text-white border border-white/10 rounded-lg font-bold text-lg transition-all backdrop-blur-sm">
              <Play className="w-5 h-5 fill-white" />
              <span>Watch Trailer</span>
            </button>
            <button className="flex items-center justify-center size-14 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-lg transition-all backdrop-blur-sm" title="Add to Wishlist">
              <Heart className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Circular Rating Widget */}
        <div className="hidden lg:flex flex-col items-center gap-4 animate-fade-in-up">
          <div className="relative size-32 flex items-center justify-center">
            <svg className="size-full -rotate-90" viewBox="0 0 36 36">
              <path className="text-[#362348]" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3"></path>
              <path className="text-primary drop-shadow-[0_0_10px_rgba(115,17,212,0.8)]" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="92, 100" strokeWidth="3"></path>
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-4xl font-black text-white">92</span>
              <span className="text-[10px] uppercase tracking-widest text-accent">Metascore</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-accent bg-[#362348]/50 px-4 py-2 rounded-full border border-white/5">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="text-white font-bold">4.8</span>
            <span>(12k Reviews)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
