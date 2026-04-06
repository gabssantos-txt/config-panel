import { useState, useEffect } from 'react';
import { PartnerMainForm } from '@/app/components/registration/partner-main-form';
import { RetailerLoadingStep } from '@/app/components/registration/retailer-loading-step';
import { FeaturesStep } from '@/app/components/registration/features-step';

interface PartnerRegistrationWizardProps {
  registrationName: string;
  registrationSegment: string;
  onClose: () => void;
  onComplete: (data: any) => void;
}

export function PartnerRegistrationWizard({
  registrationName,
  registrationSegment,
  onClose,
  onComplete,
}: PartnerRegistrationWizardProps) {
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
      type: 'partner',
    });
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-white">
      {currentStep === 'loading' && (
        <RetailerLoadingStep />
      )}

      {currentStep === 'features' && (
        <FeaturesStep
          type="partner"
          onNext={handleFeaturesNext}
          onBack={onClose}
        />
      )}

      {currentStep === 'main-form' && (
        <PartnerMainForm
          initialData={formData}
          onComplete={handleFormComplete}
          onBack={onClose}
        />
      )}
    </div>
  );
}
