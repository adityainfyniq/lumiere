
import React from 'react';
import { Scissors, Palette, Heart, Sparkles, Wand2, Star, Quote, Instagram, Facebook, Youtube, Clock, MapPin, Phone, Mail, Check, X } from 'lucide-react';
import { ServiceCategory, Artist } from './types';

export const CATEGORIES: ServiceCategory[] = [
  {
    id: 'hair-cutting',
    name: 'Hair Cutting',
    icon: '✂️',
    description: 'Precision cuts tailored to your face shape and personal style.',
    priceRange: '₹1,500 - ₹4,500',
    services: [
      { id: 'hc1', name: 'Signature Haircut', duration: '60 min', price: '₹2,500', description: 'Consultation, wash, cut, and blow-dry.' },
      { id: 'hc2', name: 'Elite Stylist Cut', duration: '75 min', price: '₹4,500', description: 'Expert transformation by our master creative director.' },
      { id: 'hc3', name: 'Fringe/Bang Trim', duration: '20 min', price: '₹1,500', description: 'Quick maintenance for your front layers.' }
    ]
  },
  {
    id: 'hair-coloring',
    name: 'Hair Coloring',
    icon: '🎨',
    description: 'Bespoke color services using premium, ammonia-free formulas.',
    priceRange: '₹4,000 - ₹12,000',
    services: [
      { id: 'col1', name: 'Global Color', duration: '120 min', price: '₹5,500', description: 'Full root-to-tip color saturation.' },
      { id: 'col2', name: 'Balayage Artisan', duration: '180 min', price: '₹12,000', description: 'Hand-painted sun-kissed highlights.' },
      { id: 'col3', name: 'Root Touchup', duration: '90 min', price: '₹4,000', description: 'Grey coverage and root maintenance.' }
    ]
  },
  {
    id: 'bridal',
    name: 'Bridal Couture',
    icon: '👰',
    description: 'Luxury bridal transformations for your most precious moments.',
    priceRange: '₹15,000 - ₹45,000',
    services: [
      { id: 'br1', name: 'Bridal Makeup & Hair', duration: '240 min', price: '₹35,000', description: 'Complete wedding day look including draping.' },
      { id: 'br2', name: 'Pre-Bridal Glow', duration: '180 min', price: '₹15,000', description: 'Deep exfoliation and brightening treatment.' },
      { id: 'br3', name: 'Engagement Look', duration: '150 min', price: '₹25,000', description: 'Soft glam for your special announcement.' }
    ]
  },
  {
    id: 'skincare',
    name: 'Skincare',
    icon: '✨',
    description: 'Dermatologically inspired treatments for radiant results.',
    priceRange: '₹3,000 - ₹8,500',
    services: [
      { id: 'sk1', name: 'Lumière Signature Glow', duration: '90 min', price: '₹6,500', description: 'Oxygen-infused brightening treatment.' },
      { id: 'sk2', name: 'Deep Detox Facial', duration: '75 min', price: '₹4,500', description: 'Pore cleansing and extraction therapy.' },
      { id: 'sk3', name: 'Anti-Aging Caviar', duration: '100 min', price: '₹8,500', description: 'Luxury firming treatment using sea extracts.' }
    ]
  },
  {
    id: 'nail-art',
    name: 'Nail Art',
    icon: '💅',
    description: 'Exquisite nail extensions and custom hand-painted designs.',
    priceRange: '₹1,200 - ₹5,000',
    services: [
      { id: 'na1', name: 'Gel Extensions', duration: '90 min', price: '₹3,500', description: 'Full set of durable gel extensions.' },
      { id: 'na2', name: 'Artisan Manicure', duration: '60 min', price: '₹2,500', description: 'Nail shaping with intricate art detail.' },
      { id: 'na3', name: 'Classic Spa Pedi', duration: '45 min', price: '₹1,200', description: 'Soothing soak and polish application.' }
    ]
  },
  {
    id: 'makeup',
    name: 'Makeup',
    icon: '💄',
    description: 'Red-carpet ready looks for any occasion.',
    priceRange: '₹5,000 - ₹15,000',
    services: [
      { id: 'mu1', name: 'Evening Glam', duration: '90 min', price: '₹8,000', description: 'Bold eyes and flawless contoured skin.' },
      { id: 'mu2', name: 'Editorial Makeup', duration: '120 min', price: '₹15,000', description: 'High-fashion high-detail makeup artistry.' },
      { id: 'mu3', name: 'Natural Party Look', duration: '60 min', price: '₹5,000', description: 'Dewy skin and subtle enhancement.' }
    ]
  }
];

export const ARTISTS: Artist[] = [
  { id: 'a1', name: 'Julian Vane', role: 'Creative Director', specialty: 'Advanced Hair Geometry', rating: 4.9, experience: '15 Years', image: 'https://picsum.photos/400/500?random=1' },
  { id: 'a2', name: 'Sofia Ross', role: 'Lead Colorist', specialty: 'Balayage & Color Correction', rating: 4.8, experience: '10 Years', image: 'https://picsum.photos/400/500?random=2' },
  { id: 'a3', name: 'Elena Grace', role: 'Bridal Specialist', specialty: 'Couture Bridal Looks', rating: 5.0, experience: '12 Years', image: 'https://picsum.photos/400/500?random=3' },
  { id: 'a4', name: 'Marcus Thorne', role: 'Skincare Expert', specialty: 'Dermal Therapy', rating: 4.7, experience: '8 Years', image: 'https://picsum.photos/400/500?random=4' }
];

export const MEMBERSHIPS = [
  {
    name: 'Silver',
    price: '₹999',
    benefits: ['10% discount on all services', '2 free treatments/month', 'Priority booking access', 'Special birthday gift', 'Access to member events', 'Free consultation', 'X', 'X'],
    tier: 'basic'
  },
  {
    name: 'Gold',
    price: '₹1,999',
    benefits: ['20% discount on all services', '4 free treatments/month', 'Personal dedicated stylist', 'Quarterly luxury product hamper', 'Complimentary hair touchup', 'Priority booking access', 'Special birthday gift', 'Access to member events'],
    tier: 'popular'
  },
  {
    name: 'Platinum',
    price: '₹3,999',
    benefits: ['30% discount on all services', 'Unlimited basic treatments', 'Dedicated senior master artist', 'Home service 2x/month', 'VIP lounge & bar access', 'Monthly luxury hamper', 'Free express services', 'Unlimited consultation'],
    tier: 'premium'
  }
];
