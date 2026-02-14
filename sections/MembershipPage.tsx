
import React, { useState } from 'react';
import { Check, X, ChevronDown, ChevronUp } from 'lucide-react';
import { MEMBERSHIPS } from '../constants';

const MembershipPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    { q: "How do I cancel my membership?", a: "You can cancel any time with a 30-day notice through our portal or in-salon concierge." },
    { q: "Can I share my benefits with friends?", a: "Platinum members can gift up to 2 treatments per month to guests. Other tiers are individual-use only." },
    { q: "Are products included in the discounts?", a: "Yes, all retail products are discounted at your membership percentage." },
    { q: "How do free treatments work?", a: "You can choose from a curated list of monthly signature treatments included in your tier." }
  ];

  return (
    <div className="pb-32 px-6">
      <section className="py-24 text-center">
        <h1 className="text-7xl md:text-9xl serif mb-8">Lumière Circle</h1>
        <p className="text-[#888888] tracking-[0.3em] text-xs uppercase font-bold max-w-2xl mx-auto leading-relaxed">
          Unlock a new echelon of luxury with our curated membership tiers.
        </p>
      </section>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-40">
        {MEMBERSHIPS.map((m, idx) => (
          <div key={idx} className={`relative p-12 bg-[#111111] border flex flex-col ${m.tier === 'popular' ? 'border-[#C9A84C] scale-105 glow-gold z-10' : 'border-[#C9A84C]/20'}`}>
            {m.tier === 'popular' && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#C9A84C] text-[#0A0A0A] px-4 py-1 text-[10px] tracking-[0.3em] font-bold">MOST POPULAR</div>
            )}
            <h3 className="text-4xl serif mb-4">{m.name}</h3>
            <div className="mb-12">
              <span className="text-5xl serif text-[#C9A84C]">{m.price}</span>
              <span className="text-[#888888] text-sm tracking-widest ml-2 uppercase">/ Month</span>
            </div>
            
            <ul className="space-y-6 mb-12 flex-grow">
              {m.benefits.map((benefit, bIdx) => (
                <li key={bIdx} className="flex items-start gap-4 text-sm leading-tight">
                  {benefit === 'X' ? (
                    <><X size={16} className="text-[#888888] shrink-0" /><span className="text-[#444444] line-through">{m.tier === 'basic' ? 'Premium feature' : 'Advanced feature'}</span></>
                  ) : (
                    <><Check size={16} className="text-[#C9A84C] shrink-0" /><span className="text-[#FAFAF8]">{benefit}</span></>
                  )}
                </li>
              ))}
            </ul>

            <button className={`w-full py-5 text-sm font-bold tracking-[0.3em] transition-all ${m.tier === 'popular' ? 'bg-[#C9A84C] text-[#0A0A0A]' : 'border border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0A0A0A]'}`}>
              JOIN THE CIRCLE
            </button>
          </div>
        ))}
      </div>

      <section className="max-w-5xl mx-auto mb-40 overflow-x-auto">
        <h2 className="text-4xl serif text-center mb-16">Compare Benefits</h2>
        <table className="w-full text-left min-w-[600px]">
          <thead>
            <tr className="border-b border-[#C9A84C]/20">
              <th className="py-6 font-normal serif text-2xl">Feature</th>
              <th className="py-6 text-[#C9A84C] text-center tracking-widest text-xs font-bold">SILVER</th>
              <th className="py-6 text-[#C9A84C] text-center tracking-widest text-xs font-bold">GOLD</th>
              <th className="py-6 text-[#C9A84C] text-center tracking-widest text-xs font-bold">PLATINUM</th>
            </tr>
          </thead>
          <tbody className="text-[#888888] text-sm tracking-wider">
            {[
              { label: 'Discount Percentage', v: ['10%', '20%', '30%'] },
              { label: 'Free Monthly Treatments', v: ['2', '4', 'Unlimited'] },
              { label: 'Home Service Access', v: ['-', '-', '2x/Mo'] },
              { label: 'Dedicated Artist', v: ['-', '✓', 'Senior Master'] },
              { label: 'VIP Lounge Access', v: ['-', '-', '✓'] }
            ].map((row, i) => (
              <tr key={i} className="border-b border-[#FAFAF8]/5">
                <td className="py-6">{row.label}</td>
                {row.v.map((v, vi) => <td key={vi} className="py-6 text-center">{v === '✓' ? <Check className="mx-auto text-[#C9A84C]" size={16} /> : v}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="max-w-3xl mx-auto">
        <h2 className="text-4xl serif text-center mb-12">Frequently Asked</h2>
        <div className="space-y-4">
          {faqs.map((f, i) => (
            <div key={i} className="border border-[#C9A84C]/20">
              <button 
                className="w-full flex items-center justify-between p-6 text-left"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <span className="serif text-xl">{f.q}</span>
                {openFaq === i ? <ChevronUp size={20} className="text-[#C9A84C]" /> : <ChevronDown size={20} className="text-[#C9A84C]" />}
              </button>
              {openFaq === i && (
                <div className="px-6 pb-6 text-[#888888] leading-relaxed animate-in fade-in slide-in-from-top-2">
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default MembershipPage;
