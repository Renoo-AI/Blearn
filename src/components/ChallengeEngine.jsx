import { useState, lazy, Suspense } from 'react';
import { CheckCircle2, XCircle, ChevronRight, HelpCircle, ArrowRight, Lightbulb } from 'lucide-react';
import { useStore } from '../lib/store';
import { useNavigate } from 'react-router-dom';
import { AssistantBubble } from './AssistantBubble';

export function ChallengeEngine({ challenge, nextLevelId }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const { completeLevel } = useStore();
  const navigate = useNavigate();

  // Dynamically load the lab component if it exists
  const LabComponent = challenge.labComponent
    ? lazy(() => import(`../challenges/${challenge.labComponent}.jsx`).then(module => ({ default: module[challenge.labComponent] })))
    : null;

  let isCorrect = false;
  if (isSubmitted && selectedOption) {
     if (challenge.options) {
        const option = challenge.options.find(o => o.id === selectedOption);
        isCorrect = option ? option.isCorrect : false;
     } else {
        isCorrect = selectedOption === challenge.correctId;
     }
  }

  const handleSubmit = () => {
    if (!selectedOption) return;
    setIsSubmitted(true);

    let correct = false;
    if (challenge.options) {
       const option = challenge.options.find(o => o.id === selectedOption);
       correct = option ? option.isCorrect : false;
    } else {
       correct = selectedOption === challenge.correctId;
    }

    if (correct) {
      completeLevel(challenge.id, challenge.xpReward);
    }
  };

  const handleNext = () => {
    if (nextLevelId) {
      navigate(`/challenge/${nextLevelId}`);
      setSelectedOption(null);
      setIsSubmitted(false);
      setShowHint(false);
    } else {
      navigate('/worlds');
    }
  };

  const renderOptions = () => {
    if (challenge.type === 'interactive-lab' && LabComponent) {
      return (
        <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading lab environment...</div>}>
          <LabComponent
            selectedOption={selectedOption}
            setSelectedOption={setSelectedOption}
            isSubmitted={isSubmitted}
          />
        </Suspense>
      );
    }

    return (
        <div className="space-y-3">
          {challenge.options?.map((option) => (
            <button
              key={option.id}
              onClick={() => !isSubmitted && setSelectedOption(option.id)}
              disabled={isSubmitted}
              className={`w-full text-left p-5 rounded-2xl border-2 transition-all shadow-sm ${
                isSubmitted
                  ? option.isCorrect
                    ? 'border-success bg-success/5 shadow-success/10'
                    : selectedOption === option.id
                      ? 'border-error bg-error/5'
                      : 'border-border/50 bg-gray-50 opacity-60'
                  : selectedOption === option.id
                    ? 'border-primary bg-primary/5 shadow-md scale-[1.01]'
                    : 'border-border bg-surface hover:border-primary/50 hover:shadow-md'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`mt-0.5 w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors ${
                  isSubmitted
                    ? option.isCorrect
                      ? 'border-success text-success bg-success/20'
                      : selectedOption === option.id
                        ? 'border-error text-error bg-error/20'
                        : 'border-gray-300'
                    : selectedOption === option.id
                      ? 'border-primary bg-primary/20'
                      : 'border-gray-300'
                }`}>
                  {isSubmitted && option.isCorrect && <CheckCircle2 className="w-5 h-5 text-success absolute" />}
                  {isSubmitted && !option.isCorrect && selectedOption === option.id && <XCircle className="w-5 h-5 text-error absolute" />}
                  {!isSubmitted && selectedOption === option.id && <div className="w-2.5 h-2.5 bg-primary rounded-full" />}
                </div>
                <span className={`font-medium leading-relaxed ${isSubmitted && !option.isCorrect && selectedOption !== option.id ? 'text-gray-500' : 'text-textMain'}`}>
                  {option.text}
                </span>
              </div>
            </button>
          ))}
        </div>
    );
  };

  return (
    <div className="max-w-3xl mx-auto w-full pb-24">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-surface border border-border rounded-full text-xs font-bold text-textMuted uppercase tracking-wider shadow-sm">
                    Level {challenge.id} • {challenge.difficulty}
                </span>
            </div>
            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold shadow-sm">
                +{challenge.xpReward} XP
            </span>
        </div>

        <h1 className="text-3xl font-black text-textMain mb-4">{challenge.title}</h1>

        <div className="mb-6 p-5 bg-blue-50 border border-blue-100 rounded-2xl shadow-sm">
          <h3 className="text-xs font-bold text-primary uppercase tracking-wider mb-2">Lesson</h3>
          <p className="text-blue-900 leading-relaxed font-medium">{challenge.lesson}</p>
        </div>

        <AssistantBubble message={challenge.assistantMessage} />
      </div>

      <div className="mb-8 relative">
        {challenge.task && <h2 className="text-xl font-bold text-textMain mb-4">{challenge.task}</h2>}
        <div className="mb-6">
            {renderOptions()}
        </div>
      </div>

      {!isSubmitted && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            onClick={() => setShowHint(!showHint)}
            className="flex items-center gap-2 text-textMuted hover:text-textMain transition-colors text-sm font-bold bg-white px-4 py-2 rounded-xl border border-border shadow-sm"
          >
            <Lightbulb className={`w-5 h-5 ${showHint ? 'text-amber-500' : ''}`} />
            {showHint ? 'Hide Hint' : 'Get Hint'}
          </button>

          <button
            onClick={handleSubmit}
            disabled={!selectedOption}
            className={`w-full sm:w-auto px-10 py-3.5 rounded-xl font-bold transition-all shadow-sm text-lg ${
              selectedOption
                ? 'bg-primary text-white hover:bg-primaryHover hover:shadow-md hover:-translate-y-0.5'
                : 'bg-gray-100 border border-border text-gray-400 cursor-not-allowed'
            }`}
          >
            Confirm Decision
          </button>
        </div>
      )}

      {showHint && !isSubmitted && (
        <div className="mt-6">
          <AssistantBubble message={challenge.hint} isHint />
        </div>
      )}

      {isSubmitted && (
        <div className={`mt-8 p-6 md:p-8 rounded-3xl border shadow-lg ${isCorrect ? 'bg-success/5 border-success/30' : 'bg-error/5 border-error/30'}`}>
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className={`p-4 rounded-2xl flex-shrink-0 ${isCorrect ? 'bg-success/20 text-success' : 'bg-error/20 text-error'}`}>
              {isCorrect ? <CheckCircle2 className="w-10 h-10" /> : <XCircle className="w-10 h-10" />}
            </div>
            <div className="flex-1 w-full">
              <h3 className={`text-2xl font-black mb-3 ${isCorrect ? 'text-success' : 'text-error'}`}>
                {isCorrect ? 'Analysis Correct' : 'Analysis Incorrect'}
              </h3>

              <div className="bg-white p-5 rounded-2xl border border-border shadow-sm mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-textMuted mb-2">Technical Breakdown</h4>
                <p className="text-textMain leading-relaxed font-medium">
                  {challenge.explanation}
                </p>
              </div>

              {isCorrect ? (
                <button
                  onClick={handleNext}
                  className="flex items-center justify-center w-full gap-2 px-8 py-4 bg-primary text-white font-bold text-lg rounded-xl hover:bg-primaryHover transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                >
                  {nextLevelId ? 'Continue to Next Mission' : 'Return to Worlds'}
                  <ArrowRight className="w-6 h-6" />
                </button>
              ) : (
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="flex items-center justify-center w-full gap-2 px-8 py-4 bg-gray-100 text-textMain border border-border font-bold text-lg rounded-xl hover:bg-gray-200 transition-colors"
                >
                  Analyze Again
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
