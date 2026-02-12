
import React, { useState } from 'react';
import { DAILY_SCHEDULE, STUDIO_INFO } from '../constants';
import { Clock, User } from 'lucide-react';

const Schedule: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState('Mon');
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const handleBookSpot = (className: string, instructor: string, time: string) => {
    const subject = encodeURIComponent(`Class Reservation: ${className} with ${instructor}`);
    const body = encodeURIComponent(
      `Hello Svara Movement Team,\n\nI would like to reserve a spot for the ${className} class led by ${instructor} at ${time} on ${selectedDay}.\n\nPlease let me know if there's availability and how to proceed with the booking.\n\nThank you!`
    );
    window.location.href = `mailto:${STUDIO_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="max-w-4xl mx-auto w-full px-4">
      {/* Scrollable Day Selection for Mobile */}
      <div className="mb-12 overflow-x-auto no-scrollbar pb-2">
        <div className="flex justify-start md:justify-center gap-3 min-w-max md:min-w-0 px-2">
          {days.map((day) => (
            <button 
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-6 py-2.5 text-[11px] uppercase tracking-[0.2em] rounded-full transition-all duration-300 border ${
                selectedDay === day 
                  ? 'bg-svara-taupe text-white border-svara-taupe shadow-md' 
                  : 'bg-white text-neutral-400 border-neutral-100 hover:border-svara-taupe'
              }`}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-[2rem] shadow-sm border border-neutral-50 overflow-hidden divide-y divide-neutral-50">
        {DAILY_SCHEDULE.map((item, index) => (
          <div 
            key={index}
            className="group flex flex-col md:flex-row items-start md:items-center justify-between p-6 md:p-10 hover:bg-svara-beige transition-all duration-500"
          >
            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-12 w-full md:w-auto mb-6 md:mb-0">
              <div className="flex items-center gap-2 text-neutral-400">
                <Clock className="w-4 h-4 md:hidden" />
                <span className="text-base md:text-xl font-light tracking-tight">{item.time}</span>
              </div>
              
              <div>
                <h4 className="text-2xl md:text-3xl serif text-neutral-800 mb-1">{item.class}</h4>
                <div className="flex items-center gap-2 text-[10px] md:text-[11px] text-neutral-400 uppercase tracking-widest font-light">
                  <User className="w-3 h-3" />
                  <span>{item.instructor}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end border-t border-neutral-50 md:border-t-0 pt-4 md:pt-0">
              <span className="text-[9px] uppercase tracking-[0.2em] bg-neutral-50 text-neutral-500 px-4 py-1.5 rounded-full border border-neutral-100">
                {item.type}
              </span>
              <button 
                onClick={() => handleBookSpot(item.class, item.instructor, item.time)}
                className="bg-neutral-900 text-white text-[10px] uppercase tracking-[0.2em] px-8 py-3 rounded-full hover:bg-svara-taupe transition-all shadow-sm hover:shadow-md"
              >
                Book Spot
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <p className="text-center mt-12 text-neutral-400 text-xs font-light tracking-wide italic">
        * All classes are 60 minutes unless specified otherwise.
      </p>
    </div>
  );
};

export default Schedule;
