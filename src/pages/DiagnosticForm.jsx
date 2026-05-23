import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { dimensions, likertScale } from '../data/questions';
import { calculateDimensionScores } from '../utils/scoring';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';

const DiagnosticForm = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = parseInt(localStorage.getItem('current_step')) || useState(0);
  
  // Format: { [dimensionId]: { [questionId]: score (1-5) } }
  const [answers, setAnswers] = useState(() => {
    const saved = localStorage.getItem('diagnostic_answers');
    if (saved) return JSON.parse(saved);
    
    const initial = {};
    dimensions.forEach(d => { initial[d.id] = {}; });
    return initial;
  });

  useEffect(() => {
    // Verificar si hay datos de empresa
    if (!localStorage.getItem('company_data')) {
      navigate('/registro');
    }
  }, [navigate]);

  useEffect(() => {
    localStorage.setItem('diagnostic_answers', JSON.stringify(answers));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answers]);

  const currentDimension = dimensions[currentStep];
  
  const handleAnswer = (questionId, value) => {
    setAnswers(prev => ({
      ...prev,
      [currentDimension.id]: {
        ...prev[currentDimension.id],
        [questionId]: value
      }
    }));
  };

  const isStepComplete = () => {
    const answeredCount = Object.keys(answers[currentDimension.id] || {}).length;
    return answeredCount === currentDimension.questions.length;
  };

  const handleNext = () => {
    if (!isStepComplete()) return;
    if (currentStep < dimensions.length - 1) {
      setCurrentStep(s => s + 1);
      window.scrollTo(0, 0);
    } else {
      finishDiagnostic();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(s => s - 1);
      window.scrollTo(0, 0);
    }
  };

  const finishDiagnostic = () => {
    const scores = calculateDimensionScores(answers);
    localStorage.setItem('diagnostic_scores', JSON.stringify(scores));
    navigate('/resultados');
  };

  const progressPercentage = Math.round(((currentStep) / dimensions.length) * 100);

  return (
    <div className="flex-1 bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-500">Paso {currentStep + 1} de {dimensions.length}</span>
            <span className="text-sm font-medium text-primary">{progressPercentage}% Completado</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div className="bg-secondary h-2.5 rounded-full transition-all duration-500" style={{ width: `${progressPercentage}%` }}></div>
          </div>
        </div>

        {/* Dimension Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6 text-center">
          <h2 className="text-2xl font-bold text-gray-900">{currentDimension.title}</h2>
          <p className="mt-2 text-gray-600">{currentDimension.description}</p>
        </div>

        {/* Questions */}
        <div className="space-y-6">
          {currentDimension.questions.map((q, idx) => (
            <div key={q.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 transition-all hover:border-blue-200 hover:shadow-md">
              <h3 className="text-lg font-medium text-gray-900 mb-4">{idx + 1}. {q.text}</h3>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                {likertScale.map(option => {
                  const isSelected = answers[currentDimension.id]?.[q.id] === option.value;
                  return (
                    <label 
                      key={option.value}
                      className={`relative flex flex-col items-center p-3 cursor-pointer rounded-lg border-2 transition-all ${
                        isSelected 
                          ? 'border-primary bg-blue-50 text-primary' 
                          : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <input 
                        type="radio" 
                        name={q.id} 
                        value={option.value} 
                        checked={isSelected}
                        onChange={() => handleAnswer(q.id, option.value)}
                        className="sr-only"
                      />
                      <span className="text-lg font-bold mb-1">{option.value}</span>
                      <span className="text-xs text-center leading-tight">{option.label}</span>
                      {isSelected && (
                        <div className="absolute -top-2 -right-2 bg-primary text-white rounded-full p-0.5">
                          <Check size={14} />
                        </div>
                      )}
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="mt-8 flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <button
            onClick={handlePrev}
            disabled={currentStep === 0}
            className={`flex items-center px-4 py-2 text-sm font-medium rounded-md ${
              currentStep === 0 
                ? 'text-gray-400 cursor-not-allowed' 
                : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
            }`}
          >
            <ArrowLeft size={16} className="mr-2" /> Anterior
          </button>
          
          <button
            onClick={handleNext}
            disabled={!isStepComplete()}
            className={`flex items-center px-6 py-3 text-base font-medium rounded-md transition-colors ${
              !isStepComplete()
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-primary text-white hover:bg-primary-dark shadow-sm'
            }`}
          >
            {currentStep === dimensions.length - 1 ? 'Finalizar y Ver Resultados' : 'Siguiente Paso'} 
            {currentStep < dimensions.length - 1 && <ArrowRight size={18} className="ml-2" />}
          </button>
        </div>

      </div>
    </div>
  );
};

export default DiagnosticForm;
