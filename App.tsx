
import React from 'react';
import { MotionWrapper } from './components/MotionWrapper';
import { Oracle } from './components/Oracle';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 md:px-16 py-10 mix-blend-difference">
        <div className="flex items-center gap-2 group cursor-pointer">
          {/* <svg className="w-6 h-6 text-primary fill-current" viewBox="0 0 24 24">
            <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/>
          </svg> */}
          {/* <span className="font-display text-sm tracking-widest-xl uppercase text-stone opacity-80 group-hover:opacity-100 transition-opacity">Ceremony</span> */}
          <img src="/logo.svg" alt="Ceremony Logo" className="w-24 h-auto"/>
        </div>
        <nav className="flex items-center gap-12 text-[10px] tracking-widest-xl uppercase opacity-60 hover:opacity-100 transition-opacity">
          <a href="#rituals" className="hover:text-primary transition-colors hidden md:block">Rituals</a>
          <a href="#oracle" className="hover:text-primary transition-colors hidden md:block">Oracle</a>
          <div className="flex flex-col gap-1.5 w-6 cursor-pointer">
            <div className="h-[1px] w-full bg-stone"></div>
            <div className="h-[1px] w-3/4 bg-stone ml-auto"></div>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0 scale-110">
            <div 
              className="w-full h-full bg-cover bg-center opacity-40 grayscale"
              style={{ backgroundImage: `linear-gradient(to bottom, transparent, #1a1b1c), url('https://picsum.photos/id/654/1920/1080')` }}
            />
          </div>
          
          <div className="relative z-10 text-center max-w-5xl px-8">
            <MotionWrapper direction="none">
              <p className="font-display italic text-primary tracking-widest-xl uppercase text-[10px] md:text-xs mb-10">Chapter I: The Arrival</p>
            </MotionWrapper>
            
            <MotionWrapper delay={0.3}>
              <h1 className="font-display text-6xl md:text-[10rem] leading-[0.85] tracking-tighter text-stone mb-12">
                Moments,<br/>
                <span className="italic pl-16 md:pl-32 font-light opacity-90">Unfolded.</span>
              </h1>
            </MotionWrapper>

            <MotionWrapper delay={0.6}>
              <p className="max-w-md mx-auto font-display text-lg md:text-xl opacity-60 leading-relaxed font-light mb-16">
                A digital ritual for the intentional soul. Experience the art of being present in a world that never stops moving.
              </p>
            </MotionWrapper>

            <MotionWrapper delay={0.8} direction="none">
              <button className="group relative py-4 px-12 border border-stone/10 hover:border-primary/50 transition-all duration-700 rounded-full overflow-hidden">
                <span className="relative z-10 font-display text-[10px] uppercase tracking-widest-xl">Begin the Journey</span>
                <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              </button>
            </MotionWrapper>
          </div>

          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6 opacity-20">
             <div className="h-20 w-[1px] bg-gradient-to-b from-transparent to-stone"></div>
          </div>
        </section>

        {/* Editorial Layout: Sensory Spread */}
        <section id="rituals" className="py-48 px-8 md:px-24 lg:px-48 overflow-hidden">
          <div className="grid grid-cols-12 gap-y-32">
            {/* Item 1: Large Wide */}
            <div className="col-span-12 lg:col-span-8 flex flex-col gap-12">
              <MotionWrapper direction="left">
                <div className="aspect-[16/10] bg-muted/30 overflow-hidden relative group">
                  <img 
                    src="https://picsum.photos/id/10/1200/800" 
                    className="w-full h-full object-cover grayscale opacity-80 group-hover:scale-105 transition-transform duration-[3s]"
                    alt="Sensory focus"
                  />
                  <div className="absolute inset-0 bg-charcoal/20"></div>
                </div>
              </MotionWrapper>
              <MotionWrapper delay={0.2} className="max-w-lg">
                <h3 className="font-display text-3xl mb-6">The Scent of Cedar</h3>
                <p className="font-light opacity-50 leading-relaxed">
                  Earthy notes that linger in the mind long after the ceremony ends, rooting the spirit in the tangible world. We believe in objects that command space through their mere existence.
                </p>
              </MotionWrapper>
            </div>

            {/* Item 2: Vertical Offset */}
            <div className="col-span-12 lg:col-start-10 lg:col-span-3 lg:pt-40">
              <MotionWrapper direction="up" delay={0.4}>
                <div className="aspect-[3/4] bg-muted/30 overflow-hidden mb-12">
                  <img 
                    src="https://picsum.photos/id/29/600/800" 
                    className="w-full h-full object-cover grayscale opacity-70 hover:opacity-100 transition-opacity duration-1000"
                    alt="Candlelight"
                  />
                </div>
                <h3 className="font-display text-2xl mb-4">The Silence</h3>
                <p className="font-light opacity-40 leading-relaxed text-sm">
                  A quietude that allows for the deepest connections to surface through intentional absence. In luxury, what is not said is often the most profound.
                </p>
              </MotionWrapper>
            </div>

            {/* Item 3: Typography Quote Centered */}
            <div className="col-span-12 py-32 text-center">
              <MotionWrapper>
                 <span className="font-display text-primary text-5xl opacity-40">"</span>
                 <h2 className="font-display text-4xl md:text-6xl text-stone max-w-4xl mx-auto leading-tight italic font-light px-4">
                  Design should feel expensive, calm, and future-facing. 
                  A gathering is more than a date on a calendar.
                 </h2>
                 <span className="font-display text-primary text-5xl opacity-40">"</span>
              </MotionWrapper>
            </div>
          </div>
        </section>

        {/* AI Oracle Component */}
        <section id="oracle">
           <Oracle />
        </section>

        {/* Closing: The Epilogue */}
        <section className="min-h-screen flex flex-col items-center justify-center text-center px-8 relative">
          <div className="max-w-2xl relative z-10">
            <MotionWrapper>
              <p className="font-display italic text-primary tracking-widest-xl uppercase text-xs mb-8">The Epilogue</p>
              <h2 className="font-display text-5xl md:text-[8rem] leading-[0.9] tracking-tighter mb-12">Join the Circle.</h2>
              <p className="opacity-50 text-lg mb-16 font-light max-w-md mx-auto leading-relaxed italic">
                Step into a space where time slows down. Receive invitations to our most intimate seasonal gatherings.
              </p>
            </MotionWrapper>
            
            <MotionWrapper delay={0.3}>
              <div className="flex flex-col md:flex-row gap-4 justify-center border-b border-stone/10 pb-4">
                <input 
                  type="email" 
                  placeholder="Your Essence (Email)" 
                  className="bg-transparent text-xl font-display focus:outline-none w-full md:w-80 text-stone placeholder:text-stone/20"
                />
                <button className="text-primary uppercase tracking-widest-xl text-[10px] font-bold hover:text-stone transition-colors px-4 py-2">
                  Submit
                </button>
              </div>
            </MotionWrapper>
          </div>

          <footer className="absolute bottom-12 w-full px-8 md:px-16 flex flex-col md:flex-row justify-between text-[10px] uppercase tracking-widest opacity-20 font-light">
            <div className="flex gap-8 mb-4 md:mb-0">
               <a href="#" className="hover:text-primary transition-colors">Instagram</a>
               <a href="#" className="hover:text-primary transition-colors">Journal</a>
               <a href="#" className="hover:text-primary transition-colors">Archive</a>
            </div>
            <div className="flex flex-col md:flex-row gap-4 md:gap-12">
               <p>© 2024 Ceremony Rituals</p>
               <p>Private Practice — Est. 2012</p>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
};

export default App;
