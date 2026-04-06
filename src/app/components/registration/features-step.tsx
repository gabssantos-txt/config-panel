import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Checkbox } from '@/app/components/ui/checkbox';
import { Label } from '@/app/components/ui/label';

interface FeaturesStepProps {
  type: 'retailer' | 'partner' | 'incomm-brand';
  onNext: (features: string[]) => void;
  onBack: () => void;
}

export function FeaturesStep({ type, onNext, onBack }: FeaturesStepProps) {
  const typeLabel = type === 'retailer' ? 'retailer' : type === 'partner' ? 'partner' : 'InComm brand';

  const defaultRetailerFeatures = [
    'non-integrated-store',
    'integrated-store',
    'digital-activation',
    'digital-redemption',
  ];

  const partnerFeaturesList = [
    { id: 'b2b-digital-partners', label: 'B2B Digital Sales - Partners (Connect)' },
    { id: 'backoffice-access', label: 'Backoffice Access' },
    { id: 'non-integrated-partner', label: 'Non-integrated partner sales' },
  ];

  const retailerFeaturesList = [
    { id: 'non-integrated-store', label: 'Non-Integrated Store Operation' },
    { id: 'integrated-store', label: 'Integrated Store Operation' },
    { id: 'digital-activation', label: 'Digital Activation - Whitelabel' },
    { id: 'digital-redemption', label: 'Digital Redemption - Vtex E-commerce' },
    { id: 'franchise', label: 'Franchise' },
    { id: 'zift-operation', label: 'Zift Operation' },
    { id: 'b2b-digital-partners', label: 'B2B Digital Sales - Partners (Connect)' },
    { id: 'b2b-digital-platform', label: 'B2B Digital Sales - Platform' },
  ];

  const initialSelected = type === 'partner' 
    ? partnerFeaturesList.map(f => f.id)
    : type === 'incomm-brand'
    ? retailerFeaturesList.filter(f => f.id !== 'franchise').map(f => f.id)
    : defaultRetailerFeatures;

  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(initialSelected);

  const currentFeatures = type === 'partner' 
    ? partnerFeaturesList 
    : type === 'incomm-brand' 
    ? retailerFeaturesList.filter(f => f.id !== 'franchise')
    : retailerFeaturesList;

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

        <h1 className="text-4xl font-semibold text-gray-900 mb-12">The new {typeLabel} will have...</h1>

        {/* Features Grid */}
        <div className="grid grid-cols-2 gap-x-16 gap-y-6 mb-16">
          {currentFeatures.map((feature) => (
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
            className="px-8 py-3 bg-[#e61381] text-white hover:bg-[#c91171]"
            size="lg"
          >
            next
          </Button>
        </div>
      </div>
    </div>
  );
}
