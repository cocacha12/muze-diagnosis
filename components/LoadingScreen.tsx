
import React, { useState, useEffect } from 'react';

const loadingMessages = [
    "Analizando tus procesos...",
    "Identificando cuellos de botella...",
    "Consultando a nuestra IA experta...",
    "Buscando oportunidades de optimización...",
    "Diseñando tu plan de acción...",
    "Maximizando el potencial ROI...",
    "Casi listo, estamos puliendo los detalles..."
];

interface LoadingScreenProps {
    customMessage?: string;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ customMessage }) => {
    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setMessageIndex(prevIndex => (prevIndex + 1) % loadingMessages.length);
        }, 2500);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center text-center bg-black/20 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl min-h-[50vh] animate-fade-in">
            <div className="w-16 h-16 border-4 border-muze-accent border-t-transparent rounded-full animate-spin mb-8"></div>
            <h2 className="text-3xl font-bold mb-4">Generando tu Diagnóstico Personalizado</h2>
            <div className="h-8">
                <p className="text-lg text-muze-secondary transition-opacity duration-500 animate-fade-in">
                    {customMessage || loadingMessages[messageIndex]}
                </p>
            </div>
        </div>
    );
};