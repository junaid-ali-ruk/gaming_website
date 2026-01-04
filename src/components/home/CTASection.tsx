import { MessageSquare, UserPlus } from 'lucide-react';

export const CTASection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/10"></div>
      
      {/* Abstract Background Shapes */}
      <div className="absolute -right-20 -top-20 w-96 h-96 bg-primary/30 rounded-full blur-[100px]"></div>
      <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px]"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="bg-card-dark border border-white/10 rounded-2xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl relative overflow-hidden">
          {/* Glass effect overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent pointer-events-none"></div>
          
          <div className="max-w-xl relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Join the Community</h2>
            <p className="text-gray-300 text-lg mb-8">
              Connect with millions of players worldwide. Share your highlights, find your squad, and get exclusive rewards.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-[#5865F2] hover:bg-[#4752c4] text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 transition-colors">
                <MessageSquare className="w-5 h-5" />
                Join Discord
              </button>
              <button className="bg-transparent border border-white/20 hover:bg-white/5 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 transition-colors">
                <UserPlus className="w-5 h-5" />
                Sign Up Free
              </button>
            </div>
          </div>
          
          {/* Decorative element representing community */}
          <div className="relative w-full max-w-sm aspect-video bg-black/30 rounded-xl border border-white/5 flex items-center justify-center">
            <div className="text-center relative z-10">
              <div className="text-5xl font-bold text-white mb-1">2M+</div>
              <div className="text-primary uppercase tracking-widest text-sm font-bold">Active Players</div>
            </div>
            
            {/* Orbital rings decoration using Tailwind classes defined in CSS */}
            <div className="absolute inset-0 border border-primary/20 rounded-full scale-150 opacity-20 animate-[spin_10s_linear_infinite]"></div>
            <div className="absolute inset-0 border border-white/10 rounded-full scale-125 opacity-20 animate-[spin_15s_linear_infinite_reverse]"></div>
          </div>
        </div>
      </div>
    </section>
  );
};
