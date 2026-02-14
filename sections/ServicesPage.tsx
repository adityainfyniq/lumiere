
import React from 'react';
import { CATEGORIES } from '../constants';

interface ServicesPageProps {
  onBook: () => void;
}

const ServicesPage: React.FC<ServicesPageProps> = ({ onBook }) => {
  return (
    <div className="pb-32">
      <section className="py-24 px-6 text-center">
        <h1 className="text-7xl md:text-9xl serif mb-8">Service Menu</h1>
        <p className="text-[#888888] tracking-[0.3em] text-xs uppercase font-bold max-w-2xl mx-auto leading-relaxed">
          Crafted experiences tailored for excellence. All services include a premium consultation and signature refreshment.
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-6 space-y-40">
        {CATEGORIES.map((category) => (
          <section key={category.id} id={category.id} className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit">
              <div className="text-8xl opacity-10 mb-8">{category.icon}</div>
              <h2 className="text-5xl serif mb-6">{category.name}</h2>
              <p className="text-[#888888] text-lg leading-relaxed mb-10">
                {category.description}
              </p>
              <div className="p-6 bg-[#C9A84C]/5 border-l-2 border-[#C9A84C]">
                <p className="text-[#C9A84C] text-xs tracking-[0.2em] font-bold mb-2 uppercase">Starting From</p>
                <p className="text-3xl serif">{category.priceRange.split('-')[0]}</p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="overflow-hidden border border-[#C9A84C]/10 rounded-sm">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-[#111111] border-b border-[#C9A84C]/10">
                      <th className="p-8 text-[#C9A84C] text-xs tracking-[0.2em] font-bold uppercase">Service Details</th>
                      <th className="p-8 text-[#C9A84C] text-xs tracking-[0.2em] font-bold uppercase">Duration</th>
                      <th className="p-8 text-[#C9A84C] text-xs tracking-[0.2em] font-bold uppercase text-right">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {category.services.map((service) => (
                      <tr key={service.id} className="group hover:bg-[#C9A84C]/5 transition-colors border-b border-[#C9A84C]/5 last:border-0">
                        <td className="p-8">
                          <p className="text-xl serif text-[#FAFAF8] group-hover:text-[#C9A84C] transition-colors">{service.name}</p>
                          <p className="text-sm text-[#888888] mt-2">{service.description}</p>
                        </td>
                        <td className="p-8 text-sm tracking-widest text-[#888888]">{service.duration}</td>
                        <td className="p-8 text-right font-bold tracking-tighter text-[#C9A84C] text-lg">{service.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        ))}
      </div>

      <div className="mt-40 text-center">
        <button 
          onClick={onBook}
          className="px-20 py-8 bg-[#C9A84C] text-[#0A0A0A] text-xl font-bold tracking-[0.4em] hover:scale-105 transition-transform glow-gold"
        >
          BOOK AN APPOINTMENT
        </button>
      </div>
    </div>
  );
};

export default ServicesPage;
