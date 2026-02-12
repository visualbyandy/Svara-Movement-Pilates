
import React from 'react';
import { PRICING_PLANS, STUDIO_INFO } from '../constants';
import { Check } from 'lucide-react';

const Pricing: React.FC = () => {
  const handlePackageSelection = (planName: string, planPrice: string) => {
    const subject = encodeURIComponent(`Membership Inquiry: ${planName} - Svara Movement`);
    const body = encodeURIComponent(
      `Hello Svara Movement Team,\n\nI am interested in starting the ${planName} (${planPrice}) package. Please provide me with the payment details and the next steps to activate my membership.\n\nThank you!`
    );
    window.location.href = `mailto:${STUDIO_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-10 max-w-7xl mx-auto px-4">
      {PRICING_PLANS.map((plan) => (
        <div 
          key={plan.id}
          className={`relative p-8 md:p-10 rounded-[2.5rem] bg-white border transition-all duration-500 flex flex-col ${
            plan.isPopular 
              ? 'border-svara-taupe shadow-2xl scale-100 md:scale-105 z-10' 
              : 'border-neutral-100 shadow-sm hover:shadow-xl'
          }`}
        >
          {plan.isPopular && (
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-svara-taupe text-white text-[9px] font-semibold uppercase tracking-[0.3em] px-6 py-2 rounded-full shadow-lg whitespace-nowrap">
              Most Selected
            </div>
          )}
          
          <div className="mb-10 text-center md:text-left">
            <h3 className="text-2xl md:text-3xl serif mb-4 text-neutral-800 tracking-tight">{plan.name}</h3>
            <div className="flex items-baseline justify-center md:justify-start gap-1">
              <span className="text-5xl md:text-6xl font-extralight text-neutral-900 tracking-tighter">{plan.price}</span>
              <span className="text-neutral-400 text-sm italic font-light">/ {plan.period}</span>
            </div>
          </div>

          <ul className="space-y-5 mb-12 flex-grow">
            {plan.features.map((feature, i) => (
              <li key={i} className="flex items-start gap-4 text-[13px] md:text-sm text-neutral-500 font-light leading-snug">
                <div className="mt-1 flex-shrink-0 bg-svara-beige p-1 rounded-full">
                  <Check className="w-3 h-3 text-svara-taupe" />
                </div>
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <button 
            onClick={() => handlePackageSelection(plan.name, plan.price)}
            className={`w-full py-[18px] rounded-full text-[11px] font-medium uppercase tracking-[0.25em] transition-all duration-500 ${
              plan.isPopular 
                ? 'bg-neutral-900 text-white hover:bg-svara-taupe shadow-lg' 
                : 'border border-neutral-200 text-neutral-600 hover:border-svara-taupe hover:text-svara-taupe'
            }`}
          >
            Start Your Membership
          </button>
        </div>
      ))}
    </div>
  );
};

export default Pricing;
