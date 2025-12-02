import React from 'react';

interface WelcomeScreenProps {
  onStart: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="text-center flex flex-col items-center justify-center bg-black/20 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl animate-fade-in">
       <img src="https://blog.muze.cl/wp-content/uploads/2025/09/muzew_aiconsulting-1.png" alt="Muze AI Consulting Logo" className="w-40 mb-8" />
      <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Diagnóstico de Automatización con IA</h1>
      <p className="text-md md:text-lg text-muze-secondary mb-10 max-w-xl">
        Responde unas breves preguntas y nuestra IA analizará tus procesos para entregarte un plan de acción gratuito y personalizado.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 mb-4">
        <button
          onClick={onStart}
          className="bg-muze-accent hover:bg-muze-accent-hover text-black font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 shadow-lg animate-pulse-glow"
        >
          Comenzar Diagnóstico
        </button>
      </div>
      <p className="text-sm text-gray-500">Valorado en 1.500 USD</p>
      
      <div className="mt-16 w-full max-w-xl border-t border-white/10 pt-8">
        <p className="text-sm text-muze-secondary uppercase tracking-widest mb-6">Tecnologías con las que trabajamos</p>
        <div className="flex justify-center items-center gap-8 md:gap-12 flex-wrap">
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Microsoft_logo_%282012%29.svg/2560px-Microsoft_logo_%282012%29.svg.png" alt="Microsoft" className="h-7 md:h-8 grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all duration-300" />
          <img src="https://dapulse-res.cloudinary.com/image/upload/f_auto,q_auto/remote_mondaycom_static/img/monday-logo-x2.png" alt="Monday.com" className="h-8 md:h-9 grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all duration-300" />
          <img src="https://blog.muze.cl/wp-content/uploads/2025/10/5e40b071bd53aea08d60c8eb4e029896.png" alt="n8n" className="h-7 md:h-8 grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all duration-300" />
        </div>
      </div>

       <div className="mt-12 w-full max-w-xl border-t border-white/10 pt-8">
        <div className="flex flex-col items-center justify-center gap-4">
            <p className="text-sm text-muze-secondary">Somos orgullosos miembros del</p>
            <img src="https://blog.muze.cl/wp-content/uploads/2025/10/nvidia-inception-program-badge-rgb-for-screen.png" alt="Nvidia Inception Program" className="h-14 md:h-16 opacity-80 hover:opacity-100 transition-opacity duration-300" />
        </div>
      </div>
    </div>
  );
};