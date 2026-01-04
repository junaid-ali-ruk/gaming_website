import { Image as ImageIcon, Globe, Cpu, Users, Gamepad2, Plus } from 'lucide-react';

export const GameContent = () => {
  return (
    <div className="flex-1 flex flex-col gap-16">
      {/* Media Gallery */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <ImageIcon className="text-primary w-6 h-6" />
            Media Gallery
          </h2>
          <a href="#" className="text-primary hover:text-white text-sm font-medium transition-colors">View All</a>
        </div>
        <div className="grid grid-cols-4 gap-4 h-96">
          <div className="col-span-3 row-span-2 relative group rounded-xl overflow-hidden cursor-pointer border border-white/5">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCz9MR-kQE00iBsTYL4WA_IXZw8qHRu2ah9E4MePNvuu5ArlavGCNGX-QMLTqmAfiUqVMI24txQWFH_SxEz6OAMmUFbY_8gZfEZfvT8P-KrhWS_doCmPOTjJp7lWkvqLU9zUFS6ab2_zATCwMFSScJvvvX9AAnue5E2A-i-uoDrLupLTZ2QLshO4LxbL1B2T-8tZdONrUKXEZIwp7G5evi_qUmBSE-3xY45ReasWNDWFJGaEF2fFkHJegey208fp3-geBoKu-HCffQ')" }}
            ></div>
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
            <div className="absolute bottom-4 left-4">
              <span className="bg-black/60 backdrop-blur-md text-white text-xs px-2 py-1 rounded">Gameplay</span>
            </div>
          </div>
          <div className="col-span-1 row-span-1 relative group rounded-xl overflow-hidden cursor-pointer border border-white/5">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB_SGk_KzGx77KTbRezAFo7qNhUM5IbHxyIOl8tudVyUKc4cU0NGmw0tLXb5B97ETZHAUljbR_txCCWKqPkSDLdQutPMo8u8y1HzqOcHOu3Q0Hv-UO1w6jSP4mA1Rsm5o0Xdl_i9nscnvVlXBz5CbkTp9K0CQ1uOgk-ieOz_FG-cjeH70OFQCeP0Yqppey2Ps1NhHa7DMvpcnuF9JsLxwBIBKLZBQ20v3glIyBHGP61BGNOFABBeXLtYoMB3_1_oatrSzsHheeCUAA')" }}
            ></div>
          </div>
          <div className="col-span-1 row-span-1 relative group rounded-xl overflow-hidden cursor-pointer border border-white/5">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD7D9sQQ_RHZ3ni7SkX3KkM-xRBUImwY6xUL9Ik8crGgVD7hwaulDKU-Dx3KtKqm_KaNZVkPNzZrjBPgqkHTICKO7-g-dinzrGcXa_rrbq5_BQCZjHx4nFxDztPXkSrx__fVoOWMnlMBGzl3Yp7WHI37ZIvUYq9bHHicuMU0w83zLLJGTfw3KFNL6k1STQn_UvbpPx_h1XY-NN01snAku538GrXA3PjAN-zIhLIg2YCU2-5UbImCrJmiPWw3pUQU9q5USusX-ErtwA')" }}
            ></div>
             <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Plus className="text-white w-8 h-8" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <Gamepad2 className="text-primary w-6 h-6" />
          Game Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-panel p-6 rounded-xl hover:bg-white/5 transition-colors">
            <div className="size-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary mb-4">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Massive Open World</h3>
            <p className="text-accent text-sm leading-relaxed">Explore 6 distinct districts, from the corporate glass towers to the underground slums. No loading screens.</p>
          </div>
          <div className="glass-panel p-6 rounded-xl hover:bg-white/5 transition-colors">
            <div className="size-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary mb-4">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Deep Cyberware</h3>
            <p className="text-accent text-sm leading-relaxed">Customize your body with military-grade tech. Enhance reflexes, hack enemies, or transform your arms into blades.</p>
          </div>
          <div className="glass-panel p-6 rounded-xl hover:bg-white/5 transition-colors">
            <div className="size-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary mb-4">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Living City</h3>
            <p className="text-accent text-sm leading-relaxed">NPCs have daily routines. Your choices ripple through the city, affecting factions and the economy dynamically.</p>
          </div>
          <div className="glass-panel p-6 rounded-xl hover:bg-white/5 transition-colors">
            <div className="size-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary mb-4">
              <Gamepad2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Tactical Combat</h3>
            <p className="text-accent text-sm leading-relaxed">Approach missions your way. Go in guns blazing, use stealth and hacking, or talk your way out of trouble.</p>
          </div>
        </div>
      </section>

      {/* System Requirements */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <Cpu className="text-primary w-6 h-6" />
          System Requirements
        </h2>
        <div className="bg-[#261735] rounded-xl border border-white/5 overflow-hidden">
          <div className="flex border-b border-white/5">
            <button className="flex-1 py-4 text-sm font-bold text-white border-b-2 border-primary bg-white/5">Recommended</button>
            <button className="flex-1 py-4 text-sm font-bold text-accent hover:text-white transition-colors">Minimum</button>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
            <div>
              <p className="text-xs text-accent uppercase tracking-wider mb-1">OS</p>
              <p className="text-white font-medium">Windows 10 / 11 (64-bit)</p>
            </div>
            <div>
              <p className="text-xs text-accent uppercase tracking-wider mb-1">Processor</p>
              <p className="text-white font-medium">Intel Core i7-12700K or AMD Ryzen 7 7800X</p>
            </div>
            <div>
              <p className="text-xs text-accent uppercase tracking-wider mb-1">Memory</p>
              <div className="flex items-center gap-2">
                <p className="text-white font-medium">32 GB RAM</p>
                <div className="flex-1 h-1.5 bg-white/10 rounded-full max-w-[100px] overflow-hidden">
                  <div className="h-full bg-primary w-3/4"></div>
                </div>
              </div>
            </div>
            <div>
              <p className="text-xs text-accent uppercase tracking-wider mb-1">Graphics</p>
              <p className="text-white font-medium">NVIDIA RTX 4070 or AMD Radeon RX 7800 XT</p>
            </div>
            <div>
              <p className="text-xs text-accent uppercase tracking-wider mb-1">DirectX</p>
              <p className="text-white font-medium">Version 12</p>
            </div>
            <div>
              <p className="text-xs text-accent uppercase tracking-wider mb-1">Storage</p>
              <p className="text-white font-medium">100 GB available space (SSD required)</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
