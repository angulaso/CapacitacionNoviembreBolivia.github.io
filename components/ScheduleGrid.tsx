import React from 'react';
import { scheduleData } from '../constants';
import SpeakerCard from './SpeakerCard';

const ScheduleGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 lg:gap-8 p-4 md:p-8">
      {scheduleData.map((day) => (
        <div key={day.dayName} className="flex flex-col space-y-4">
          <div className={`text-white text-center p-4 rounded-lg shadow-xl bg-gradient-to-br ${day.gradient}`}>
            <h2 className="text-2xl font-extrabold tracking-tight">{day.dayName}</h2>
            <p className="text-base opacity-90 mt-1">{day.date}</p>
          </div>
          <div className="space-y-4">
            {day.speakers.length > 0 ? (
              day.speakers.map((speaker) => (
                <SpeakerCard key={speaker.name} speaker={speaker} gradient={day.gradient} />
              ))
            ) : (
              <div className="bg-gray-800/50 rounded-xl p-4 text-center text-gray-500 h-32 flex items-center justify-center">
                <p>No hay capacitaciones programadas.</p>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ScheduleGrid;