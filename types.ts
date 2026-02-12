
export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  category: 'Movement' | 'Recovery' | 'Mindfulness';
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  features: string[];
  isPopular?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ScheduleItem {
  time: string;
  class: string;
  instructor: string;
  type: string;
}
