import { useState } from 'react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { ArrowLeft, ArrowRight, Check, Calculator, Calendar, DollarSign, ListChecks } from 'lucide-react';
import { cn } from '@/app/components/ui/utils';

interface FinancialRuleRegistrationWizardProps {
  onClose: () => void;
  onComplete: (data: any) => void;
}

export function FinancialRuleRegistrationWizard({ onClose, onComplete }: FinancialRuleRegistrationWizardProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    ruleName: '',
    startDate: '',
    endDate: '',
    retailer: '',
    product: '',
    channel: '',
    billingModality: '',
    transferModality: '',
    financialResponsibility: '',
    billingIssuer: '',
    billingType: '',
    commissionPercentage: '',
    scalability: 'Fixed',
    minLimit: '',
    maxLimit: ''
  });

  const steps = [
    { id: 1, name: 'General Information', icon: Calendar },
    { id: 2, name: 'Product & Context', icon: ListChecks },
    { id: 3, name: 'Financial Setup', icon: DollarSign },
    { id: 4, name: 'Commission & Limits', icon: Calculator },
  ];

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
    else onComplete(formData);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    else onClose();
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="ruleName">Rule Name</Label>
              <Input
                id="ruleName"
                value={formData.ruleName}
                onChange={(e) => setFormData({ ...formData, ruleName: e.target.value })}
                placeholder="e.g., Seasonal Promo 2025"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="startDate">Start Date</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="endDate">End Date</Label>
                <Input
                  id="endDate"
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="retailer">Retailer</Label>
              <Select 
                value={formData.retailer}
                onValueChange={(v) => setFormData({ ...formData, retailer: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select retailer" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="RetailCo">RetailCo</SelectItem>
                  <SelectItem value="Global Partners">Global Partners</SelectItem>
                  <SelectItem value="Retail Solutions">Retail Solutions</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="product">Product</Label>
                <Select 
                  value={formData.product}
                  onValueChange={(v) => setFormData({ ...formData, product: v })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select product" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Gift Card Digital">Gift Card Digital</SelectItem>
                    <SelectItem value="Gift Card Physical">Gift Card Physical</SelectItem>
                    <SelectItem value="All Products">All Products</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="channel">Transaction Channel</Label>
                <Select 
                  value={formData.channel}
                  onValueChange={(v) => setFormData({ ...formData, channel: v })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select channel" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Retail">Retail (Store)</SelectItem>
                    <SelectItem value="Corporate">Corporate</SelectItem>
                    <SelectItem value="Ecommerce">Ecommerce</SelectItem>
                    <SelectItem value="Whitelabel">Whitelabel</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="billingModality">Billing Modality</Label>
                <Select 
                  value={formData.billingModality}
                  onValueChange={(v) => setFormData({ ...formData, billingModality: v })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select modality" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pre-paid">Pre-paid</SelectItem>
                    <SelectItem value="Post-paid">Post-paid</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="transferModality">Transfer Modality</Label>
                <Select 
                  value={formData.transferModality}
                  onValueChange={(v) => setFormData({ ...formData, transferModality: v })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select modality" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Direct">Direct Transfer</SelectItem>
                    <SelectItem value="Indirect">Indirect Transfer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="financialResponsibility">Responsible for Loss</Label>
                <Select 
                  value={formData.financialResponsibility}
                  onValueChange={(v) => setFormData({ ...formData, financialResponsibility: v })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select responsible" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Client">Client</SelectItem>
                    <SelectItem value="Retailer">Retailer</SelectItem>
                    <SelectItem value="Partner">Partner</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="billingIssuer">Billing Issuer</Label>
                <Select 
                  value={formData.billingIssuer}
                  onValueChange={(v) => setFormData({ ...formData, billingIssuer: v })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select issuer" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Client">Client</SelectItem>
                    <SelectItem value="System">System Platform</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label>Billing Applied to Client</Label>
              <div className="grid grid-cols-2 gap-4 mt-2">
                <button
                  onClick={() => setFormData({ ...formData, billingType: 'Fixed' })}
                  className={cn(
                    "p-4 border rounded-lg text-left transition-colors",
                    formData.billingType === 'Fixed' ? "border-[#e61381] bg-pink-50" : "border-gray-200 hover:border-gray-300"
                  )}
                >
                  <p className="font-semibold text-sm">Fixed Monthly Fee</p>
                  <p className="text-xs text-gray-500 mt-1">Charged regardless of volume</p>
                </button>
                <button
                  onClick={() => setFormData({ ...formData, billingType: 'Variable' })}
                  className={cn(
                    "p-4 border rounded-lg text-left transition-colors",
                    formData.billingType === 'Variable' ? "border-[#e61381] bg-pink-50" : "border-gray-200 hover:border-gray-300"
                  )}
                >
                  <p className="font-semibold text-sm">Variable Fee (Transactional)</p>
                  <p className="text-xs text-gray-500 mt-1">Charged per transaction volume</p>
                </button>
              </div>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 mb-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Commission Setup</p>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <Label htmlFor="commissionPercentage">Commission %</Label>
                  <div className="relative">
                    <Input
                      id="commissionPercentage"
                      type="number"
                      step="0.01"
                      value={formData.commissionPercentage}
                      onChange={(e) => setFormData({ ...formData, commissionPercentage: e.target.value })}
                      placeholder="0.00"
                      className="pr-8"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">%</span>
                  </div>
                </div>
                <div className="flex-1">
                  <Label htmlFor="scalability">Scalability Type</Label>
                  <Select 
                    value={formData.scalability}
                    onValueChange={(v) => setFormData({ ...formData, scalability: v })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Fixed">Fixed Percentage</SelectItem>
                      <SelectItem value="Regressive">Regressive Scale</SelectItem>
                      <SelectItem value="Progressive">Progressive Scale</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="minLimit">Min. Transaction Limit</Label>
                <Input
                  id="minLimit"
                  type="number"
                  value={formData.minLimit}
                  onChange={(e) => setFormData({ ...formData, minLimit: e.target.value })}
                  placeholder="R$ 0,00"
                />
              </div>
              <div>
                <Label htmlFor="maxLimit">Max. Transaction Limit</Label>
                <Input
                  id="maxLimit"
                  type="number"
                  value={formData.maxLimit}
                  onChange={(e) => setFormData({ ...formData, maxLimit: e.target.value })}
                  placeholder="No limit"
                />
              </div>
            </div>

            <div className="p-4 bg-blue-50 rounded-lg text-xs text-blue-800">
              <p className="font-semibold mb-1">Scale Calculation Logic:</p>
              <p>Total = (Transaction Total - Deductions) * Scaled Percentage based on volume ranges defined for the retailer.</p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-4xl mx-auto py-12 px-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">New Financial Rule</h1>
            <p className="text-gray-500 mt-2">Follow the steps to configure the financial parameters according to the flowchart.</p>
          </div>
          <Button variant="ghost" onClick={onClose} className="text-gray-500">Cancel</Button>
        </div>

        {/* Stepper */}
        <div className="flex items-center justify-between mb-12 relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 -z-10" />
          {steps.map((s) => {
            const Icon = s.icon;
            const isActive = step === s.id;
            const isCompleted = step > s.id;
            return (
              <div key={s.id} className="flex flex-col items-center bg-white px-4">
                <div className={cn(
                  "h-10 w-10 rounded-full flex items-center justify-center border-2 transition-all duration-300",
                  isActive ? "border-[#e61381] bg-[#e61381] text-white shadow-lg" : 
                  isCompleted ? "border-green-600 bg-green-600 text-white" : 
                  "border-gray-200 bg-white text-gray-400"
                )}>
                  {isCompleted ? <Check className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                </div>
                <span className={cn(
                  "text-xs mt-2 font-medium transition-colors duration-300",
                  isActive ? "text-[#e61381]" : isCompleted ? "text-green-600" : "text-gray-400"
                )}>
                  {s.name}
                </span>
              </div>
            );
          })}
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
          <div className="mb-8">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <span className="flex items-center justify-center h-6 w-6 rounded-full bg-pink-100 text-[#e61381] text-xs font-bold">
                {step}
              </span>
              {steps[step-1].name}
            </h3>
            <div className="h-1 w-full bg-gray-100 mt-4 rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#e61381] transition-all duration-500" 
                style={{ width: `${(step / steps.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="min-h-[300px]">
            {renderStepContent()}
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-gray-100">
            <Button variant="outline" onClick={handleBack} className="w-32">
              <ArrowLeft className="h-4 w-4 mr-2" />
              {step === 1 ? 'Discard' : 'Back'}
            </Button>
            <Button onClick={handleNext} className="w-32 bg-[#e61381] hover:bg-[#c91171] text-white">
              {step === 4 ? 'Complete' : 'Next'}
              {step !== 4 && <ArrowRight className="h-4 w-4 ml-2" />}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
