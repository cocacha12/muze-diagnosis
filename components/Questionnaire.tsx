import React, { useState, useEffect, useRef } from 'react';
import type { Answers } from '../types';
import { QuestionType } from '../types';
import { QUESTIONS } from '../constants';

interface QuestionnaireProps {
  onComplete: (answers: Answers) => void;
  onGoHome: () => void;
}

const Questionnaire: React.FC<QuestionnaireProps> = ({ onComplete, onGoHome }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [currentValue, setCurrentValue] = useState('');

  const currentQuestion = QUESTIONS[currentQuestionIndex];
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, [currentQuestionIndex]);

  const handleNext = () => {
    if (currentValue.trim() === '' && currentQuestion.type !== QuestionType.CHOICE && !currentQuestion.optional) return;
    const newAnswers = { ...answers, [currentQuestion.id]: currentValue };
    setAnswers(newAnswers);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setCurrentValue('');
    } else {
      onComplete(newAnswers);
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      const prevQuestionIndex = currentQuestionIndex - 1;
      setCurrentQuestionIndex(prevQuestionIndex);
      setCurrentValue(answers[QUESTIONS[prevQuestionIndex].id] || '');
    }
  };

  const handleChoice = (option: string) => {
    setCurrentValue(option);
    const newAnswers = { ...answers, [currentQuestion.id]: option };
    setAnswers(newAnswers);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setTimeout(() => {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setCurrentValue('');
      }, 300);
    } else {
      setTimeout(() => onComplete(newAnswers), 300);
    }
  };

  const progress = ((currentQuestionIndex) / (QUESTIONS.length - 1)) * 100;
  const questionText = typeof currentQuestion.text === 'function' ? currentQuestion.text(answers) : currentQuestion.text;

  return (
    <div className="flex flex-col w-full max-w-2xl mx-auto bg-black/20 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-fade-in-up">
      <div className="w-full bg-black/20 h-2">
        <div className="bg-muze-accent h-2" style={{ width: `${progress}%`, transition: 'width 0.5s cubic-bezier(0.25, 1, 0.5, 1)' }}></div>
      </div>

      <header className="w-full flex items-center justify-between p-4 border-b border-white/10">
        <button onClick={onGoHome} className="flex items-center gap-1.5 text-muze-secondary hover:text-white transition-colors text-sm p-2 rounded-lg hover:bg-white/10" title="Volver al inicio">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <img src="https://blog.muze.cl/wp-content/uploads/2025/09/muzew_aiconsulting-1.png" alt="Muze AI Logo" className="h-7" />
        <div className="w-12"></div>
      </header>

      <div className="p-6 md:p-8 min-h-[350px] flex flex-col justify-center">
        <div key={currentQuestionIndex} className="animate-fade-in">
          <label className="text-xl md:text-2xl font-semibold text-gray-100 mb-8 block leading-snug">
            <span className="text-muze-accent mr-2">{currentQuestionIndex + 1}.</span>
            {questionText}
          </label>

          {currentQuestion.type === QuestionType.CHOICE && currentQuestion.options ? (
            <div className="flex flex-col space-y-3">
              {currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleChoice(option)}
                  className="w-full text-left p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-muze-accent hover:text-black hover:border-muze-accent transition-all duration-200 text-base focus:outline-none focus:ring-2 focus:ring-muze-accent/80"
                >
                  {option}
                </button>
              ))}
            </div>
          ) : (
            <div>
              {currentQuestion.type === QuestionType.TEXTAREA ? (
                <textarea
                  ref={inputRef as React.RefObject<HTMLTextAreaElement>}
                  value={currentValue}
                  onChange={(e) => setCurrentValue(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleNext(); } }}
                  placeholder={currentQuestion.placeholder}
                  rows={4}
                  className="w-full bg-black/20 border-2 border-white/20 rounded-lg p-3 text-base focus:border-muze-accent focus:ring-2 focus:ring-muze-accent/50 outline-none transition-all duration-200"
                />
              ) : (
                <input
                  ref={inputRef as React.RefObject<HTMLInputElement>}
                  type={currentQuestion.type}
                  value={currentValue}
                  onChange={(e) => setCurrentValue(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleNext(); }}
                  placeholder={currentQuestion.placeholder}
                  className="w-full bg-black/20 border-2 border-white/20 rounded-lg p-3 text-base focus:border-muze-accent focus:ring-2 focus:ring-muze-accent/50 outline-none transition-all duration-200"
                />
              )}
            </div>
          )}
        </div>
      </div>

      {currentQuestion.type !== QuestionType.CHOICE && (
        <footer className="p-6 bg-black/20 border-t border-white/10 mt-auto flex items-center justify-end gap-4">
          {currentQuestionIndex > 0 && (
            <button
              onClick={handleBack}
              className="bg-transparent border border-muze-secondary text-muze-secondary hover:bg-muze-secondary/20 font-bold py-2 px-6 rounded-full text-base transition-all transform hover:scale-105"
            >
              Atrás
            </button>
          )}
          <button
            onClick={handleNext}
            className="bg-muze-accent hover:bg-muze-accent-hover text-black font-bold py-2 px-6 rounded-full text-base transition-transform transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={currentValue.trim() === '' && !currentQuestion.optional}
          >
            {currentValue.trim() === '' && currentQuestion.optional ? 'Omitir' : 'Siguiente'}
          </button>
        </footer>
      )}
    </div>
  );
};

export default Questionnaire;