
import React from 'react';
import { Speaker } from '../types';
import { ZOOM_LINK } from '../constants';

interface SpeakerCardProps {
  speaker: Speaker;
  gradient: string;
}

const ClockIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 inline-block" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const ArrowRightIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

const SpeakerCard: React.FC<SpeakerCardProps> = ({ speaker, gradient }) => {
  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-lg p-4 text-center flex flex-col items-center transform transition-transform duration-300 hover:scale-105 hover:shadow-cyan-500/20">
      <img
        src={speaker.imageUrl}
        alt={`Foto de ${speaker.name}`}
        className="w-24 h-24 rounded-full object-cover border-4 border-gray-700 mb-4"
      />
      <h3 className="text-lg font-bold text-white">{speaker.name}</h3>
      <p className="text-gray-400 mt-1 mb-4 flex items-center">
        <ClockIcon />
        {speaker.time}
      </p>
      <a
        href={ZOOM_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-auto w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-gradient-to-r ${gradient} hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-500`}
      >
        INGRESAR
        <ArrowRightIcon />
      </a>
    </div>
  );
};

export default SpeakerCard;
