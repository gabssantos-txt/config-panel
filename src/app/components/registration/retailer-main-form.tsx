import { useState, useEffect } from 'react';
import { ArrowLeft, Cloud, CloudOff, Check } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { cn } from '@/app/components/ui/utils';
import { DadosDoClienteTab } from '@/app/components/registration/tabs/dados-do-cliente-tab';
import { ChavesDeAcessoTab } from '@/app/components/registration/tabs/chaves-de-acesso-tab';
import { LojasTab } from '@/app/components/registration/tabs/lojas-tab';
import { LinhaDeProdutosTab } from '@/app/components/registration/tabs/linha-de-produtos-tab';
import { ParceirosTab } from '@/app/components/registration/tabs/parceiros-tab';
import { WhitelabelTab } from '@/app/components/registration/tabs/whitelabel-tab';
import { BackofficeTab } from '@/app/components/registration/tabs/backoffice-tab';

interface RetailerMainFormProps {
  initialData: any;
  onComplete: (data: any) => void;
  onBack: () => void;
}

type SyncStatus = 'idle' | 'saving' | 'saved' | 'error';

const tabs = [
  { id: 'dados-cliente', label: 'Client Data' },
  { id: 'chaves-acesso', label: 'Access Keys' },
  { id: 'lojas', label: 'Stores' },
  { id: 'linha-produtos', label: 'Product Lines' },
  { id: 'parceiros', label: 'Partners & Retailer permissions' },
  { id: 'whitelabel', label: 'Whitelabel' },
  { id: 'backoffice', label: 'Backoffice' },
];

export function RetailerMainForm({ initialData, onComplete, onBack }: RetailerMainFormProps) {
  const [activeTab, setActiveTab] = useState('dados-cliente');
  const [formData, setFormData] = useState<any>(initialData);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle');
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  // Auto-save effect
  useEffect(() => {
    if (syncStatus === 'idle') return;

    setSyncStatus('saving');
    const timer = setTimeout(() => {
      // Simulate save to backend
      setSyncStatus('saved');
      setLastSaved(new Date());

      // Reset to idle after showing saved status
      setTimeout(() => {
        setSyncStatus('idle');
      }, 2000);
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
      case 'saving':
        return <Cloud className="h-4 w-4 animate-pulse text-[#e61381]" />;
      case 'saved':
        return <Check className="h-4 w-4 text-green-600" />;
      case 'error':
        return <CloudOff className="h-4 w-4 text-red-500" />;
      default:
        return <Cloud className="h-4 w-4 text-gray-400" />;
    }
  };

  const getSyncStatusText = () => {
    switch (syncStatus) {
      case 'saving':
        return 'Saving...';
      case 'saved':
        return lastSaved ? `Saved at ${lastSaved.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}` : 'Saved';
      case 'error':
        return 'Error saving';
      default:
        return '';
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dados-cliente':
        return (
          <DadosDoClienteTab
            data={formData['dados-cliente'] || {}}
            onChange={(data) => handleTabDataChange('dados-cliente', data)}
          />
        );
      case 'chaves-acesso':
        return (
          <ChavesDeAcessoTab
            data={formData['chaves-acesso'] || {}}
            onChange={(data) => handleTabDataChange('chaves-acesso', data)}
          />
        );
      case 'lojas':
        return (
          <LojasTab
            data={formData['lojas'] || {}}
            onChange={(data) => handleTabDataChange('lojas', data)}
          />
        );
      case 'linha-produtos':
        return (
          <LinhaDeProdutosTab
            data={formData['linha-produtos'] || {}}
            onChange={(data) => handleTabDataChange('linha-produtos', data)}
          />
        );
      case 'parceiros':
        return (
          <ParceirosTab
            data={formData['parceiros'] || {}}
            onChange={(data) => handleTabDataChange('parceiros', data)}
          />
        );
      case 'whitelabel':
        return (
          <WhitelabelTab
            data={formData['whitelabel'] || {}}
            onChange={(data) => handleTabDataChange('whitelabel', data)}
          />
        );
      case 'backoffice':
        return (
          <BackofficeTab
            data={formData['backoffice'] || {}}
            onChange={(data) => handleTabDataChange('backoffice', data)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="h-5 w-5" />
              Back to Dashboard
            </button>
            {initialData.name && (
              <>
                <span className="text-gray-300">|</span>
                <h2 className="text-lg font-semibold text-gray-900">{initialData.name}</h2>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              {getSyncStatusIcon()}
              <span>{getSyncStatusText()}</span>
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
                  'px-6 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors',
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
      <div className="bg-white border-t border-gray-200 px-8 py-4">
        <div className="flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={handleSaveAndContinue}
            className="px-6"
          >
            save draft
          </Button>
          <Button
            onClick={handleSaveAndContinue}
            className="px-6 bg-[#e61381] text-white hover:bg-[#c91171]"
          >
            next
          </Button>
        </div>
      </div>
    </div>
  );
}