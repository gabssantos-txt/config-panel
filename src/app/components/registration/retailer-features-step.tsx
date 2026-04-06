import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Checkbox } from '@/app/components/ui/checkbox';
import { Label } from '@/app/components/ui/label';

interface RetailerFeaturesStepProps {
  onNext: (features: string[]) => void;
  onBack: () => void;
}

export function RetailerFeaturesStep({ onNext, onBack }: RetailerFeaturesStepProps) {
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'non-integrated-store',
    'integrated-store',
    'digital-activation',
    'digital-rescue',
  ]);

  const features = [
    { id: 'non-integrated-store', label: 'Non-Integrated Store Operation' },
    { id: 'integrated-store', label: 'Integrated Store Operation' },
    { id: 'digital-activation', label: 'Digital Activation - Whitelabel' },
    { id: 'digital-rescue', label: 'Digital Rescue - Vtex E-commerce' },
    { id: 'franchise', label: 'Franchise' },
    { id: 'zift-operation', label: 'Zift Operation' },
    { id: 'b2b-digital-partners', label: 'B2B Digital Sales - Partners (Connect)' },
    { id: 'b2b-digital-platform', label: 'B2B Digital Sales - Platform' },
  ];

  const toggleFeature = (featureId: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(featureId)
        ? prev.filter((id) => id !== featureId)
        : [...prev, featureId]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8"
        >
          <ArrowLeft className="h-5 w-5" />
          Back
        </button>

        <h1 className="text-4xl font-semibold text-gray-900 mb-12">The new retailer will have...</h1>

        {/* Features Grid */}
        <div className="grid grid-cols-2 gap-x-16 gap-y-6 mb-16">
          {features.map((feature) => (
            <div key={feature.id} className="flex items-center space-x-3">
              <Checkbox
                id={feature.id}
                checked={selectedFeatures.includes(feature.id)}
                onCheckedChange={() => toggleFeature(feature.id)}
                className="w-5 h-5"
              />
              <Label htmlFor={feature.id} className="text-base cursor-pointer">
                {feature.label}
              </Label>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <Button
            onClick={() => onNext(selectedFeatures)}
            className="px-8 py-3 bg-black text-white hover:bg-gray-800"
            size="lg"
          >
            next
          </Button>
        </div>
      </div>
    </div>
  );
}