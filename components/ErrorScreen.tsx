import React from 'react';
import type { Answers } from '../types';

interface ErrorScreenProps {
    onRetry: () => void;
    answers: Answers;
}

export const ErrorScreen: React.FC<ErrorScreenProps> = ({ onRetry }) => {
    return (
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center max-w-2xl mx-auto border border-gray-100">
            <div className="mb-6 flex justify-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">
                No pudimos generar tu reporte
            </h2>

            <p className="text-gray-600 mb-8 text-lg">
                Hubo un problema al conectar con nuestra IA. No te preocupes, tus respuestas están a salvo.
            </p>

            <div className="flex flex-col gap-4 max-w-md mx-auto">
                <button
                    onClick={onRetry}
                    className="w-full py-4 px-6 bg-black text-white rounded-xl font-medium text-lg hover:bg-gray-800 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.058M20.477 5A10.001 10.001 0 0010 5m10 0V4m-2.477 15A10.001 10.001 0 0114 20m0 0v1m-6-1a10.001 10.001 0 01-5.477-5" />
                    </svg>
                    Intentar nuevamente
                </button>
            </div>

            <p className="mt-8 text-sm text-gray-500">
                Si el problema persiste, por favor contáctanos en <a href="mailto:soporte@muze.cl" className="text-blue-600 hover:underline">soporte@muze.cl</a>.
            </p>
        </div>
    );
};
