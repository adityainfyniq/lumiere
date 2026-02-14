
import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Youtube } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `New Inquiry from Lumière Website!\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nSubject: ${formData.subject}\nMessage: ${formData.message}`;
    const url = `https://wa.me/919876543210?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="pb-32 px-6">
      <section className="py-24 text-center">
        <h1 className="text-7xl md:text-9xl serif mb-8">Get In Touch</h1>
        <p className="text-[#888888] tracking-[0.3em] text-xs uppercase font-bold max-w-2xl mx-auto leading-relaxed">
          The Lumière experience begins with a conversation.
        </p>
      </section>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <form onSubmit={handleSubmit} className="space-y-10">
            <FloatingInput label="Your Name" type="text" value={formData.name} onChange={v => setFormData({...formData, name: v})} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <FloatingInput label="Email Address" type="email" value={formData.email} onChange={v => setFormData({...formData, email: v})} />
              <FloatingInput label="Phone Number" type="tel" value={formData.phone} onChange={v => setFormData({...formData, phone: v})} />
            </div>
            <div className="relative group">
              <select 
                className="w-full bg-transparent border-b border-[#C9A84C]/30 py-4 text-[#FAFAF8] outline-none focus:border-[#C9A84C] transition-colors appearance-none"
                value={formData.subject}
                onChange={e => setFormData({...formData, subject: e.target.value})}
              >
                <option value="General Inquiry" className="bg-[#0A0A0A]">General Inquiry</option>
                <option value="Bridal Booking" className="bg-[#0A0A0A]">Bridal Booking</option>
                <option value="Membership Question" className="bg-[#0A0A0A]">Membership Question</option>
                <option value="Careers" className="bg-[#0A0A0A]">Careers</option>
              </select>
              <label className="absolute -top-6 left-0 text-[#C9A84C] text-[10px] tracking-[0.3em] font-bold uppercase">Subject</label>
            </div>
            <div className="relative group">
              <textarea 
                className="w-full bg-transparent border-b border-[#C9A84C]/30 py-4 text-[#FAFAF8] outline-none focus:border-[#C9A84C] transition-colors min-h-[150px] resize-none"
                value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}
                placeholder="Share your requirements..."
              />
              <label className="absolute -top-6 left-0 text-[#C9A84C] text-[10px] tracking-[0.3em] font-bold uppercase">Your Message</label>
            </div>
            <button 
              type="submit"
              className="px-16 py-6 bg-[#C9A84C] text-[#0A0A0A] text-lg font-bold tracking-[0.3em] glow-gold w-full transition-transform hover:scale-105"
            >
              SEND MESSAGE
            </button>
          </form>
        </div>

        <div className="space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <ContactInfo icon={<MapPin />} title="ADDRESS" info="42 Luxury Heights, Palladium District, Mumbai 400013" />
            <ContactInfo icon={<Phone />} title="PHONE" info="+91 98765 43210" />
            <ContactInfo icon={<Mail />} title="EMAIL" info="hello@lumiere.com" />
            <ContactInfo icon={<Clock />} title="HOURS" info="Mon–Sat: 10AM – 8PM Sun: Closed" />
          </div>

          <div className="h-[300px] w-full bg-[#111111] border border-[#C9A84C]/20 relative overflow-hidden group">
            <div className="absolute inset-0 bg-cover bg-center grayscale opacity-30 group-hover:scale-110 transition-transform duration-[20s]" style={{backgroundImage: 'url(https://picsum.photos/800/600?random=200)'}}></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center px-12 py-8 border border-[#C9A84C] bg-[#0A0A0A]/80 backdrop-blur-sm">
                <p className="text-[#C9A84C] text-[10px] tracking-[0.4em] font-bold uppercase mb-2">Location Map</p>
                <h3 className="serif text-3xl">FIND US</h3>
              </div>
            </div>
          </div>

          <div className="flex gap-8 justify-center">
            <SocialLink icon={<Instagram />} />
            <SocialLink icon={<Facebook />} />
            <SocialLink icon={<Youtube />} />
          </div>
        </div>
      </div>
    </div>
  );
};

const FloatingInput: React.FC<{ label: string; type: string; value: string; onChange: (v: string) => void }> = ({ label, type, value, onChange }) => (
  <div className="relative group">
    <input 
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      className="w-full bg-transparent border-b border-[#C9A84C]/30 py-4 text-[#FAFAF8] outline-none focus:border-[#C9A84C] transition-colors peer"
      placeholder=" "
    />
    <label className="absolute left-0 top-4 text-[#888888] text-sm tracking-widest transition-all pointer-events-none peer-focus:-top-6 peer-focus:text-[#C9A84C] peer-focus:text-[10px] peer-focus:font-bold peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-[#C9A84C] peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-bold uppercase">
      {label}
    </label>
  </div>
);

const ContactInfo: React.FC<{ icon: React.ReactNode; title: string; info: string }> = ({ icon, title, info }) => (
  <div>
    <div className="flex items-center gap-3 text-[#C9A84C] mb-4">
      {React.cloneElement(icon as React.ReactElement, { size: 18 })}
      <span className="text-[10px] tracking-[0.3em] font-bold uppercase">{title}</span>
    </div>
    <p className="text-[#FAFAF8] leading-relaxed font-medium">{info}</p>
  </div>
);

const SocialLink: React.FC<{ icon: React.ReactNode }> = ({ icon }) => (
  <a href="#" className="w-14 h-14 border border-[#C9A84C]/30 flex items-center justify-center rounded-full text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-all">
    {React.cloneElement(icon as React.ReactElement, { size: 24 })}
  </a>
);

export default ContactPage;
