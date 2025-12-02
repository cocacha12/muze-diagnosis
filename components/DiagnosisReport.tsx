import React from 'react';
import type { Answers, Diagnosis } from '../types';

// FIX: Define the props interface for the component.
interface DiagnosisReportProps {
  diagnosis: Diagnosis;
  answers: Answers;
  onRestart: () => void;
}

const DiagnosisReport: React.FC<DiagnosisReportProps> = ({ diagnosis, answers, onRestart }) => {
  return (
    <div className="text-center bg-black/20 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl animate-fade-in-up">
      <h1 className="text-3xl md:text-4xl font-bold mb-4 text-muze-accent">¡Diagnóstico Completado!</h1>
      <p className="text-base text-muze-secondary mb-8 max-w-lg mx-auto">
        Gracias, {answers.nombre?.split(' ')[0]}. Hemos analizado tus respuestas. Aquí tienes un resumen preliminar:
      </p>

      <div className="bg-black/20 p-6 rounded-lg text-left border border-white/10 mb-8">
        <h2 className="text-xl font-semibold mb-4 border-b border-white/10 pb-3 text-gray-100">Resumen del Diagnóstico para {answers.empresa}</h2>
        <p className="text-muze-secondary whitespace-pre-wrap leading-relaxed">{diagnosis.summary}</p>
      </div>

      <div className="bg-green-900/40 p-6 rounded-lg border border-green-400/30 flex items-center gap-4">
        <div className="flex-shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div className="text-left">
            <h3 className="text-lg font-bold text-green-200 mb-1">Tu informe completo está en camino</h3>
            <p className="text-green-200/80 text-base">
              Hemos enviado el reporte detallado a tu correo: <strong>{answers.email}</strong>.
            </p>
        </div>
      </div>

      <button
        onClick={onRestart}
        className="mt-10 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold py-2 px-6 rounded-full text-base transition-all transform hover:scale-105"
      >
        Realizar otro diagnóstico
      </button>
    </div>
  );
};

export default DiagnosisReport;