
import React from 'react';
import ScheduleGrid from './components/ScheduleGrid';

const BoliviaFlag: React.FC = () => (
    <div className="w-12 h-8 rounded-md overflow-hidden shadow-lg">
        <div className="h-1/3 bg-red-600"></div>
        <div className="h-1/3 bg-yellow-400"></div>
        <div className="h-1/3 bg-green-600"></div>
    </div>
);

const Header: React.FC = () => (
    <header className="text-center py-8 md:py-12 px-4 text-white">
        <div className="flex justify-center items-center gap-4 mb-4">
            <h1 className="text-2xl md:text-4xl font-semibold tracking-wide text-gray-300">
                SEMINARIO E INSTITUTO CAPACITACIÓN
            </h1>
            <BoliviaFlag />
        </div>
        <h2 className="text-5xl md:text-8xl font-extrabold tracking-tighter uppercase">
            <span className="bg-gradient-to-r from-sky-400 to-cyan-300 text-transparent bg-clip-text">
                Noviembre
            </span>
        </h2>
    </header>
);

const Topic: React.FC = () => (
    <section className="text-center px-4 my-8">
        <h3 className="text-md uppercase font-semibold tracking-widest text-cyan-400 mb-2">TEMA</h3>
        <p className="text-xl md:text-2xl text-white font-light max-w-3xl mx-auto">
            "El Recogimiento de Israel"
        </p>
        <p className="text-lg md:text-xl text-gray-400 font-light max-w-3xl mx-auto mt-1">
             Russell M. Nelson
        </p>
    </section>
);

const Instructions: React.FC = () => {
    const InstructionIcon: React.FC<{ path: string }> = ({ path }) => (
        <div className="flex-shrink-0 w-12 h-12 bg-gray-900/50 rounded-full flex items-center justify-center">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d={path} />
            </svg>
        </div>
    );

    return (
        <section className="my-12 px-4">
            <div className="max-w-4xl mx-auto bg-gradient-to-br from-gray-800 to-gray-900/80 border border-gray-700 rounded-2xl shadow-2xl p-8">
                <h2 className="text-3xl font-bold text-center text-white mb-8">¿Cómo Participas?</h2>
                <div className="space-y-6">
                    <div className="flex items-center gap-6">
                        <InstructionIcon path="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        <div>
                            <h4 className="text-xl font-semibold text-white">Elige el mejor horario para tí</h4>
                            <p className="text-gray-400">Revisa el cronograma y encuentra el momento perfecto.</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-6">
                        <InstructionIcon path="M15 15l-2 5L8 9l11-4-6 10z" />
                         <div>
                            <h4 className="text-xl font-semibold text-white">Ingresa y regístrate</h4>
                            <p className="text-gray-400">Haz clic en "Ingresar" en la tarjeta del instructor elegido.</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-6">
                        <InstructionIcon path="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                         <div>
                            <h4 className="text-xl font-semibold text-white">Participa por 30 minutos</h4>
                            <p className="text-gray-400">Cada sesión de capacitación es concisa y valiosa.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Footer: React.FC = () => (
    <footer className="mt-16 py-8 text-center text-gray-500">
        <div className="inline-block border-2 border-cyan-700 rounded-full p-6 text-cyan-300">
            <div className="border border-cyan-800 rounded-full p-4">
                 <h4 className="text-xl font-bold">Región 1</h4>
                 <p className="text-sm">BOLIVIA - PERÚ</p>
                 <p className="text-xs mt-2 opacity-70">3 NEFI 14:15</p>
            </div>
        </div>
    </footer>
);


const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 font-sans leading-relaxed">
      <div className="absolute top-0 left-0 w-full h-full bg-grid-cyan-500/10 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      <main className="relative z-10 container mx-auto">
        <Header />
        <Topic />
        <ScheduleGrid />
        <Instructions />
        <Footer />
      </main>
      <style>{`
        .bg-grid-cyan-500\\/10 {
          background-image: linear-gradient(to right, rgba(0, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 255, 255, 0.05) 1px, transparent 1px);
          background-size: 2rem 2rem;
        }
      `}</style>
    </div>
  );
}

export default App;
