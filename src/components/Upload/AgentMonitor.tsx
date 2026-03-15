import { useEffect, useState } from 'react';
import { CheckCircle, Loader2, Shield, FileSearch, PenTool, Scale, Sparkles } from 'lucide-react';
import { analysisSteps } from '../../data/mockData';

interface AgentMonitorProps {
  onComplete: () => void;
}

const stepIcons = [Shield, FileSearch, PenTool, Scale, Sparkles];

export default function AgentMonitor({ onComplete }: AgentMonitorProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [steps, setSteps] = useState(analysisSteps.map(s => ({ ...s, completed: false })));

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        const next = prev + 1;
        if (next >= steps.length) {
          clearInterval(interval);
          setTimeout(onComplete, 1500);
          return prev;
        }
        return next;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [onComplete, steps.length]);

  useEffect(() => {
    setSteps((prev) =>
      prev.map((step, index) => ({
        ...step,
        completed: index < currentStep,
      }))
    );
  }, [currentStep]);

  return (
    <div className="max-w-xl mx-auto">
      <div className="card p-8">
        <div className="flex items-center justify-center mb-8">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center">
              <Sparkles className="w-10 h-10 text-white animate-pulse" />
            </div>
            <div className="absolute inset-0 rounded-full border-4 border-secondary animate-ping opacity-20"></div>
          </div>
        </div>

        <h2 className="text-xl font-bold text-center text-gray-800 mb-2">
          AIエージェントが解析中...
        </h2>
        <p className="text-center text-gray-500 mb-8">
          製造記録の内容を詳細に分析しています
        </p>

        <div className="space-y-4">
          {steps.map((step, index) => {
            const Icon = stepIcons[index];
            const isActive = index === currentStep;
            const isCompleted = step.completed;

            return (
              <div
                key={step.id}
                className={`flex items-center gap-4 p-4 rounded-lg transition-all ${
                  isActive
                    ? 'bg-blue-50 border border-secondary'
                    : isCompleted
                    ? 'bg-green-50'
                    : 'bg-gray-50'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    isCompleted
                      ? 'bg-success text-white'
                      : isActive
                      ? 'bg-secondary text-white'
                      : 'bg-gray-200 text-gray-400'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : isActive ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Icon className="w-5 h-5" />
                  )}
                </div>
                <span
                  className={`font-medium ${
                    isCompleted
                      ? 'text-success'
                      : isActive
                      ? 'text-secondary'
                      : 'text-gray-400'
                  }`}
                >
                  {step.message}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-8">
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-secondary transition-all duration-500 ease-out"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>
          <p className="text-center text-sm text-gray-500 mt-2">
            {Math.round(((currentStep + 1) / steps.length) * 100)}% 完了
          </p>
        </div>
      </div>
    </div>
  );
}
