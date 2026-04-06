import { useState, useEffect } from 'react';
import { InCommBrandMainForm } from '@/app/components/registration/incomm-brand-main-form';
import { RetailerLoadingStep } from '@/app/components/registration/retailer-loading-step';
import { FeaturesStep } from '@/app/components/registration/features-step';

interface InCommBrandRegistrationWizardProps {
  registrationName: string;
  registrationSegment: string;
  onClose: () => void;
  onComplete: (data: any) => void;
}

export function InCommBrandRegistrationWizard({
  registrationName,
  registrationSegment,
  onClose,
  onComplete,
}: InCommBrandRegistrationWizardProps) {
  const [currentStep, setCurrentStep] = useState<'loading' | 'features' | 'main-form'>('loading');
  
  const [formData, setFormData] = useState<any>({
    name: registrationName,
    segment: registrationSegment,
    'client-data': {
      id: registrationName,
      name: registrationName,
    }
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentStep('features');
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleFeaturesNext = (features: string[]) => {
    setFormData((prev: any) => ({ ...prev, features }));
    setCurrentStep('main-form');
  };

  const handleFormComplete = (data: any) => {
    onComplete({
      ...formData,
      ...data,
      type: 'incomm-brand',
    });
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-white">
      {currentStep === 'loading' && (
        <RetailerLoadingStep />
      )}

      {currentStep === 'features' && (
        <FeaturesStep
          type="incomm-brand"
          onNext={handleFeaturesNext}
          onBack={onClose}
        />
      )}

      {currentStep === 'main-form' && (
        <InCommBrandMainForm
          initialData={formData}
          onComplete={handleFormComplete}
          onBack={onClose}
        />
      )}
    </div>
  );
}
