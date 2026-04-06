import { useState, useEffect } from 'react';
import { RetailerSelectionStep } from '@/app/components/registration/retailer-selection-step';
import { FeaturesStep } from '@/app/components/registration/features-step';
import { RetailerLoadingStep } from '@/app/components/registration/retailer-loading-step';
import { RetailerMainForm } from '@/app/components/registration/retailer-main-form';

interface RetailerRegistrationWizardProps {
  registrationName: string;
  registrationSegment: string;
  onClose: () => void;
  onComplete: (data: any) => void;
}

export function RetailerRegistrationWizard({
  registrationName,
  registrationSegment,
  onClose,
  onComplete,
}: RetailerRegistrationWizardProps) {
  const [currentStep, setCurrentStep] = useState<'features' | 'loading' | 'main-form'>('features');
  const [formData, setFormData] = useState<any>({
    name: registrationName,
    segment: registrationSegment,
    type: 'retailer',
  });

  const handleFeaturesNext = (features: string[]) => {
    setFormData((prev: any) => ({ ...prev, features }));
    setCurrentStep('loading');
  };

  useEffect(() => {
    if (currentStep === 'loading') {
      const timer = setTimeout(() => {
        setCurrentStep('main-form');
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  const handleFormComplete = (data: any) => {
    onComplete({
      ...formData,
      ...data,
    });
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-white">
      {currentStep === 'features' && (
        <FeaturesStep type="retailer" onNext={handleFeaturesNext} onBack={onClose} />
      )}

      {currentStep === 'loading' && (
        <RetailerLoadingStep />
      )}

      {currentStep === 'main-form' && (
        <RetailerMainForm
          initialData={formData}
          onComplete={handleFormComplete}
          onBack={onClose}
        />
      )}
    </div>
  );
}
