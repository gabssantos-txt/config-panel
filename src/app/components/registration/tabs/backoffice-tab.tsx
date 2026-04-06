import { useState } from 'react';
import { Search, Plus, Edit, Trash2, Download, FileText, UserPlus } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Checkbox } from '@/app/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/app/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/components/ui/select';
import { Label } from '@/app/components/ui/label';

interface Operator {
  id: string;
  email: string;
  client: string;
  authorizationType: string;
  permissions: string[];
  reports: string[];
}

interface BackofficeTabProps {
  data: any;
  onChange: (data: any) => void;
}

const AUTHORIZATION_TYPES = [
  { id: 'client', label: 'Client' },
  { id: 'brand', label: 'Brand' },
  { id: 'retailer', label: 'Retailer' },
  { id: 'store', label: 'Store' },
  { id: 'franchise', label: 'Franchise Group' },
];

const MOCK_OPTIONS: Record<string, string[]> = {
  client: ['Acme Corp', 'Global Retail', 'Tech Solutions', 'International Logistics'],
  brand: ['Brand Alpha', 'Brand Beta', 'Brand Gamma', 'Brand Delta'],
  retailer: ['Retailer 1', 'Retailer 2', 'Retailer 3', 'Retailer Max'],
  store: ['Store Downtown', 'Store Mall', 'Store Airport', 'Store Central'],
  franchise: ['Franchise A', 'Franchise B', 'Franchise North', 'Franchise South'],
};

const PERMISSIONS = [
  { id: 'bank-data', label: 'Banking Data Registration' },
  { id: 'store-list', label: 'Access Store List' },
  { id: 'block-card', label: 'Block Card' },
];

const REPORTS = [
  { id: 'performance', label: 'Performance Report' },
  { id: 'closing', label: 'Closing Report' },
  { id: 'stores', label: 'Store Report' },
];

export function BackofficeTab({ data, onChange }: BackofficeTabProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [operators, setOperators] = useState<Operator[]>(data.operators || [
    { id: '1', email: 'mail@mail.com', client: 'Acme Corp', authorizationType: 'Client', permissions: ['bank-data'], reports: ['performance'] },
    { id: '2', email: 'operator2@retail.com', client: 'Store Downtown', authorizationType: 'Store', permissions: ['store-list'], reports: [] },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isReportsModalOpen, setIsReportsModalOpen] = useState(false);
  const [editingOperator, setEditingOperator] = useState<Operator | null>(null);

  const [formEmail, setFormEmail] = useState('');
  const [formPassword, setFormPassword] = useState('');
  const [formAuthType, setFormAuthType] = useState('');
  const [formAuthValue, setFormAuthValue] = useState('');
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);
  const [selectedReports, setSelectedReports] = useState<string[]>([]);

  const filteredOperators = operators.filter(op => 
    op.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    op.client.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (operator?: Operator) => {
    if (operator) {
      setEditingOperator(operator);
      setFormEmail(operator.email);
      setFormPassword('********');
      const typeEntry = Object.entries(MOCK_OPTIONS).find(([_, values]) => values.includes(operator.client));
      setFormAuthType(typeEntry ? typeEntry[0] : '');
      setFormAuthValue(operator.client);
      setSelectedPermissions(operator.permissions);
      setSelectedReports(operator.reports);
    } else {
      setEditingOperator(null);
      setFormEmail('');
      setFormPassword('');
      setFormAuthType('');
      setFormAuthValue('');
      setSelectedPermissions([]);
      setSelectedReports([]);
    }
    setIsModalOpen(true);
  };

  const handleSaveOnly = () => {
    const newOperator: Operator = {
      id: editingOperator?.id || Date.now().toString(),
      email: formEmail,
      client: formAuthValue,
      authorizationType: AUTHORIZATION_TYPES.find(t => t.id === formAuthType)?.label || '',
      permissions: selectedPermissions,
      reports: selectedReports,
    };

    let updated;
    if (editingOperator) {
      updated = operators.map(op => op.id === editingOperator.id ? newOperator : op);
    } else {
      updated = [...operators, newOperator];
    }
    
    setOperators(updated);
    onChange({ ...data, operators: updated });
    setIsModalOpen(false);
  };

  const handleSaveAndReports = () => {
    setIsModalOpen(false);
    setIsReportsModalOpen(true);
  };

  const handleSaveAll = () => {
    const newOperator: Operator = {
      id: editingOperator?.id || Date.now().toString(),
      email: formEmail,
      client: formAuthValue,
      authorizationType: AUTHORIZATION_TYPES.find(t => t.id === formAuthType)?.label || '',
      permissions: selectedPermissions,
      reports: selectedReports,
    };

    let updated;
    if (editingOperator) {
      updated = operators.map(op => op.id === editingOperator.id ? newOperator : op);
    } else {
      updated = [...operators, newOperator];
    }
    
    setOperators(updated);
    onChange({ ...data, operators: updated });
    setIsReportsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this operator?')) {
      const updated = operators.filter(op => op.id !== id);
      setOperators(updated);
      onChange({ ...data, operators: updated });
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold">Backoffice</h2>
          <p className="text-sm text-gray-500 mt-1">Manage platform operators and their permissions</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Import Operators
          </Button>
          <Button size="sm" onClick={() => handleOpenModal()}>
            <Plus className="h-4 w-4 mr-2" />
            New Operator
          </Button>
        </div>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search operators..."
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
              <th className="p-4 w-10 text-left">
                <Checkbox />
              </th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Email</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Client / Entity</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Authorization Type</th>
              <th className="text-right p-4 text-sm font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOperators.map((op) => (
              <tr key={op.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="p-4">
                  <Checkbox />
                </td>
                <td className="p-4 text-sm text-gray-900 font-medium">{op.email}</td>
                <td className="p-4 text-sm text-gray-600">{op.client}</td>
                <td className="p-4 text-sm text-gray-600">
                  <span className="px-2 py-1 bg-gray-100 rounded text-xs font-medium uppercase tracking-wider">
                    {op.authorizationType}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={() => handleOpenModal(op)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(op.id)}>
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredOperators.length === 0 && (
              <tr>
                <td colSpan={5} className="p-8 text-center text-gray-500">
                  No operators found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal 1: New Operator */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>{editingOperator ? 'Edit Operator' : 'New Operator'}</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email"
                placeholder="operator@example.com" 
                value={formEmail}
                onChange={(e) => setFormEmail(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input 
                id="password"
                type="password" 
                placeholder="••••••••" 
                value={formPassword}
                onChange={(e) => setFormPassword(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Link Entity</Label>
              <div className="grid grid-cols-2 gap-4">
                <Select value={formAuthType} onValueChange={(v) => { setFormAuthType(v); setFormAuthValue(''); }}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {AUTHORIZATION_TYPES.map(type => (
                      <SelectItem key={type.id} value={type.id}>{type.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={formAuthValue} onValueChange={setFormAuthValue} disabled={!formAuthType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select option" />
                  </SelectTrigger>
                  <SelectContent>
                    {formAuthType && MOCK_OPTIONS[formAuthType]?.map(opt => (
                      <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <Label className="font-semibold">Permissions</Label>
              <div className="grid grid-cols-1 gap-2">
                {PERMISSIONS.map(permission => (
                  <div key={permission.id} className="flex items-center space-x-2">
                    <Checkbox 
                      id={permission.id} 
                      checked={selectedPermissions.includes(permission.id)}
                      onCheckedChange={(checked) => {
                        if (checked) setSelectedPermissions([...selectedPermissions, permission.id]);
                        else setSelectedPermissions(selectedPermissions.filter(p => p !== permission.id));
                      }}
                    />
                    <Label htmlFor={permission.id} className="text-sm font-normal cursor-pointer">
                      {permission.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={handleSaveOnly}>
              Save Only
            </Button>
            <Button onClick={handleSaveAndReports}>
              Save & Configure Reports
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal 2: Reports */}
      <Dialog open={isReportsModalOpen} onOpenChange={setIsReportsModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Operator Reports</DialogTitle>
            <p className="text-sm text-gray-500">
              Configuring reports for: <span className="font-medium text-gray-900">{formEmail}</span>
            </p>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-3">
              <Label className="font-semibold">Available Reports</Label>
              <div className="space-y-2">
                {REPORTS.map(report => (
                  <div key={report.id} className="flex items-center space-x-2">
                    <Checkbox 
                      id={`report-${report.id}`} 
                      checked={selectedReports.includes(report.id)}
                      onCheckedChange={(checked) => {
                        if (checked) setSelectedReports([...selectedReports, report.id]);
                        else setSelectedReports(selectedReports.filter(r => r !== report.id));
                      }}
                    />
                    <Label htmlFor={`report-${report.id}`} className="text-sm font-normal cursor-pointer">
                      {report.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => { setIsReportsModalOpen(false); setIsModalOpen(true); }}>
              Back
            </Button>
            <Button onClick={handleSaveAll}>
              Save All
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
