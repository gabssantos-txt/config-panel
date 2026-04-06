import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { Checkbox } from '@/app/components/ui/checkbox';
import { Input } from '@/app/components/ui/input';
import { Button } from '@/app/components/ui/button';
import { Label } from '@/app/components/ui/label';

interface PartnerProductLinesTabProps {
  data: any;
  onChange: (data: any) => void;
}

export function PartnerProductLinesTab({ data, onChange }: PartnerProductLinesTabProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProductLines, setSelectedProductLines] = useState<string[]>(data.selectedProductLines || []);

  const allProductLines = [
    'Premium Gift Cards',
    'Standard Gift Cards',
    'Loyalty Program',
    'Digital Vouchers',
    'Prepaid Cards',
    'Subscription Box',
    'B2B Corporate Cards',
    'Rewards Program',
    'White Label Portal',
    'API Access Layer',
    'Payment Gateway Integrations',
    'Batch Processing Tools',
    'Customer Insights API',
    'Financial Settlement Service'
  ];

  const filteredLines = allProductLines.filter(line =>
    line.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    onChange({ selectedProductLines });
  }, [selectedProductLines]);

  const toggleLine = (line: string) => {
    setSelectedProductLines(prev =>
      prev.includes(line)
        ? prev.filter(l => l !== line)
        : [...prev, line]
    );
  };

  const handleSelectAll = () => {
    // Only select filtered lines that are not already selected
    const newSelected = Array.from(new Set([...selectedProductLines, ...filteredLines]));
    setSelectedProductLines(newSelected);
  };

  const handleDeselectAll = () => {
    // Only deselect filtered lines
    const newSelected = selectedProductLines.filter(line => !filteredLines.includes(line));
    setSelectedProductLines(newSelected);
  };

  return (
    <div className="p-8 max-w-4xl">
      <h2 className="text-2xl font-semibold mb-2">Product Lines Selection</h2>
      <p className="text-gray-600 mb-6">
        Select the product lines that this partner will manage or have access to.
      </p>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search product lines..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="flex gap-4 mb-4 items-center">
        <Button 
          variant="link" 
          onClick={handleSelectAll} 
          className="p-0 h-auto text-blue-600 hover:text-blue-700"
        >
          Select all
        </Button>
        <span className="text-gray-300">|</span>
        <Button 
          variant="link" 
          onClick={handleDeselectAll} 
          className="p-0 h-auto text-blue-600 hover:text-blue-700"
        >
          Deselect all
        </Button>
        <div className="ml-auto text-sm text-gray-500">
          {selectedProductLines.length} of {allProductLines.length} selected
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
        <div className="max-h-[400px] overflow-y-auto divide-y divide-gray-100">
          {filteredLines.length > 0 ? (
            filteredLines.map((line) => (
              <div 
                key={line} 
                className="flex items-center space-x-3 p-4 hover:bg-gray-50 transition-colors cursor-pointer"
                onClick={() => toggleLine(line)}
              >
                <Checkbox
                  id={`line-${line}`}
                  checked={selectedProductLines.includes(line)}
                  onCheckedChange={() => toggleLine(line)}
                />
                <Label 
                  htmlFor={`line-${line}`}
                  className="flex-1 cursor-pointer font-medium text-gray-700"
                  onClick={(e) => e.stopPropagation()}
                >
                  {line}
                </Label>
              </div>
            ))
          ) : (
            <div className="p-12 text-center text-gray-500 italic">
              No product lines found matching "{searchTerm}"
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
