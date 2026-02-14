
import React, { useState, useMemo } from 'react';
import { X, ChevronLeft, ChevronRight, CheckCircle2, Star, Calendar, Clock, User, Scissors } from 'lucide-react';
import { CATEGORIES, ARTISTS } from '../constants';
import { BookingState } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState<BookingState>({
    category: '',
    service: '',
    artist: '',
    date: '',
    time: '',
    customerName: '',
    customerPhone: '',
    customerEmail: ''
  });
  const [confirmed, setConfirmed] = useState(false);

  if (!isOpen) return null;

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const selectedCategory = CATEGORIES.find(c => c.id === booking.category);
  const selectedArtist = ARTISTS.find(a => a.id === booking.artist);

  const handleFinalConfirm = () => {
    const serviceName = selectedCategory?.services.find(s => s.id === booking.service)?.name || '';
    const artistName = selectedArtist?.name || '';
    
    // WhatsApp to Salon
    const salonMsg = `New Booking! Customer: ${booking.customerName}, Service: ${serviceName}, Artist: ${artistName}, Date: ${booking.date}, Time: ${booking.time}, Phone: ${booking.customerPhone}`;
    const salonUrl = `https://wa.me/919876543210?text=${encodeURIComponent(salonMsg)}`;
    
    // WhatsApp to Customer
    const customerMsg = `Your appointment at LUMIÈRE is confirmed! Service: ${serviceName}, Artist: ${artistName}, Date: ${booking.date}, Time: ${booking.time}. See you soon! ✨`;
    const customerPhone = booking.customerPhone.replace(/\D/g, '');
    const customerUrl = `https://wa.me/${customerPhone.startsWith('91') ? customerPhone : '91' + customerPhone}?text=${encodeURIComponent(customerMsg)}`;

    setConfirmed(true);
    
    // In a real app, you can't open two tabs at exactly the same time easily due to pop-up blockers,
    // so we open the salon one and then the user can trigger the second or vice versa.
    window.open(salonUrl, '_blank');
    setTimeout(() => {
      window.open(customerUrl, '_blank');
    }, 1000);
  };

  const renderStep = () => {
    if (confirmed) return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-in zoom-in duration-500">
        <CheckCircle2 size={100} className="text-[#C9A84C] mb-8" />
        <h2 className="text-5xl serif mb-4">Booking Confirmed</h2>
        <p className="text-[#888888] max-w-sm mb-12">WhatsApp confirmation sent. Please check your messages for details.</p>
        <button onClick={() => { onClose(); setConfirmed(false); setStep(1); }} className="px-12 py-4 bg-[#C9A84C] text-[#0A0A0A] font-bold tracking-widest uppercase">CLOSE</button>
      </div>
    );

    switch (step) {
      case 1:
        return (
          <div className="space-y-8">
            <h3 className="text-3xl serif">Select Your Experience</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CATEGORIES.map(cat => (
                <button 
                  key={cat.id}
                  onClick={() => { setBooking({...booking, category: cat.id}); nextStep(); }}
                  className={`p-6 border text-left flex items-center justify-between group transition-all ${booking.category === cat.id ? 'border-[#C9A84C] bg-[#C9A84C]/10' : 'border-[#FAFAF8]/10 hover:border-[#C9A84C]/50'}`}
                >
                  <div>
                    <span className="text-xs tracking-[0.3em] font-bold text-[#C9A84C] block mb-2">{cat.name.toUpperCase()}</span>
                    <span className="serif text-xl">{cat.description.substring(0, 30)}...</span>
                  </div>
                  <span className="text-3xl group-hover:scale-125 transition-transform">{cat.icon}</span>
                </button>
              ))}
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-8">
            <h3 className="text-3xl serif">Select Specific Service</h3>
            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scroll">
              {selectedCategory?.services.map(s => (
                <button 
                  key={s.id}
                  onClick={() => { setBooking({...booking, service: s.id}); nextStep(); }}
                  className={`w-full p-6 border text-left flex items-center justify-between transition-all ${booking.service === s.id ? 'border-[#C9A84C] bg-[#C9A84C]/10' : 'border-[#FAFAF8]/10 hover:border-[#C9A84C]/50'}`}
                >
                  <div>
                    <h4 className="serif text-2xl">{s.name}</h4>
                    <p className="text-xs text-[#888888] tracking-widest mt-1 uppercase">{s.duration} • {s.price}</p>
                  </div>
                  <ChevronRight size={20} className="text-[#C9A84C]" />
                </button>
              ))}
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-8">
            <h3 className="text-3xl serif">Select Your Artist</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ARTISTS.map(artist => (
                <button 
                  key={artist.id}
                  onClick={() => { setBooking({...booking, artist: artist.id}); nextStep(); }}
                  className={`p-4 border text-left flex gap-4 items-center transition-all ${booking.artist === artist.id ? 'border-[#C9A84C] bg-[#C9A84C]/10' : 'border-[#FAFAF8]/10 hover:border-[#C9A84C]/50'}`}
                >
                  <div className="w-16 h-16 shrink-0 bg-[#111111] overflow-hidden grayscale">
                    <img src={artist.image} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="serif text-lg">{artist.name}</h4>
                    <p className="text-[10px] text-[#C9A84C] tracking-widest font-bold uppercase">{artist.specialty}</p>
                    <div className="flex items-center gap-1 mt-1 text-[10px] text-[#888888]">
                      <Star size={10} className="fill-[#C9A84C] text-[#C9A84C]" /> {artist.rating} • {artist.experience}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );
      case 4:
        return <DateStep booking={booking} setBooking={setBooking} onNext={nextStep} />;
      case 5:
        return <TimeStep booking={booking} setBooking={setBooking} onNext={nextStep} />;
      case 6:
        return (
          <div className="space-y-8">
            <h3 className="text-3xl serif">Guest Details</h3>
            <div className="space-y-6">
              <BookingInput label="Full Name" type="text" value={booking.customerName} onChange={v => setBooking({...booking, customerName: v})} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <BookingInput label="Phone (WhatsApp)" type="tel" value={booking.customerPhone} onChange={v => setBooking({...booking, customerPhone: v})} placeholder="+91 00000 00000" />
                <BookingInput label="Email Address" type="email" value={booking.customerEmail} onChange={v => setBooking({...booking, customerEmail: v})} />
              </div>
            </div>
            <div className="p-6 bg-[#C9A84C]/5 border border-[#C9A84C]/20 text-[#888888] text-sm">
              <h5 className="text-[#C9A84C] font-bold tracking-widest text-xs uppercase mb-4">Reservation Summary</h5>
              <p>{selectedCategory?.services.find(s => s.id === booking.service)?.name} with {selectedArtist?.name}</p>
              <p>{booking.date} at {booking.time}</p>
            </div>
            <button 
              disabled={!booking.customerName || !booking.customerPhone}
              onClick={handleFinalConfirm}
              className="w-full py-6 bg-[#C9A84C] text-[#0A0A0A] font-bold tracking-[0.3em] uppercase glow-gold disabled:opacity-50 disabled:grayscale transition-all"
            >
              CONFIRM & NOTIFY ARTIST
            </button>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#0A0A0A]/95 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative w-full max-w-4xl bg-[#0A0A0A] border border-[#C9A84C]/30 shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[600px] animate-in slide-in-from-bottom-10 duration-500">
        
        {/* Progress Sidebar */}
        <div className="w-full md:w-1/3 bg-[#111111] p-10 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#C9A84C]/20">
          <div>
            <div className="flex items-center gap-2 mb-12">
              <Scissors size={20} className="text-[#C9A84C]" />
              <span className="serif text-2xl">LUMIÈRE</span>
            </div>
            <div className="space-y-4">
              <ProgressItem step={1} current={step} label="Category" icon={<Scissors size={14}/>} />
              <ProgressItem step={3} current={step} label="Artist" icon={<User size={14}/>} />
              <ProgressItem step={4} current={step} label="Schedule" icon={<Calendar size={14}/>} />
              <ProgressItem step={6} current={step} label="Details" icon={<CheckCircle2 size={14}/>} />
            </div>
          </div>
          {step > 1 && !confirmed && (
            <button onClick={prevStep} className="flex items-center gap-2 text-[#888888] hover:text-[#C9A84C] transition-colors text-xs tracking-widest uppercase font-bold">
              <ChevronLeft size={16} /> GO BACK
            </button>
          )}
        </div>

        {/* Content Area */}
        <div className="w-full md:w-2/3 p-10 md:p-16 flex flex-col relative">
          <button onClick={onClose} className="absolute top-8 right-8 text-[#888888] hover:text-[#FAFAF8] transition-colors"><X size={24} /></button>
          <div className="flex-grow">
            {renderStep()}
          </div>
        </div>
      </div>
    </div>
  );
};

const ProgressItem: React.FC<{ step: number; current: number; label: string; icon: React.ReactNode }> = ({ step, current, label, icon }) => (
  <div className={`flex items-center gap-4 transition-all ${current >= step ? 'text-[#C9A84C]' : 'text-[#444444]'}`}>
    <div className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 ${current > step ? 'bg-[#C9A84C] border-[#C9A84C] text-[#0A0A0A]' : current === step ? 'border-[#C9A84C]' : 'border-[#444444]'}`}>
      {current > step ? <CheckCircle2 size={14} /> : icon}
    </div>
    <span className={`text-[10px] tracking-[0.3em] font-bold uppercase`}>{label}</span>
  </div>
);

const DateStep: React.FC<{ booking: any; setBooking: any; onNext: () => void }> = ({ booking, setBooking, onNext }) => {
  const dates = useMemo(() => {
    const list = [];
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const d = new Date();
      d.setDate(today.getDate() + i);
      // Skip Sundays (0)
      if (d.getDay() !== 0) list.push(d);
    }
    return list;
  }, []);

  return (
    <div className="space-y-8">
      <h3 className="text-3xl serif">Select Date</h3>
      <div className="grid grid-cols-4 md:grid-cols-7 gap-2">
        {dates.map((date, idx) => {
          const dateStr = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
          const isSelected = booking.date === dateStr;
          return (
            <button 
              key={idx}
              onClick={() => { setBooking({...booking, date: dateStr}); onNext(); }}
              className={`flex flex-col items-center justify-center p-3 border rounded-sm transition-all ${isSelected ? 'border-[#C9A84C] bg-[#C9A84C]/20' : 'border-[#FAFAF8]/10 hover:border-[#C9A84C]/50'}`}
            >
              <span className="text-[10px] uppercase tracking-widest text-[#888888] mb-1">{date.toLocaleDateString('en-GB', { weekday: 'short' })}</span>
              <span className="serif text-lg font-bold">{date.getDate()}</span>
              <span className="text-[10px] uppercase text-[#888888]">{date.toLocaleDateString('en-GB', { month: 'short' })}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

const TimeStep: React.FC<{ booking: any; setBooking: any; onNext: () => void }> = ({ booking, setBooking, onNext }) => {
  const slots = ['10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM'];
  const bookedSlots = ['11:00 AM', '04:00 PM']; // Mocked

  return (
    <div className="space-y-8">
      <h3 className="text-3xl serif">Select Time</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {slots.map((slot, idx) => {
          const isBooked = bookedSlots.includes(slot);
          const isSelected = booking.time === slot;
          return (
            <button 
              key={idx}
              disabled={isBooked}
              onClick={() => { if (!isBooked) { setBooking({...booking, time: slot}); onNext(); } }}
              className={`p-4 border text-center transition-all ${isBooked ? 'opacity-30 cursor-not-allowed border-[#FAFAF8]/5' : isSelected ? 'border-[#C9A84C] bg-[#C9A84C]/20' : 'border-[#FAFAF8]/10 hover:border-[#C9A84C]/50'}`}
            >
              <span className={`tracking-widest text-xs font-bold ${isSelected ? 'text-[#C9A84C]' : 'text-[#FAFAF8]'}`}>{slot}</span>
              {isBooked && <span className="block text-[8px] text-[#888888] mt-1">UNAVAILABLE</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const BookingInput: React.FC<{ label: string; type: string; value: string; onChange: (v: string) => void; placeholder?: string }> = ({ label, type, value, onChange, placeholder }) => (
  <div className="space-y-2">
    <label className="text-[10px] tracking-[0.3em] font-bold text-[#C9A84C] uppercase">{label}</label>
    <input 
      type={type} 
      value={value} 
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full bg-transparent border border-[#FAFAF8]/10 p-4 outline-none focus:border-[#C9A84C] transition-colors"
    />
  </div>
);

export default BookingModal;
