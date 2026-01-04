import { ArrowRight, PlayCircle, Star } from 'lucide-react';
import { Scene } from '../3d/Scene';
import { Link } from 'react-router-dom';
import { CardContainer, CardBody, CardItem } from '../ui/3d-card';

export const Hero = () => {
  return (
    <section className="relative w-full h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background with 3D Scene */}
      <div className="absolute inset-0 z-0 bg-background-dark">
         <Scene />
         {/* Gradients to blend 3D scene with content */}
         <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/40 to-transparent z-10 pointer-events-none"></div>
         <div className="absolute inset-0 bg-gradient-to-r from-background-dark via-transparent to-background-dark z-10 pointer-events-none"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-20 container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center pointer-events-none">
        <div className="flex flex-col gap-6 max-w-2xl pointer-events-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 w-fit backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <span className="text-primary-200 text-xs font-bold uppercase tracking-wider text-white">New Release Available</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-none tracking-tighter text-white drop-shadow-2xl">
            BEYOND <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-primary">REALITY</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl font-light leading-relaxed max-w-lg border-l-4 border-primary pl-4">
            Step into the next generation of open-world RPGs. Craft your destiny in a universe where every choice echoes through eternity.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link to="/game/cyber-odyssey" className="group relative px-8 py-4 bg-primary text-white font-bold text-lg rounded-lg overflow-hidden transition-all hover:bg-primary-dark shadow-[0_0_20px_rgba(115,17,212,0.4)] hover:shadow-[0_0_30px_rgba(115,17,212,0.6)] flex items-center gap-2">
              <span className="relative z-10 flex items-center gap-2">
                Play Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <button className="px-8 py-4 bg-[#362348] hover:bg-[#4a3061] text-white font-bold text-lg rounded-lg transition-colors border border-white/10 flex items-center gap-2">
              <PlayCircle className="w-5 h-5" />
              Watch Trailer
            </button>
          </div>
        </div>

        {/* 3D Card Visual */}
        <div className="hidden lg:flex justify-center items-center pointer-events-auto">
          <CardContainer className="inter-var">
            <CardBody className="bg-gradient-to-b from-gray-800 to-black relative group/card dark:hover:shadow-2xl dark:hover:shadow-primary/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-[400px] h-[500px] rounded-xl p-6 border">
              <CardItem
                translateZ="50"
                className="text-xl font-bold text-white dark:text-white"
              >
                Cyber Odyssey
              </CardItem>
              <CardItem
                as="p"
                translateZ="60"
                className="text-neutral-300 text-sm max-w-sm mt-2 dark:text-neutral-300"
              >
                Season 4 Live - Immerse yourself now.
              </CardItem>
              <CardItem translateZ="100" className="w-full mt-4">
                 <div className="w-full h-64 rounded-xl overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-60 z-10"></div>
                    <img 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhDdbY3BIEjblmeli81SI8nt7HYtTG5Y1JXqAMRhQMq6BDKXgUKPo2npFlUQYwTp6wJ7tYBITPw5z1Y1o87mchR-D37OZTXKD96e-t8CRHjDc89Jt-ck2bKISnuphtC_nsoPj8V6UUs8QpS9nNMv9JKyZzCeSqegzKEgaCdCa9GJ5WCiY0SOnyDdhDX3AD0B4QbQ1ctovqGRwgZ_cR3qGmhSTOCs9uKtyOWGKGjzBc1c9DSB06eyL0ldSfNDJGBgd64twEzuOTeZc" 
                      alt="Cyber Odyssey"
                      className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                    />
                 </div>
              </CardItem>
              
              <div className="flex justify-between items-center mt-10">
                <CardItem
                  translateZ={20}
                  as={Link}
                  to="/game/cyber-odyssey"
                  className="px-4 py-2 rounded-xl text-xs font-normal dark:text-white hover:text-primary transition-colors"
                >
                  View Details →
                </CardItem>
                <CardItem
                  translateZ={20}
                  as="button"
                  className="px-4 py-2 rounded-xl bg-white dark:bg-white dark:text-black text-black text-xs font-bold"
                >
                  Get Started
                </CardItem>
              </div>

               {/* Floating Badge */}
               <CardItem translateZ="80" className="absolute -right-4 top-4">
                  <div className="bg-white text-black font-bold px-4 py-2 rounded-lg shadow-lg rotate-12 flex items-center gap-1">
                    <Star className="w-4 h-4 text-primary fill-primary" />
                    4.9/5
                  </div>
               </CardItem>
            </CardBody>
          </CardContainer>
        </div>
      </div>
    </section>
  );
};