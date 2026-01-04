import { Gamepad2, Twitter, Linkedin, Youtube } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[#0f0a15] border-t border-white/5 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3 text-white">
              <div className="size-6 text-primary">
                 <Gamepad2 className="w-full h-full" />
              </div>
              <h2 className="text-xl font-bold tracking-tight">NEXUS GAMING</h2>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Redefining the digital frontier with immersive experiences and next-gen technology.
            </p>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-primary hover:text-white text-gray-400 flex items-center justify-center transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          
          {/* Links 1 */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Company</h3>
            <ul className="flex flex-col gap-4 text-gray-400 text-sm">
              {['About Us', 'Careers', 'Press', 'Contact'].map((item) => (
                <li key={item}><a href="#" className="hover:text-primary transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>
          
          {/* Links 2 */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Support</h3>
            <ul className="flex flex-col gap-4 text-gray-400 text-sm">
               {['Help Center', 'Terms of Service', 'Privacy Policy', 'Community Guidelines'].map((item) => (
                <li key={item}><a href="#" className="hover:text-primary transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>
          
          {/* Newsletter */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Subscribe</h3>
            <p className="text-gray-500 text-sm mb-4">Get the latest news and updates delivered to your inbox.</p>
            <form className="flex flex-col gap-3">
              <input
                type="email"
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-gray-600"
                placeholder="Enter your email"
              />
              <button type="button" className="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-4 rounded-lg transition-colors text-sm">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">© 2026 Nexus Gaming. All rights reserved.</p>
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            System Status: <span className="text-gray-400">Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
