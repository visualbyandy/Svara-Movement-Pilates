
import React, { useState } from 'react';
import { FAQS } from '../constants';
import { Plus, Minus } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="space-y-6">
        {FAQS.map((faq, index) => (
          <div 
            key={index} 
            className="bg-white rounded-2xl border border-neutral-100 overflow-hidden"
          >
            <button 
              className="w-full p-6 text-left flex justify-between items-center"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <span className="text-xl serif text-neutral-800">{faq.question}</span>
              {openIndex === index ? <Minus className="w-5 h-5 text-svara-taupe" /> : <Plus className="w-5 h-5 text-svara-taupe" />}
            </button>
            <div 
              className={`px-6 transition-all duration-300 ease-in-out ${
                openIndex === index ? 'pb-6 max-h-40' : 'max-h-0'
              } overflow-hidden`}
            >
              <p className="text-neutral-500 font-light leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
