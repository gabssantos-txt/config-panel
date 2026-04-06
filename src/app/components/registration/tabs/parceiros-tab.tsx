import { useState, useEffect } from 'react';
import { Search, ArrowLeft, Upload } from 'lucide-react';
import { Input } from '@/app/components/ui/input';
import { Checkbox } from '@/app/components/ui/checkbox';
import { Label } from '@/app/components/ui/label';
import { Button } from '@/app/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/app/components/ui/radio-group';

interface ParceirosTabProps {
  data: any;
  onChange: (data: any) => void;
}

interface ProductLineConfig {
  id: string;
  name: string;
  selectedPartners: string[];
  processorMode: 'all' | 'individual';
  globalProcessor?: string;
  individualProcessors?: Record<string, string>;
}

export function ParceirosTab({ data, onChange }: ParceirosTabProps) {
  const [view, setView] = useState<'list' | 'configure'>('list');
  const [currentProductLine, setCurrentProductLine] = useState<ProductLineConfig | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [productLines, setProductLines] = useState<ProductLineConfig[]>(
    data.productLineConfigs || [
      { 
        id: '1', 
        name: 'Product Line', 
        selectedPartners: [],
        processorMode: 'all',
        globalProcessor: '',
        individualProcessors: {}
      },
      { 
        id: '2', 
        name: 'Product Line', 
        selectedPartners: [],
        processorMode: 'all',
        globalProcessor: '',
        individualProcessors: {}
      },
      { 
        id: '3', 
        name: 'Product Line', 
        selectedPartners: [],
        processorMode: 'all',
        globalProcessor: '',
        individualProcessors: {}
      },
    ]
  );

  const allPartners = [
    'Partner - retailer itself (required)',
    'Partner - retailer itself (required)',
    'Partner A',
    'Partner B',
    'Partner C',
    'Partner D',
    'Partner E',
    'Partner F',
    'Partner G',
    'Partner H',
    'Partner I',
    'Partner J',
  ];

  const processors = [
    'RTG',
    'Qualità',
    'Todo',
  ];

  const filteredPartners = allPartners.filter(partner =>
    partner.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    onChange({ productLineConfigs: productLines });
  }, [productLines]);

  const handleConfigure = (productLine: ProductLineConfig) => {
    setCurrentProductLine(productLine);
    setView('configure');
  };

  const togglePartner = (partner: string) => {
    if (!currentProductLine) return;
    
    const selected = currentProductLine.selectedPartners;
    const newSelected = selected.includes(partner)
      ? selected.filter(p => p !== partner)
      : [...selected, partner];
    
    setCurrentProductLine({
      ...currentProductLine,
      selectedPartners: newSelected,
    });
  };

  const selectAll = () => {
    if (!currentProductLine) return;
    setCurrentProductLine({
      ...currentProductLine,
      selectedPartners: filteredPartners,
    });
  };

  const deselectAll = () => {
    if (!currentProductLine) return;
    setCurrentProductLine({
      ...currentProductLine,
      selectedPartners: [],
    });
  };

  const handleProcessorModeChange = (mode: 'all' | 'individual') => {
    if (!currentProductLine) return;
    setCurrentProductLine({
      ...currentProductLine,
      processorMode: mode,
      individualProcessors: mode === 'individual' ? {} : currentProductLine.individualProcessors,
    });
  };

  const handleGlobalProcessorChange = (processor: string) => {
    if (!currentProductLine) return;
    setCurrentProductLine({
      ...currentProductLine,
      globalProcessor: processor,
    });
  };

  const handleIndividualProcessorChange = (partner: string, processor: string) => {
    if (!currentProductLine) return;
    setCurrentProductLine({
      ...currentProductLine,
      individualProcessors: {
        ...currentProductLine.individualProcessors,
        [partner]: processor,
      },
    });
  };

  const handleSaveConfiguration = () => {
    if (!currentProductLine) return;
    
    setProductLines(productLines.map(pl => 
      pl.id === currentProductLine.id ? currentProductLine : pl
    ));
    
    setView('list');
    setCurrentProductLine(null);
    setSearchTerm('');
  };

  const handleBackToList = () => {
    setView('list');
    setCurrentProductLine(null);
    setSearchTerm('');
  };

  const handleImportConfiguration = () => {
    // Trigger file input
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,.csv,.xlsx';
    input.onchange = (e: any) => {
      const file = e.target.files?.[0];
      if (file) {
        alert(`Importing configuration from: ${file.name}`);
        // TODO: Implement actual import logic
      }
    };
    input.click();
  };

  if (view === 'configure' && currentProductLine) {
    return (
      <div className="p-8 max-w-4xl">
        <button
          onClick={handleBackToList}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="h-5 w-5" />
          back to list
        </button>

        <h2 className="text-2xl font-semibold mb-2">Product Line</h2>
        <p className="text-gray-600 mb-6">
          {currentProductLine.selectedPartners.length}/{allPartners.length} partners selected
        </p>

        {/* Processor Configuration */}
        <div className="mb-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
          <h3 className="text-lg font-semibold mb-4">Processor Configuration</h3>
          
          <RadioGroup
            value={currentProductLine.processorMode}
            onValueChange={(value: 'all' | 'individual') => handleProcessorModeChange(value)}
            className="space-y-4 mb-4"
          >
            <div className="flex items-start space-x-3">
              <RadioGroupItem value="all" id="processor-all" className="mt-1" />
              <div className="flex-1">
                <Label htmlFor="processor-all" className="cursor-pointer font-medium">
                  Define for all partners
                </Label>
                <p className="text-sm text-gray-500 mt-1">
                  All partners will use the same processor
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <RadioGroupItem value="individual" id="processor-individual" className="mt-1" />
              <div className="flex-1">
                <Label htmlFor="processor-individual" className="cursor-pointer font-medium">
                  Define individually
                </Label>
                <p className="text-sm text-gray-500 mt-1">
                  Set a specific processor for each partner
                </p>
              </div>
            </div>
          </RadioGroup>

          {currentProductLine.processorMode === 'all' && (
            <div className="mt-4">
              <Label>Select Processor</Label>
              <Select
                value={currentProductLine.globalProcessor}
                onValueChange={handleGlobalProcessorChange}
              >
                <SelectTrigger className="mt-1.5">
                  <SelectValue placeholder="Choose a processor" />
                </SelectTrigger>
                <SelectContent>
                  {processors.map((processor) => (
                    <SelectItem key={processor} value={processor}>
                      {processor}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </div>

        {/* Partner Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search partners..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="flex gap-3 mb-6">
          <button
            onClick={selectAll}
            className="text-sm text-[#e61381] hover:underline"
          >
            Select All
          </button>
          <span className="text-gray-300">|</span>
          <button
            onClick={deselectAll}
            className="text-sm text-[#e61381] hover:underline"
          >
            Deselect All
          </button>
        </div>

        {/* Partners List */}
        <div className="space-y-3 mb-8">
          {filteredPartners.map((partner, idx) => {
            const isRequired = partner.includes('required');
            const isSelected = currentProductLine.selectedPartners.includes(partner);
            return (
              <div key={idx} className="bg-white border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3 p-4">
                  <Checkbox
                    id={`partner-config-${idx}`}
                    checked={isSelected}
                    onCheckedChange={() => togglePartner(partner)}
                    disabled={isRequired}
                  />
                  <Label 
                    htmlFor={`partner-config-${idx}`} 
                    className="cursor-pointer flex-1 font-medium"
                  >
                    {partner}
                  </Label>
                </div>
                
                {/* Individual Processor Dropdown */}
                {currentProductLine.processorMode === 'individual' && isSelected && (
                  <div className="px-4 pb-4 pt-0">
                    <Label className="text-sm text-gray-600 mb-1.5 block">
                      Processor for this partner
                    </Label>
                    <Select
                      value={currentProductLine.individualProcessors?.[partner] || ''}
                      onValueChange={(value) => handleIndividualProcessorChange(partner, value)}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Choose a processor" />
                      </SelectTrigger>
                      <SelectContent>
                        {processors.map((processor) => (
                          <SelectItem key={processor} value={processor}>
                            {processor}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex justify-end">
          <Button 
            onClick={handleSaveConfiguration}
            className="bg-[#e61381] text-white hover:bg-[#c91171]"
          >
            save configuration
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Registered Product Lines</h2>
        <Button
          onClick={handleImportConfiguration}
          variant="outline"
          className="gap-2"
        >
          <Upload className="h-4 w-4" />
          Import Configuration
        </Button>
      </div>

      {productLines.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No product lines yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {productLines.map((line) => (
            <div
              key={line.id}
              className="bg-gray-100 p-6 rounded-lg flex items-center justify-between"
            >
              <div>
                <p className="font-medium text-lg">{line.name}</p>
                <p className="text-sm text-gray-600">
                  {line.selectedPartners.length > 0 
                    ? `${line.selectedPartners.length} partners linked`
                    : 'No partners linked'}
                </p>
                {line.processorMode === 'all' && line.globalProcessor && (
                  <p className="text-sm text-gray-500 mt-1">
                    Processor: {line.globalProcessor}
                  </p>
                )}
                {line.processorMode === 'individual' && (
                  <p className="text-sm text-gray-500 mt-1">
                    Individual processors configured
                  </p>
                )}
              </div>
              <Button
                onClick={() => handleConfigure(line)}
                className="bg-[#e61381] text-white hover:bg-[#c91171]"
              >
                configure
              </Button>
            </div>
          ))}
        </div>
      )}

      <div className="mt-12">
        <p className="text-sm text-gray-600">
          Select which partners will have access to the product lines and configure their processors
        </p>
      </div>
    </div>
  );
}