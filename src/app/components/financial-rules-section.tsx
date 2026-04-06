import { useState } from 'react';
import { Plus, Search, Edit, Trash2, FileText, Calendar, Calculator } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Badge } from '@/app/components/ui/badge';
import { FinancialRuleRegistrationWizard } from './financial-rule-registration-wizard';

interface FinancialRule {
  id: string;
  name: string;
  retailer: string;
  product: string;
  startDate: string;
  endDate: string;
  status: 'Active' | 'Inactive' | 'Scheduled';
  billingModality: string;
}

export function FinancialRulesSection() {
  const [rules, setRules] = useState<FinancialRule[]>([
    { 
      id: '1', 
      name: 'Black Friday 2025 - RetailCo', 
      retailer: 'RetailCo', 
      product: 'Gift Card Digital',
      startDate: '2025-11-20',
      endDate: '2025-12-01',
      status: 'Scheduled',
      billingModality: 'Pre-paid'
    },
    { 
      id: '2', 
      name: 'Standard Commission - Global Partners', 
      retailer: 'Global Partners', 
      product: 'All Products',
      startDate: '2024-01-01',
      endDate: '2026-12-31',
      status: 'Active',
      billingModality: 'Post-paid'
    },
  ]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [showWizard, setShowWizard] = useState(false);

  const filteredRules = rules.filter(rule =>
    rule.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    rule.retailer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    rule.product.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    setShowWizard(true);
  };

  const handleWizardComplete = (data: any) => {
    setRules([...rules, { 
      id: Date.now().toString(),
      name: data.ruleName || 'New Financial Rule',
      retailer: data.retailer || 'Unassigned',
      product: data.product || 'All Products',
      startDate: data.startDate || '-',
      endDate: data.endDate || '-',
      status: 'Active',
      billingModality: data.billingModality || 'Post-paid'
    }]);
    setShowWizard(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this financial rule?')) {
      setRules(rules.filter(r => r.id !== id));
    }
  };

  if (showWizard) {
    return (
      <FinancialRuleRegistrationWizard
        onClose={() => setShowWizard(false)}
        onComplete={handleWizardComplete}
      />
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold">Financial Rules</h2>
          <p className="text-sm text-gray-500 mt-1">Manage billing, transfer and commission rules</p>
        </div>
        <Button onClick={handleAdd}>
          <Plus className="h-4 w-4 mr-2" />
          New Financial Rule
        </Button>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search financial rules..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="text-left p-4 text-sm font-medium text-gray-700">Rule Name</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Retailer</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Product</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Validity</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Modality</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Status</th>
              <th className="text-right p-4 text-sm font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRules.map((rule) => (
              <tr key={rule.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="p-4 text-sm font-medium">{rule.name}</td>
                <td className="p-4 text-sm text-gray-600">{rule.retailer}</td>
                <td className="p-4 text-sm text-gray-600">{rule.product}</td>
                <td className="p-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {rule.startDate} to {rule.endDate}
                  </div>
                </td>
                <td className="p-4 text-sm text-gray-600">{rule.billingModality}</td>
                <td className="p-4">
                  <Badge variant={
                    rule.status === 'Active' ? 'default' : 
                    rule.status === 'Scheduled' ? 'secondary' : 'outline'
                  }>
                    {rule.status}
                  </Badge>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="sm">
                      <Calculator className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(rule.id)}>
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
