import { GameHero } from '../components/details/GameHero';
import { GameContent } from '../components/details/GameContent';
import { GameSidebar } from '../components/details/GameSidebar';

export const GameDetails = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden pt-0">
      <GameHero />
      
      {/* Main Content Area */}
      <div className="relative z-20 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row gap-12">
        <GameContent />
        <GameSidebar />
      </div>

      {/* Similar Games */}
      <div className="w-full bg-[#130c1a] border-t border-white/5 py-12">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white mb-8">More Like This</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
             {/* Map a few dummy games */}
             {[
               { title: "Shadow Protocol", price: "$39.99", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD__iwkTW5UrluToKbPSTqUfvzLPc68JPjzG9usTD8xdsYVsejs4uS2s5UoPYlGQN9VtzIiKI3tEU2OzL7VpO-obbXfP7HxCAN8SxyXMubeLojx-jTmr0qI_WPST7QnDFI8nFKXDn3aiIoNFFBKGR3BNg1I5q_-Lhr7YJsZtXtoVjgRVx2eda11N-pcprl6a_IYvi1If4V6r8TyK25IrfUfK7D7lmiEmmJttRTtjtiXxNz3KpUGuYOIB1DKFTgZT12jCqNqmvaHTNQ" },
               { title: "Star Void", price: "$49.99", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDqJd7xXRf5rsjkuVIPMwPpSybNT_9GOUNLg3atVK1A7FRBz_LV9bDFgd2jFqKyh8HYhZCs_m8I4Q4yOvo_mmjK7Rc_rzencZ_bKvqPmy_GkBqSA5vlQWiNDd2TvjjwxcoOEwfQKyG2F7eFOM2OeAOal7P3_RazqGjPR4Yv8Rtuiac1IESRxrkEyp6m9ikrYdYKhBcrWTOMExTd6Hx1JZmtdwnb9ZAe36Zenh2a_ZEwZ_kbXdcN0N8NA3bFtwnMKXvGPq13hBxwGD4" },
               { title: "Pixel Raiders", price: "$15.99", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDFHLgETakGLBWq3xnBlIhMDKwL6FRbDQwBLFkK6bCWlkkH3h1kUrmJyn8CJOS_HONEfE6CqkdRhn2wHJzF-zOvJaWUuh_CW4l7KoYfqwm-bdNHwip9M8rvJ4xRVboZUoHq6dnU4lPzZJH9HCtNvdGbSdnBUxTBGXH29EVYOY40HgeVc1BrE8L-juRWE8EIgOKZ7ANdQ2SwLwiNaXLOEr_i389KMNOLD4jTGtx-v9jcFHHFWMVSKL_mN8Bsu0D5xzcSbqHHIgffj-4" },
               { title: "Dust & Echoes", price: "$29.99", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA6EpjPBBPefYHU7tuSwBs-jOCxoaDJac5R2vw3FKBWHDZ7RKms_RjFujL5FMp1C4hPAEGQlK5HQ9KxQQyyo6daRewRyW5JPFX2IZKN65OHEC5i9rEDYYn667cWhMSBqx8zjSBdhhTSqQTxxMHU-xAs3IoxR3_RHNSDQT2lIwLoDBjroCRmo8ww3C4WXRxYQLS-keLh7P1PHJ8yrXraND4FyQwJbqaWYSBGSHy1EbX9DWVqtt0xAQUwkLfDB9lM_xPztN5zwhjWaxc" },
               { title: "Network: Zero", price: "$14.99", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBwfqHDIT3hqkzyna3LIhYhHKhrinPMRLkBSwvc3c96FEQLwtdOeV6fgJcZ2fK54vYtXRIyy7_PmGeiiJgKmcbC_flDVyaM1_i3cpLnOMD5FV6HxsjSvvoIhV2VymKPs3vLVHyT4hC1GJ1zJWoBVFoLhHUEyvfgkt-bCm5KLAe_7RPFvlifSbvDNaujQCLIlaO4vdQ47krfkpsN19k_YccdTawH6griRSLaQQF9o7e_dJoVfuG83aCf6hv5Bd-FuBMvKHhzTzdQu_A" }
             ].map((game, i) => (
                <div key={i} className="group cursor-pointer">
                  <div className="relative aspect-[3/4] rounded-lg overflow-hidden mb-3">
                    <div 
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                      style={{ backgroundImage: `url('${game.img}')` }}
                    ></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                      <button className="w-full py-2 bg-white text-black font-bold text-sm rounded hover:bg-gray-200">View Details</button>
                    </div>
                  </div>
                  <h3 className="text-white font-medium text-sm truncate group-hover:text-primary transition-colors">{game.title}</h3>
                  <p className="text-accent text-xs">{game.price}</p>
                </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};
