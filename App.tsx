import React, { useState, useCallback, useEffect } from 'react';
import type { Answers, Diagnosis } from './types';
import { generateDiagnosis } from './services/geminiService';
import { saveLead, sendReport, logError } from './services/n8nService';
import Questionnaire from './components/Questionnaire';
import DiagnosisReport from './components/DiagnosisReport';
import { WelcomeScreen } from './components/WelcomeScreen';
import { LoadingScreen } from './components/LoadingScreen';
import { ErrorScreen } from './components/ErrorScreen';

type AppState = 'welcome' | 'questionnaire' | 'generating' | 'diagnosis' | 'error';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('welcome');
  const [answers, setAnswers] = useState<Answers>({});
  const [diagnosis, setDiagnosis] = useState<Diagnosis | null>(null);
  const [loadingMessage, setLoadingMessage] = useState<string | undefined>(undefined);

  // Load saved answers on mount
  useEffect(() => {
    const savedAnswers = localStorage.getItem('muze_diagnosis_answers');
    if (savedAnswers) {
      try {
        setAnswers(JSON.parse(savedAnswers));
      } catch (e) {
        console.error("Failed to parse saved answers", e);
      }
    }
  }, []);

  const handleStart = () => {
    setAppState('questionnaire');
  };

  const generateWithRetry = async (finalAnswers: Answers) => {
    setAppState('generating');
    setLoadingMessage(undefined);

    let retries = 0;
    const maxRetries = 3;

    while (retries <= maxRetries) {
      try {
        const result = await generateDiagnosis(finalAnswers);
        setDiagnosis(result);

        // Send success event to N8N (includes report)
        try {
          await sendReport(finalAnswers, result.htmlReport);
        } catch (emailError) {
          console.error("Failed to send report to N8N:", emailError);
        }

        setAppState('diagnosis');
        // Clear saved answers on success
        localStorage.removeItem('muze_diagnosis_answers');
        return;
      } catch (error) {
        console.error(`Attempt ${retries + 1} failed:`, error);
        retries++;
        if (retries <= maxRetries) {
          setLoadingMessage(`Hubo un problema, reintentando generación... (Intento ${retries}/${maxRetries})`);
          await new Promise(resolve => setTimeout(resolve, 2000)); // Wait 2 seconds
        } else {
          console.error("All retries failed");
          // Log failure to N8N
          try {
            await logError(finalAnswers, error instanceof Error ? error.message : String(error));
          } catch (logErr) {
            console.error("Failed to log error to N8N:", logErr);
          }
          setAppState('error');
        }
      }
    }
  };

  const handleQuestionnaireComplete = useCallback(async (finalAnswers: Answers) => {
    setAnswers(finalAnswers);
    // Save to localStorage
    localStorage.setItem('muze_diagnosis_answers', JSON.stringify(finalAnswers));

    // Capture lead immediately
    try {
      await saveLead(finalAnswers);
    } catch (e) {
      console.error("Failed to save lead:", e);
    }

    await generateWithRetry(finalAnswers);
  }, []);

  const handleRetry = () => {
    generateWithRetry(answers);
  };

  const handleRestart = () => {
    setAnswers({});
    setDiagnosis(null);
    setAppState('welcome');
    setLoadingMessage(undefined);
    localStorage.removeItem('muze_diagnosis_answers');
  };

  const renderContent = () => {
    switch (appState) {
      case 'welcome':
        return <WelcomeScreen onStart={handleStart} />;
      case 'questionnaire':
        return <Questionnaire onComplete={handleQuestionnaireComplete} onGoHome={handleRestart} />;
      case 'generating':
        return <LoadingScreen customMessage={loadingMessage} />;
      case 'diagnosis':
        return diagnosis ? <DiagnosisReport diagnosis={diagnosis} answers={answers} onRestart={handleRestart} /> : <LoadingScreen />;
      case 'error':
        return <ErrorScreen onRetry={handleRetry} answers={answers} />;
      default:
        return <WelcomeScreen onStart={handleStart} />;
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4">
      <main className="w-full max-w-2xl mx-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;