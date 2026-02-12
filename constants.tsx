
import React from 'react';
import { Service, PricingPlan, FAQItem, ScheduleItem } from './types';

export const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1518611012118-29a8d63ee0c2?auto=format&fit=crop&w=1920&q=80',
  'https://plus.unsplash.com/premium_photo-1725983645487-5ea02c65ecaf?w=1920&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1770844995582-d7ccbbcb28a8?w=1920&auto=format&fit=crop&q=80'
];

export const GALLERY_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1770846117567-a86170a9f6ff?w=1200&auto=format&fit=crop&q=80',
    title: 'Signature Reformer',
    caption: 'Group sessions in our light-filled studio.'
  },
  {
    url: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1200&q=80',
    title: 'Vinyasa Sanctuary',
    caption: 'Yoga mats prepared for morning meditation.'
  },
  {
    url: 'https://images.unsplash.com/photo-1770930489924-b4bbfed97666?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwcm9maWxlLXBhZ2V8MXx8fGVufDB8fHx8fA%3D%3D',
    title: 'The Reformer Deck',
    caption: 'Precision training with expert guidance.'
  },
  {
    url: 'https://images.unsplash.com/photo-1770930372236-a46169d7f19a?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Functional Space',
    caption: 'Modern equipment for strength and mobility.'
  },
  {
    url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80',
    title: 'Personal Training',
    caption: 'One-on-one sessions for focused results.'
  },
  {
    url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80',
    title: 'Meditation Suite',
    caption: 'Find stillness in the heart of the city.'
  }
];

export const STUDIO_INFO = {
  address: "123 Harmony Way, Santa Monica, CA 90401",
  phone: "+1 (310) 555-0123",
  email: "hello@svaramovement.com",
  hours: [
    { days: "Mon - Fri", time: "6:00 AM - 9:00 PM" },
    { days: "Saturday", time: "7:00 AM - 6:00 PM" },
    { days: "Sunday", time: "8:00 AM - 4:00 PM" }
  ],
  mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d52892.427670984924!2d-118.52835451953123!3d34.0152425!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2a4d33e351501%3A0x3f6977114620027b!2sSanta%20Monica%2C%20CA!5e0!3m2!1sen!2sus!4v1710123456789!5m2!1sen!2sus"
};

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Pilates Reformer',
    description: 'A low-impact, high-intensity workout focusing on core strength, posture, and flexibility.',
    image: 'https://images.unsplash.com/photo-1747238415033-b74eec07eb59?w=800&auto=format&fit=crop&q=80',
    category: 'Movement'
  },
  {
    id: '2',
    title: 'Vinyasa Flow',
    description: 'Dynamic movements synchronized with breath to build heat, strength, and inner peace.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&auto=format&fit=crop&q=80',
    category: 'Movement'
  },
  {
    id: '3',
    title: 'Strength Studio',
    description: 'Functional weightlifting sessions designed to build lean muscle and metabolic health.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&auto=format&fit=crop&q=80',
    category: 'Movement'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Intro Pass',
    price: '$99',
    period: 'One time',
    features: ['5 Classes', 'Valid for 1 month', 'New members only', 'Access to all class types'],
  },
  {
    id: 'standard',
    name: 'Unlimited',
    price: '$249',
    period: 'Monthly',
    features: ['Unlimited Classes', 'Daily Gym Access', '2 Guest Passes / Month', 'Studio Boutique Discount'],
    isPopular: true
  },
  {
    id: 'pack',
    name: 'Class Pack',
    price: '$350',
    period: '10 sessions',
    features: ['10 Classes', 'Valid for 6 months', 'Shareable with a friend', 'Access to all class types'],
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'How do I make a reservation?',
    answer: 'Reservations can be made through our website. Simply choose your class in the schedule section and click book.'
  },
  {
    question: 'What is your cancellation policy?',
    answer: 'We have a 12-hour cancellation window for all group classes to ensure everyone has a chance to move.'
  },
  {
    question: 'Do you provide mats and towels?',
    answer: 'Yes, premium Manduka mats and chilled eucalyptus towels are provided for every session.'
  }
];

export const DAILY_SCHEDULE: ScheduleItem[] = [
  { time: '07:00 AM', class: 'Sunrise Flow Yoga', instructor: 'Elena R.', type: 'Yoga' },
  { time: '08:30 AM', class: 'Core Sculpt Pilates', instructor: 'Marcus T.', type: 'Pilates' },
  { time: '12:00 PM', class: 'Express Strength', instructor: 'Sarah J.', type: 'Strength' },
  { time: '05:30 PM', class: 'Reformer Advanced', instructor: 'Lila W.', type: 'Pilates' },
];
