import { useState, useEffect } from 'react';
import { ArrowLeft, Cloud, CloudOff, Check } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { cn } from '@/app/components/ui/utils';
import { DadosDoClienteTab } from '@/app/components/registration/tabs/dados-do-cliente-tab';
import { ChavesDeAcessoTab } from '@/app/components/registration/tabs/chaves-de-acesso-tab';
import { LinhaDeProdutosTab } from '@/app/components/registration/tabs/linha-de-produtos-tab';
import { ParceirosTab } from '@/app/components/registration/tabs/parceiros-tab';
import { WhitelabelTab } from '@/app/components/registration/tabs/whitelabel-tab';

interface InCommBrandMainFormProps {
  initialData: any;
  onComplete: (data: any) => void;
  onBack: () => void;
}

type SyncStatus = 'idle' | 'saving' | 'saved' | 'error';

const tabs = [
  { id: 'client-data', label: 'Client Data' },
  { id: 'access-keys', label: 'Access Keys' },
  { id: 'product-lines', label: 'Product Lines' },
  { id: 'partners-retailers', label: 'Partners & Retailers' },
  { id: 'whitelabel', label: 'Whitelabel' },
];

export function InCommBrandMainForm({ initialData, onComplete, onBack }: InCommBrandMainFormProps) {
  const [activeTab, setActiveTab] = useState('client-data');
  const [formData, setFormData] = useState<any>(initialData);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle');
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  // Auto-save effect
  useEffect(() => {
    if (syncStatus === 'idle') return;

    setSyncStatus('saving');
    const timer = setTimeout(() => {
      setSyncStatus('saved');
      setLastSaved(new Date());
      setTimeout(() => setSyncStatus('idle'), 2000);
    }, 1000);

    return () => clearTimeout(timer);
  }, [formData]);

  const handleTabDataChange = (tabId: string, data: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [tabId]: data,
    }));
    setSyncStatus('idle');
  };

  const handleSaveAndContinue = () => {
    onComplete(formData);
  };

  const getSyncStatusIcon = () => {
    switch (syncStatus) {
      case 'saving': return <Cloud className="h-4 w-4 animate-pulse text-[#e61381]" />;
      case 'saved': return <Check className="h-4 w-4 text-green-600" />;
      case 'error': return <CloudOff className="h-4 w-4 text-red-500" />;
      default: return <Cloud className="h-4 w-4 text-gray-400" />;
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'client-data':
        return (
          <DadosDoClienteTab
            data={formData['client-data'] || {}}
            onChange={(data) => handleTabDataChange('client-data', data)}
          />
        );
      case 'access-keys':
        return (
          <ChavesDeAcessoTab
            data={formData['access-keys'] || {}}
            onChange={(data) => handleTabDataChange('access-keys', data)}
          />
        );
      case 'product-lines':
        return (
          <LinhaDeProdutosTab
            data={formData['product-lines'] || {}}
            onChange={(data) => handleTabDataChange('product-lines', data)}
          />
        );
      case 'partners-retailers':
        return (
          <ParceirosTab
            data={formData['partners-retailers'] || {}}
            onChange={(data) => handleTabDataChange('partners-retailers', data)}
          />
        );
      case 'whitelabel':
        return (
          <WhitelabelTab
            data={formData['whitelabel'] || {}}
            onChange={(data) => handleTabDataChange('whitelabel', data)}
          />
        );
      default:
        return null;
    }
  };

  const handleNext = () => {
    const currentIndex = tabs.findIndex(t => t.id === activeTab);
    if (currentIndex < tabs.length - 1) {
      setActiveTab(tabs[currentIndex + 1].id);
    } else {
      handleSaveAndContinue();
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm z-10">
        <div className="px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              Back to Dashboard
            </button>
            {initialData.name && (
              <>
                <span className="text-gray-300">|</span>
                <h2 className="text-lg font-semibold text-gray-900">New InComm Brand: {initialData.name}</h2>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              {getSyncStatusIcon()}
              <span>{syncStatus === 'saving' ? 'Saving...' : lastSaved ? `Saved at ${lastSaved.toLocaleTimeString()}` : ''}</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-8">
          <div className="flex gap-1 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'px-6 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-all',
                  activeTab === tab.id
                    ? 'border-[#e61381] text-[#e61381] bg-white'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto pb-20">
        {renderTabContent()}
      </div>

      {/* Footer Actions */}
      <div className="bg-white border-t border-gray-200 px-8 py-4 flex items-center justify-between">
        <p className="text-sm text-gray-500 italic">All changes are saved automatically</p>
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={handleSaveAndContinue}>
            Save Draft
          </Button>
          <Button
            onClick={handleNext}
            className="bg-[#e61381] text-white hover:bg-[#c91171] min-w-[120px]"
          >
            {activeTab === tabs[tabs.length - 1].id ? 'Finish' : 'Next Step'}
          </Button>
        </div>
      </div>
    </div>
  );
}
