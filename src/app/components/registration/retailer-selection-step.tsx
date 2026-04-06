import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/app/components/ui/radio-group';
import { Label } from '@/app/components/ui/label';

interface RetailerSelectionStepProps {
  onNext: (type: string) => void;
  onBack: () => void;
}

export function RetailerSelectionStep({ onNext, onBack }: RetailerSelectionStepProps) {
  const [selectedType, setSelectedType] = useState('retailer');

  const stepIndicators = [
    { step: 1, active: true, completed: true },
    { step: 2, active: true, completed: false },
    { step: 3, active: false, completed: false },
    { step: 4, active: false, completed: false },
    { step: 5, active: false, completed: false },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8"
        >
          <ArrowLeft className="h-5 w-5" />
          Voltar
        </button>

        <h1 className="text-4xl font-semibold text-gray-900 mb-12">O que você irá cadastrar?</h1>

        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-4 mb-16">
          {stepIndicators.map((indicator, idx) => (
            <div key={idx} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    indicator.completed
                      ? 'bg-black text-white'
                      : indicator.active
                      ? 'bg-black text-white'
                      : 'bg-gray-200 text-gray-400'
                  }`}
                >
                  {indicator.completed ? (
                    <span className="text-lg">✓</span>
                  ) : (
                    <span className="w-4 h-4 rounded-full bg-current"></span>
                  )}
                </div>
                <span className="text-xs mt-2 text-gray-600">Step {indicator.step}</span>
              </div>
              {idx < stepIndicators.length - 1 && (
                <div className="w-16 h-0.5 bg-gray-300 mx-2 mb-6"></div>
              )}
            </div>
          ))}
        </div>

        {/* Options */}
        <RadioGroup value={selectedType} onValueChange={setSelectedType} className="space-y-4 mb-16">
          <div className="flex items-center space-x-3">
            <RadioGroupItem value="retailer" id="retailer" className="w-5 h-5" />
            <Label htmlFor="retailer" className="text-lg cursor-pointer">
              Novo Varejista
            </Label>
          </div>
          <div className="flex items-center space-x-3">
            <RadioGroupItem value="partner" id="partner" className="w-5 h-5" />
            <Label htmlFor="partner" className="text-lg cursor-pointer">
              Novo Parceiro
            </Label>
          </div>
          <div className="flex items-center space-x-3">
            <RadioGroupItem value="incomm-brand" id="incomm-brand" className="w-5 h-5" />
            <Label htmlFor="incomm-brand" className="text-lg cursor-pointer">
              Nova Marca InComm/Terceiros
            </Label>
          </div>
        </RadioGroup>

        <div className="flex justify-center">
          <Button
            onClick={() => onNext(selectedType)}
            className="px-8 py-3 bg-black text-white hover:bg-gray-800"
            size="lg"
          >
            próximo
          </Button>
        </div>
      </div>
    </div>
  );
}
