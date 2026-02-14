
import React from 'react';
// Added Quote to the lucide-react imports
import { Star, ArrowRight, ShieldCheck, Sparkles, Award, Users, Quote } from 'lucide-react';
import { Page } from '../types';
import { CATEGORIES } from '../constants';

interface LandingPageProps {
  setPage: (page: Page) => void;
  onBook: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ setPage, onBook }) => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center px-6 overflow-hidden">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
          style={{ backgroundImage: 'linear-gradient(#C9A84C 1px, transparent 1px), linear-gradient(90deg, #C9A84C 1px, transparent 1px)', backgroundSize: '100px 100px' }}>
        </div>
        
        <div className="relative text-center max-w-5xl">
          <p className="text-[#C9A84C] tracking-[0.4em] text-xs mb-8 animate-pulse font-bold">ESTD. 2012 — THE PINNACLE OF BEAUTY</p>
          <h1 className="text-6xl md:text-9xl serif leading-[0.9] flex flex-col">
            <span className="animate-in fade-in slide-in-from-bottom duration-700">MODERN</span>
            <span className="italic text-[#C9A84C] animate-in fade-in slide-in-from-bottom duration-1000">Artisan</span>
            <span className="text-outline uppercase animate-in fade-in slide-in-from-bottom duration-1000 delay-300">Couture</span>
          </h1>
          
          <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-8">
            <button 
              onClick={onBook}
              className="px-12 py-5 bg-[#C9A84C] text-[#0A0A0A] font-bold text-sm tracking-[0.2em] hover:scale-105 transition-transform glow-gold"
            >
              BOOK YOUR TRANSFORMATION
            </button>
            <button 
              onClick={() => setPage('services')}
              className="px-12 py-5 border border-[#C9A84C] text-[#C9A84C] font-bold text-sm tracking-[0.2em] hover:bg-[#C9A84C]/10 transition-colors"
            >
              VIEW SERVICES
            </button>
          </div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-wrap justify-center gap-8 md:gap-20 w-full px-6">
          <Stat value="12+" label="YEARS" />
          <Stat value="5000+" label="CLIENTS" />
          <Stat value="48" label="AWARDS" />
          <Stat value="08" label="ARTISTS" />
        </div>
      </section>

      {/* Marquee Section */}
      <div className="bg-[#C9A84C] py-4 transform -rotate-1 w-[110%] -ml-[5%] overflow-hidden whitespace-nowrap">
        <div className="flex animate-[marquee_20s_linear_infinite] gap-10">
          {[1,2,3,4,5,6].map(i => (
            <span key={i} className="text-[#0A0A0A] text-xl font-bold tracking-[0.3em] serif">
              HAIR CUTTING • BRIDAL COUTURE • SKINCARE ARTISTRY • MASTER COLORISTS •
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

      {/* Why Choose Us */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl serif mb-6">The Lumière Standard</h2>
          <div className="h-1 w-24 bg-[#C9A84C] mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <ReasonCard icon={<Sparkles />} title="Artisan Excellence" desc="Every stroke and cut is an act of pure artistic expression." />
          <ReasonCard icon={<ShieldCheck />} title="Elite Products" desc="We use only the world's most premium sustainable formulas." />
          <ReasonCard icon={<Users />} title="Expert Artists" desc="Certified master stylists with decades of global experience." />
          <ReasonCard icon={<Award />} title="Award Winning" desc="Consistently voted Mumbai's #1 luxury salon experience." />
        </div>
      </section>

      {/* Featured Services Preview */}
      <section className="py-32 bg-[#FAFAF8]/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
            <h2 className="text-5xl md:text-7xl serif max-w-xl">Curated Experiences for the Discerning</h2>
            <button 
              onClick={() => setPage('services')}
              className="text-[#C9A84C] flex items-center gap-4 group text-lg tracking-widest font-bold"
            >
              EXPLORE ALL <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CATEGORIES.slice(0, 3).map((cat) => (
              <div key={cat.id} className="group relative border border-[#C9A84C]/20 p-12 hover:border-[#C9A84C] transition-all overflow-hidden bg-[#0A0A0A]">
                <div className="absolute top-0 right-0 w-24 h-24 opacity-5 group-hover:opacity-20 transition-opacity">
                  <span className="text-9xl">{cat.icon}</span>
                </div>
                <h3 className="text-3xl serif mb-4">{cat.name}</h3>
                <p className="text-[#888888] mb-8 leading-relaxed">{cat.description}</p>
                <p className="text-[#C9A84C] font-bold tracking-widest mb-10">{cat.priceRange}</p>
                <button 
                  onClick={() => setPage('services')}
                  className="w-full py-4 border border-[#C9A84C]/50 text-[#C9A84C] group-hover:bg-[#C9A84C] group-hover:text-[#0A0A0A] transition-all text-xs tracking-widest font-bold"
                >
                  VIEW CATEGORY
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <TestimonialCard name="Aisha Sharma" role="Fashion Designer" quote="Lumière isn't a salon, it's a sanctuary. My bridal experience was beyond cinematic." rating={5} />
          <TestimonialCard name="Rohan Mehta" role="Creative Director" quote="The attention to detail in their cutting technique is unparalleled in the country." rating={5} />
          <TestimonialCard name="Elena D'Souza" role="Professional Model" quote="I trust nobody else with my global color. They are true scientists of beauty." rating={5} />
        </div>
      </section>

      {/* Gallery */}
      <section className="py-32 px-6">
        <h2 className="text-3xl tracking-[0.5em] serif text-center mb-16 opacity-50 uppercase">As Seen on Lumière</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-[1600px] mx-auto">
          {[1,2,3,4,5,6,7,8].map(i => (
            <div key={i} className="aspect-[3/4] overflow-hidden group relative bg-[#1A1A1A]">
              <img src={`https://picsum.photos/600/800?random=${i+10}`} alt="Salon work" className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 opacity-60 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] to-transparent opacity-0 group-hover:opacity-70 transition-opacity flex items-end p-8">
                <div>
                  <p className="text-[#C9A84C] text-xs font-bold tracking-widest mb-2">ARTISAN: JULIAN V.</p>
                  <p className="serif text-xl">Winter Gloom Balayage</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-40 bg-center bg-cover relative" style={{backgroundImage: 'url(https://picsum.photos/1920/1080?random=100)'}}>
        <div className="absolute inset-0 bg-[#0A0A0A]/80 flex items-center justify-center">
          <div className="text-center px-6">
            <h2 className="text-6xl md:text-8xl serif mb-12 max-w-4xl leading-tight">Book Your <span className="italic text-[#C9A84C]">Transformation</span> Today</h2>
            <button 
              onClick={onBook}
              className="px-16 py-6 bg-[#C9A84C] text-[#0A0A0A] text-lg font-bold tracking-[0.3em] glow-gold hover:scale-110 transition-transform"
            >
              SECURE APPOINTMENT
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

const Stat: React.FC<{ value: string; label: string }> = ({ value, label }) => (
  <div className="text-center">
    <div className="text-3xl md:text-4xl serif text-[#C9A84C] mb-1">{value}</div>
    <div className="text-[10px] tracking-[0.3em] text-[#888888] font-bold">{label}</div>
  </div>
);

const ReasonCard: React.FC<{ icon: React.ReactNode; title: string; desc: string }> = ({ icon, title, desc }) => (
  <div className="text-center group hover:-translate-y-4 transition-transform">
    <div className="w-16 h-16 border border-[#C9A84C]/30 text-[#C9A84C] mx-auto flex items-center justify-center mb-8 rounded-full group-hover:bg-[#C9A84C] group-hover:text-[#0A0A0A] transition-colors">
      {React.cloneElement(icon as React.ReactElement, { size: 28 })}
    </div>
    <h4 className="text-2xl serif mb-4">{title}</h4>
    <p className="text-[#888888] text-sm leading-relaxed">{desc}</p>
  </div>
);

const TestimonialCard: React.FC<{ name: string; role: string; quote: string; rating: number }> = ({ name, role, quote, rating }) => (
  <div className="bg-[#111111] p-12 border-l-2 border-[#C9A84C]/30 relative">
    <Quote className="absolute top-8 right-8 text-[#C9A84C]/10" size={64} />
    <div className="flex gap-1 mb-8">
      {[...Array(rating)].map((_, i) => <Star key={i} size={14} className="fill-[#C9A84C] text-[#C9A84C]" />)}
    </div>
    <p className="text-xl italic serif mb-10 leading-relaxed text-[#FAFAF8]">"{quote}"</p>
    <div>
      <h5 className="font-bold tracking-widest text-xs mb-1 text-[#C9A84C]">{name}</h5>
      <p className="text-[10px] tracking-[0.2em] text-[#888888]">{role}</p>
    </div>
  </div>
);

export default LandingPage;
