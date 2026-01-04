import { ChevronDown, Gift, PlusCircle, Monitor, Gamepad } from 'lucide-react';

export const GameSidebar = () => {
  return (
    <div className="w-full lg:w-[360px] flex flex-col gap-6 shrink-0">
      {/* Game Info Card */}
      <div className="glass-panel p-6 rounded-xl flex flex-col gap-4 sticky top-24">
        <div className="w-full aspect-video rounded-lg overflow-hidden relative mb-2">
          <img 
            alt="Game Logo" 
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCop-__MwwQ_q8bqYaNHoePWXUeqwa5fXwnpZWaz08MR_6XnbqT4toE2XRLm87DlXlkQvsZUcsVKeLOWABSW2Adfp4l5FbCAu36UUzKLcMfmudjh5-6mm9pUXO7ZNylYgHrTpDV6gaYq7qzAhpOTgMJ5RXtr7h7LMW-h24rLmXXDFhugJszaCOgECMAf_8N2d7MokAZbfSfKt4RwbG9lOS7J7G-RFaOQxlLToCIOoKsHewyHfyXbmE-gOc4vilfOJwEBd-WTrbZf0I" 
          />
          <div className="absolute top-2 right-2 bg-black/80 text-white text-xs font-bold px-2 py-1 rounded">Base Game</div>
        </div>
        <div className="space-y-4">
          <div className="flex justify-between items-center border-b border-white/10 pb-3">
            <span className="text-accent text-sm">Release Date</span>
            <span className="text-white font-medium text-sm">Nov 15, 2026</span>
          </div>
          <div className="flex justify-between items-center border-b border-white/10 pb-3">
            <span className="text-accent text-sm">Developer</span>
            <a href="#" className="text-primary hover:text-white font-medium text-sm transition-colors">Neon Studios</a>
          </div>
          <div className="flex justify-between items-center border-b border-white/10 pb-3">
            <span className="text-accent text-sm">Publisher</span>
            <span className="text-white font-medium text-sm">Global Interactive</span>
          </div>
          <div className="flex justify-between items-center pb-1">
            <span className="text-accent text-sm">Platforms</span>
            <div className="flex gap-2 text-white/80">
                <Monitor className="w-5 h-5" />
                <Gamepad className="w-5 h-5" />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 mt-2">
          <div className="flex items-center gap-2">
            <div className="flex-1 h-12 bg-[#2d1b3e] rounded border border-white/10 flex items-center justify-between px-3 cursor-pointer hover:border-primary/50 transition-colors">
              <span className="text-white font-bold text-sm">Standard Edition</span>
              <ChevronDown className="text-accent w-4 h-4" />
            </div>
            <div className="h-12 bg-[#2d1b3e] rounded border border-white/10 flex items-center justify-center px-4 font-bold text-white">
              $59.99
            </div>
          </div>
          <button className="w-full py-3 bg-primary hover:bg-primary/90 text-white font-bold rounded shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2">
            Add to Cart
          </button>
          <button className="w-full py-3 bg-white/5 hover:bg-white/10 text-white font-medium rounded border border-white/10 transition-all flex items-center justify-center gap-2">
            <Gift className="w-4 h-4" />
            Gift this Game
          </button>
        </div>
        <div className="mt-2 text-xs text-accent text-center">
          <p>30-day money back guarantee</p>
          <p>Secure payment processed by GameWorld</p>
        </div>
      </div>

      {/* DLCs / Addons */}
      <div className="rounded-xl bg-[#261735] border border-white/5 p-5">
        <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">DLC & Add-ons</h3>
        <div className="flex flex-col gap-3">
          <a href="#" className="flex gap-3 group">
            <div 
              className="w-16 h-16 rounded bg-cover bg-center shrink-0" 
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDAFGjtDblTi5SkyOGnGCeRg6fgsh70d52Tf5z7AY5HccRyRftgGxjOI8U9fyXcUtThDAzEUjz78VqjUCpq3M--o4urilw5pJiPhzguX0dX7MR5xHeZ9sCyI6ezmOdV0QKfeRYku_hl09Q1yGuRv3etSXxtfhh9wdgg62MuvARXywq5lhTDwmhkoDSrmyud5j7hFVhRBpCYnNdmy2NCnR2xwsLA_gHAqbF5dufM3vK06SDeMcjiDRHCoyWVJSxJ7_1H8QZ8mVRnHqg')" }}
            ></div>
            <div className="flex flex-col justify-center">
              <span className="text-white text-sm font-medium group-hover:text-primary transition-colors">Neon Nights Pack</span>
              <span className="text-accent text-xs">$9.99</span>
            </div>
            <div className="ml-auto flex items-center">
               <PlusCircle className="text-white/20 group-hover:text-primary w-6 h-6" />
            </div>
          </a>
          <div className="h-px bg-white/5 w-full"></div>
          <a href="#" className="flex gap-3 group">
            <div 
               className="w-16 h-16 rounded bg-cover bg-center shrink-0"
               style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCeC9XXnn5DLVaYhECFlNC2lUY21oe50MzikseVPkeBwpiry6ctyyT4a9jDkzLqrBb74iqThnf4hAYqtLqp2-U1pDlJjMDVNN6K4a-S2XH2mCsFkpDNsGyLgyeZFY7j9Q85AjqELqa44AF70zs_fZ34lwa35uXGqQkuOqkfkPp-38VbOpCvM0J53N7eFl5yTNniubrL_Y_73IEjlnN-LkcK_PyDUXCvkp_jv64ZEiCUhzjpgk58vLO_MtrTxFwWkCiBlK7gy4eaQIQ')" }}
            ></div>
            <div className="flex flex-col justify-center">
              <span className="text-white text-sm font-medium group-hover:text-primary transition-colors">Cyber-Armory</span>
              <span className="text-accent text-xs">$4.99</span>
            </div>
            <div className="ml-auto flex items-center">
               <PlusCircle className="text-white/20 group-hover:text-primary w-6 h-6" />
            </div>
          </a>
        </div>
      </div>
      
      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {['Singleplayer', 'Atmospheric', 'Sci-fi', 'Great Soundtrack', 'Story Rich', 'Action'].map(tag => (
           <a key={tag} href="#" className="px-3 py-1 bg-[#362348] hover:bg-primary/30 text-xs text-white/80 rounded-full transition-colors">{tag}</a>
        ))}
      </div>
    </div>
  );
};
