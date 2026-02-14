
import React from 'react';
import { ARTISTS } from '../constants';
import { Instagram } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="pb-32 px-6">
      <section className="py-24 text-center">
        <h1 className="text-7xl md:text-9xl serif mb-8">The Lumière Story</h1>
        <p className="text-[#888888] tracking-[0.3em] text-xs uppercase font-bold max-w-2xl mx-auto leading-relaxed">
          Crafting beauty into an art form.
        </p>
      </section>

      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-40">
        <div className="space-y-8">
          <h2 className="text-5xl serif leading-tight">Founded on the belief that beauty should be <span className="italic text-[#C9A84C]">Cinematic</span>.</h2>
          <p className="text-[#888888] text-lg leading-relaxed">
            In 2012, Lumière was born out of a desire to create more than just a salon. We wanted to build a sanctuary where artistry meets luxury, and where every client is treated like the protagonist of a high-fashion editorial.
          </p>
          <div className="relative pl-12 border-l-2 border-[#C9A84C]">
            <div className="space-y-12">
              <TimelineItem year="2012" event="Founded in a boutique studio in Mumbai." />
              <TimelineItem year="2016" event="Named 'Top Artisan Salon' by Vogue India." />
              <TimelineItem year="2020" event="Launched our signature Dermal Therapy wing." />
              <TimelineItem year="2024" event="Expansion to three luxury flagship locations." />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 h-[600px]">
          <div className="bg-[#111111] overflow-hidden rounded-sm h-[80%] self-end">
            <img src="https://picsum.photos/400/600?random=50" className="w-full h-full object-cover grayscale opacity-50" alt="Salon interior" />
          </div>
          <div className="bg-[#C9A84C]/10 overflow-hidden rounded-sm h-[80%]">
            <img src="https://picsum.photos/400/600?random=51" className="w-full h-full object-cover grayscale opacity-50" alt="Salon detail" />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto mb-40 text-center">
        <h2 className="text-4xl serif mb-16">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { t: 'Craftsmanship', d: 'Meticulous attention to every single detail.' },
            { t: 'Innovation', d: 'Pioneering new techniques in color and cut.' },
            { t: 'Inclusivity', d: 'Celebrating beauty in every form and color.' },
            { t: 'Excellence', d: 'Nothing short of world-class standards.' }
          ].map((v, i) => (
            <div key={i} className="p-10 border border-[#C9A84C]/10 hover:border-[#C9A84C] transition-all group">
              <h4 className="text-2xl serif mb-4 group-hover:text-[#C9A84C] transition-colors">{v.t}</h4>
              <p className="text-[#888888] text-sm">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto mb-40">
        <h2 className="text-4xl serif text-center mb-16">The Artists</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {ARTISTS.map(artist => (
            <div key={artist.id} className="group overflow-hidden">
              <div className="aspect-[3/4] overflow-hidden mb-6 bg-[#111111]">
                <img src={artist.image} alt={artist.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 opacity-80 group-hover:opacity-100" />
              </div>
              <h4 className="text-2xl serif mb-1">{artist.name}</h4>
              <p className="text-[#C9A84C] text-[10px] tracking-[0.2em] font-bold uppercase mb-4">{artist.role}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {artist.specialty.split('&').map((s, i) => (
                  <span key={i} className="px-3 py-1 bg-[#FAFAF8]/5 text-[#888888] text-[10px] tracking-wider uppercase border border-[#FAFAF8]/10">{s.trim()}</span>
                ))}
              </div>
              <a href="#" className="text-[#FAFAF8]/30 hover:text-[#C9A84C] transition-colors"><Instagram size={20} /></a>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-[#C9A84C] text-[#0A0A0A] text-center w-[110vw] -ml-[5vw]">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-4xl md:text-6xl serif italic leading-tight">
            "Beauty is not an accident. It is a calculated act of artisan rebellion against the mundane."
          </p>
          <p className="mt-8 text-xs tracking-[0.4em] font-bold uppercase">— Julian Vane, Founder</p>
        </div>
      </section>
    </div>
  );
};

const TimelineItem: React.FC<{ year: string; event: string }> = ({ year, event }) => (
  <div className="relative">
    <div className="absolute -left-[54px] top-2 w-3 h-3 bg-[#C9A84C] rounded-full"></div>
    <span className="text-[#C9A84C] font-bold tracking-[0.2em] text-xs uppercase">{year}</span>
    <p className="text-[#FAFAF8] mt-2 font-medium">{event}</p>
  </div>
);

export default AboutPage;
