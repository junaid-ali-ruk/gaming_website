import { ArrowLeft, ArrowRight, Star, Download, ShoppingCart } from 'lucide-react';
import { useRef } from 'react';

const games = [
  {
    id: 1,
    title: "Elden Shadows",
    rating: 4.8,
    desc: "Explore a broken world and forge your path through darkness in this award-winning RPG.",
    price: "$59.99",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmoTO-P0b33H06t7a5D81It0Yrui8gPtXKYd0CiwBt7etzBvm-04IqExL-sHb_rzZN0Xt_9p5NK50JGj4crzkBPmXX6CNUa8hwggZfeZICNJi70JTI9_qbndiWKOicQr6PE9pkgO8uY6IGRh0SjeWQnU3RETcxxxlnu4lkdJlYx21q1eEMxZQ3w7Os20IJCgb1rhCGsDwzss4g4LgpotOwjmaSWF6YxtBD__vnEAgbPDL5wN0XHaYiQ56UirALAwpCjLxfUH_ifNY",
    tag: "RPG",
    tagColor: "bg-black/60",
    action: "Buy Now",
    actionIcon: ShoppingCart
  },
  {
    id: 2,
    title: "Neon Racers 2099",
    rating: 4.5,
    desc: "High-octane anti-gravity racing on procedurally generated tracks.",
    price: "Free",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAkcx3h3ttVAanVEtKhYN-kHOgV7a4Zno3jIv4_bMXXHYNrZQYoRxrzqEFXoZozAklv6mpnU_yFqhxc0eTzZr4Brvl3urX9apbwpOfvJblrC3gKM8-oHHLpDvdt0zecCa-hkolDiSie3jPGPdm3Zieyb9oluIN2mxPNJBDUOp_FSi_qNUBExcKk29fU0NWvAnIv7Vie3uurrQHbvmim_LSx-wDJ1ElOE6beMyniGKJyeCCC9PNZayOthx8NhNRI_02izqXGFjltr6I",
    tag: "Free to Play",
    tagColor: "bg-primary",
    action: "Play Now",
    actionIcon: Download
  },
  {
    id: 3,
    title: "Stellar Command",
    rating: 4.9,
    desc: "Build your empire across the stars in this massive 4X strategy game.",
    price: "$39.99",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBcrSnKN64cUnVt8_Dw91KM3eLENH5A_ikcQn72--uS1W8Do9Xszg_MVhqdTRAvbDPWsAqBDLlHbC296Dr6YXwTXCmzTgd6EdMK3fa67iX36GtIT0CxH1Yq7Q8MIZXH04pj7ohOEDW6JPUpdQTwOVl4Eyiuo3vrFT5JgHeBh-2yX4IDQjOn9v7NB2YGLJaMqXtP227JfMsFxGgQpGpZ1_Yv-Qc8JUMzvpWp4gowzCbrGH8aS-QoOcyZ6lnuXFQgt7sefqsKhet7cBw",
    tag: "Strategy",
    tagColor: "bg-black/60",
    action: "Buy Now",
    actionIcon: ShoppingCart
  }
];

export const TrendingGames = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-20 relative overflow-hidden bg-background-dark">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 -left-64 w-96 h-96 bg-primary/20 rounded-full blur-[128px] pointer-events-none"></div>
      
      <div className="container mx-auto px-6 flex flex-col gap-10 relative z-10">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-white text-4xl font-bold tracking-tight mb-2">TRENDING NOW</h2>
            <p className="text-accent text-lg">Most played games this week</p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => scroll('left')}
              className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center hover:bg-primary-dark transition-colors shadow-lg shadow-primary/25"
            >
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto hide-scrollbar gap-6 pb-10 snap-x snap-mandatory"
        >
          {games.map((game) => (
            <div key={game.id} className="min-w-[300px] md:min-w-[380px] snap-center flex flex-col rounded-2xl bg-card-dark border border-white/5 overflow-hidden group h-full hover:-translate-y-2 hover:shadow-[0_10px_30px_-10px_rgba(115,17,212,0.5)] transition-all duration-300">
              <div className="relative aspect-[16/9] overflow-hidden">
                <div className={`absolute top-3 left-3 z-10 ${game.tagColor} backdrop-blur-md px-3 py-1 rounded-md text-xs font-bold text-white border border-white/10 uppercase`}>
                  {game.tag}
                </div>
                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url('${game.image}')` }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-card-dark to-transparent opacity-80"></div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{game.title}</h3>
                  <div className="flex items-center text-yellow-400 text-xs font-bold gap-1 bg-yellow-400/10 px-2 py-1 rounded">
                    <Star className="w-3.5 h-3.5 fill-current" /> {game.rating}
                  </div>
                </div>
                <p className="text-gray-400 text-sm mb-6 line-clamp-2">{game.desc}</p>
                <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-4">
                  <span className="text-white font-bold">{game.price}</span>
                  <button className="text-primary hover:text-white text-sm font-bold uppercase tracking-wider transition-colors flex items-center gap-1 group/btn">
                    {game.action} 
                    <game.actionIcon className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
          
           {/* View All Card */}
           <div className="min-w-[300px] md:min-w-[380px] snap-center flex flex-col rounded-2xl bg-card-dark border border-white/5 overflow-hidden group h-full opacity-50 hover:opacity-100 transition-opacity cursor-pointer">
              <div className="relative h-full flex items-center justify-center bg-[#2d1e3c] min-h-[300px]">
                  <span className="text-white text-lg font-bold flex items-center gap-2">
                    View All Games <ArrowRight className="w-5 h-5" />
                  </span>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};
