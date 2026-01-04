import { ArrowRight } from 'lucide-react';

export const NewsSection = () => {
  return (
    <section className="py-20 bg-[#130c1a]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-white text-4xl font-bold tracking-tight mb-2">LATEST INTEL</h2>
            <p className="text-accent text-lg">Updates directly from the developers</p>
          </div>
          <a href="#" className="text-primary hover:text-white font-bold uppercase text-sm tracking-wider flex items-center gap-2 transition-colors">
            View Archive <ArrowRight className="w-5 h-5" />
          </a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Main Featured Article */}
          <div className="md:col-span-2 relative group rounded-2xl overflow-hidden min-h-[400px] cursor-pointer">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAu8XmzHYwImCTnH96MCiKElwUZN2OZCZFsJFmcUZh9QMv9frqPUAGwIy5RXOymRZcPHqMP2EjZOJbcQPGx3nyV2HEu6z4UPuFZkWDiagIJH-bdNf5QYVUR2tgUDZ_LA4LAo_79f-hvrCLbR61x8mLV-hX0nAqlbv7bLYpu0Ku3uzPfK5qfok7bQFow1WhZZNbJ8ojd94kJ5tD35TalyuV-VleHll4JsBSvznc7MjnLLtXgz16DTfDhcjna26_EHfM7Mmm52dQGgiE')" }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/50 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8 w-full">
              <div className="flex items-center gap-3 mb-3">
                <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded">ESPORTS</span>
                <span className="text-gray-300 text-sm">Oct 24, 2026</span>
              </div>
              <h3 className="text-3xl font-bold text-white mb-3 leading-tight group-hover:text-primary-300 transition-colors">
                World Championship Finals: Team Nexus takes the trophy
              </h3>
              <p className="text-gray-300 mb-6 max-w-xl line-clamp-2">
                A breakdown of the stunning plays and strategy that led to the biggest upset in gaming history.
              </p>
              <span className="text-white font-bold border-b-2 border-primary pb-1">Read Full Story</span>
            </div>
          </div>

          {/* Side Articles Column */}
          <div className="flex flex-col gap-8">
            <div className="flex-1 flex flex-col justify-center border-b border-white/10 pb-6 group cursor-pointer hover:bg-white/5 p-4 rounded-lg transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-primary text-xs font-bold uppercase tracking-wider">Patch Notes</span>
                <span className="text-gray-500 text-xs">2 hours ago</span>
              </div>
              <h4 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                Update 4.2.0: Balance Changes & New Maps
              </h4>
              <p className="text-gray-400 text-sm line-clamp-2">
                Detailed list of weapon adjustments and the introduction of the 'Neon City' map rotation.
              </p>
            </div>

            <div className="flex-1 flex flex-col justify-center border-b border-white/10 pb-6 group cursor-pointer hover:bg-white/5 p-4 rounded-lg transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-primary text-xs font-bold uppercase tracking-wider">Community</span>
                <span className="text-gray-500 text-xs">Yesterday</span>
              </div>
              <h4 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                Developer Q&A: The Future of Matchmaking
              </h4>
              <p className="text-gray-400 text-sm line-clamp-2">
                We sit down with the lead engineer to discuss upcoming changes to the ranking system.
              </p>
            </div>

            <div className="flex-1 flex flex-col justify-center group cursor-pointer hover:bg-white/5 p-4 rounded-lg transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-primary text-xs font-bold uppercase tracking-wider">Store</span>
                <span className="text-gray-500 text-xs">2 days ago</span>
              </div>
              <h4 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                Summer Sale is Live! Up to 80% Off
              </h4>
              <p className="text-gray-400 text-sm line-clamp-2">
                Grab the hottest titles of the year at a fraction of the price for a limited time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
