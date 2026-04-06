import { useState } from 'react';
import { Plus, Download, Search, Trash2, Play, Filter } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/app/components/ui/dialog';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { RetailerRegistrationWizard } from '@/app/components/retailer-registration-wizard';
import { PartnerRegistrationWizard } from '@/app/components/registration/partner-registration-wizard';
import { InCommBrandRegistrationWizard } from '@/app/components/registration/incomm-brand-registration-wizard';

interface Registration {
  id: string;
  name: string;
  type: 'brand' | 'retailer' | 'partner' | 'incomm-brand';
  segment: string;
  startDate: string;
  progress: number;
  completedSteps: string[];
  pendingSteps: string[];
}

const stepsByType = {
  brand: ['Basic Info', 'Contact Details', 'Product Categories', 'Documentation', 'Review'],
  retailer: ['Company Info', 'Store Locations', 'Payment Methods', 'Integration Settings', 'Review'],
  partner: ['Partner Info', 'API Configuration', 'Service Agreement', 'Testing', 'Review'],
  'incomm-brand': ['Client Data', 'Access Keys', 'Product Lines', 'Partners & Retailers', 'Whitelabel', 'Review'],
};

const segments = [
  'Beleza',
  'Gastronomia',
  'Tecnologia',
  'Pagamentos',
  'Varejo',
  'Artigos Diversos',
];

const typeLabels = {
  brand: 'Brand',
  retailer: 'Retailer',
  partner: 'Partner',
  'incomm-brand': 'InComm Brand',
};

const typeColors = {
  brand: 'bg-blue-100 text-blue-700',
  retailer: 'bg-purple-100 text-purple-700',
  partner: 'bg-green-100 text-green-700',
  'incomm-brand': 'bg-orange-100 text-orange-700',
};

export function DashboardSection() {
  const [registrations, setRegistrations] = useState<Registration[]>([
    {
      id: '1',
      name: 'Nike Sports',
      type: 'brand',
      segment: 'Tecnologia',
      startDate: '2025-01-15',
      progress: 60,
      completedSteps: ['Basic Info', 'Contact Details', 'Product Categories'],
      pendingSteps: ['Documentation', 'Review'],
    },
    {
      id: '2',
      name: 'Walmart Superstore',
      type: 'retailer',
      segment: 'Varejo',
      startDate: '2025-01-18',
      progress: 40,
      completedSteps: ['Company Info', 'Store Locations'],
      pendingSteps: ['Payment Methods', 'Integration Settings', 'Review'],
    },
    {
      id: '3',
      name: 'Payment Gateway Pro',
      type: 'partner',
      segment: 'Pagamentos',
      startDate: '2025-01-20',
      progress: 80,
      completedSteps: ['Partner Info', 'API Configuration', 'Service Agreement', 'Testing'],
      pendingSteps: ['Review'],
    },
    {
      id: '4',
      name: 'Amazon Gift Cards',
      type: 'incomm-brand',
      segment: 'Artigos Diversos',
      startDate: '2025-01-19',
      progress: 20,
      completedSteps: ['Brand Details'],
      pendingSteps: ['Product Lines', 'Gift Card Setup', 'BIN Configuration', 'Review'],
    },
    {
      id: '5',
      name: 'Target Corporation',
      type: 'retailer',
      segment: 'Varejo',
      startDate: '2025-01-21',
      progress: 60,
      completedSteps: ['Company Info', 'Store Locations', 'Payment Methods'],
      pendingSteps: ['Integration Settings', 'Review'],
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [isNewRegDialogOpen, setIsNewRegDialogOpen] = useState(false);
  const [newRegType, setNewRegType] = useState<string>('');
  const [newRegName, setNewRegName] = useState('');
  const [newRegSegment, setNewRegSegment] = useState<string>('');
  const [showWizard, setShowWizard] = useState(false);
  const [wizardData, setWizardData] = useState<{ name: string; segment: string; type?: string } | null>(null);

  // Count registrations by type
  const counts = {
    brands: registrations.filter(r => r.type === 'brand').length,
    retailers: registrations.filter(r => r.type === 'retailer').length,
    partners: registrations.filter(r => r.type === 'partner').length,
    incommBrands: registrations.filter(r => r.type === 'incomm-brand').length,
  };

  // Filter registrations
  const filteredRegistrations = registrations.filter(reg => {
    const matchesSearch = reg.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || reg.type === filterType;
    return matchesSearch && matchesType;
  });

  const handleNewRegistration = () => {
    if (!newRegType || !newRegName) return;

    // Se for retailer, partner ou incomm-brand, abrir o wizard correspondente
    if (newRegType === 'retailer' || newRegType === 'partner' || newRegType === 'incomm-brand') {
      setWizardData({ name: newRegName, segment: newRegSegment, type: newRegType });
      setIsNewRegDialogOpen(false);
      setShowWizard(true);
      return;
    }

    const newReg: Registration = {
      id: Date.now().toString(),
      name: newRegName,
      type: newRegType as Registration['type'],
      segment: newRegSegment,
      startDate: new Date().toISOString().split('T')[0],
      progress: 0,
      completedSteps: [],
      pendingSteps: stepsByType[newRegType as keyof typeof stepsByType],
    };

    setRegistrations([...registrations, newReg]);
    setIsNewRegDialogOpen(false);
    setNewRegName('');
    setNewRegType('');
    setNewRegSegment('');
  };

  const handleWizardComplete = (data: any) => {
    const type = wizardData?.type || 'retailer';
    const newReg: Registration = {
      id: Date.now().toString(),
      name: wizardData?.name || '',
      type: type as Registration['type'],
      segment: wizardData?.segment || '',
      startDate: new Date().toISOString().split('T')[0],
      progress: 100,
      completedSteps: stepsByType[type as keyof typeof stepsByType],
      pendingSteps: [],
    };

    setRegistrations([...registrations, newReg]);
    setShowWizard(false);
    setWizardData(null);
    setNewRegName('');
    setNewRegType('');
    setNewRegSegment('');
  };

  const handleWizardClose = () => {
    setShowWizard(false);
    setWizardData(null);
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(registrations, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `dashboard-export-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleDeleteRegistration = (id: string) => {
    if (confirm('Are you sure you want to delete this registration?')) {
      setRegistrations(registrations.filter(r => r.id !== id));
    }
  };

  const handleContinueRegistration = (reg: Registration) => {
    alert(`Continuing registration for ${reg.name}. Next step: ${reg.pendingSteps[0]}`);
  };

  if (showWizard && wizardData) {
    if (wizardData.type === 'partner') {
      return (
        <PartnerRegistrationWizard
          registrationName={wizardData.name}
          registrationSegment={wizardData.segment}
          onClose={handleWizardClose}
          onComplete={handleWizardComplete}
        />
      );
    }
    if (wizardData.type === 'incomm-brand') {
      return (
        <InCommBrandRegistrationWizard
          registrationName={wizardData.name}
          registrationSegment={wizardData.segment}
          onClose={handleWizardClose}
          onComplete={handleWizardComplete}
        />
      );
    }
    return (
      <RetailerRegistrationWizard
        registrationName={wizardData.name}
        registrationSegment={wizardData.segment}
        onClose={handleWizardClose}
        onComplete={handleWizardComplete}
      />
    );
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-semibold text-gray-900">Dashboard</h1>
            <p className="text-gray-500 mt-1">Monitor and manage ongoing registrations</p>
          </div>
          <div className="flex gap-3">
            <Button onClick={handleExport} variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button onClick={() => setIsNewRegDialogOpen(true)} className="gap-2">
              <Plus className="h-4 w-4" />
              New Registration
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <p className="text-sm text-gray-500 mb-1 font-medium">Brands</p>
            <p className="text-3xl font-bold text-gray-900">{counts.brands}</p>
            <p className="text-xs text-gray-400 mt-1">in progress</p>
          </div>
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <p className="text-sm text-gray-500 mb-1 font-medium">Retailers</p>
            <p className="text-3xl font-bold text-gray-900">{counts.retailers}</p>
            <p className="text-xs text-gray-400 mt-1">in progress</p>
          </div>
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <p className="text-sm text-gray-500 mb-1 font-medium">Partners</p>
            <p className="text-3xl font-bold text-gray-900">{counts.partners}</p>
            <p className="text-xs text-gray-400 mt-1">in progress</p>
          </div>
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <p className="text-sm text-gray-500 mb-1 font-medium">InComm Brands</p>
            <p className="text-3xl font-bold text-gray-900">{counts.incommBrands}</p>
            <p className="text-xs text-gray-400 mt-1">in progress</p>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex gap-4 bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search registrations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-10"
            />
          </div>
          <div className="w-64">
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="gap-2 h-10">
                <Filter className="h-4 w-4" />
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="brand">Brands</SelectItem>
                <SelectItem value="retailer">Retailers</SelectItem>
                <SelectItem value="partner">Partners</SelectItem>
                <SelectItem value="incomm-brand">InComm Brands</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Registrations List */}
      <div className="space-y-4">
        {filteredRegistrations.length === 0 ? (
          <div className="bg-white p-12 rounded-lg border border-gray-200 text-center shadow-sm">
            <p className="text-gray-500">No registrations found</p>
          </div>
        ) : (
          filteredRegistrations.map((reg) => (
            <div key={reg.id} className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{reg.name}</h3>
                    <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${typeColors[reg.type]}`}>
                      {typeLabels[reg.type]}
                    </span>
                    <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-gray-100 text-gray-700">
                      {reg.segment}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">Started on {new Date(reg.startDate).toLocaleDateString()}</p>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleContinueRegistration(reg)}
                    variant="outline"
                    size="sm"
                    className="gap-2 h-9"
                  >
                    <Play className="h-4 w-4" />
                    Continue
                  </Button>
                  <Button
                    onClick={() => handleDeleteRegistration(reg.id)}
                    variant="outline"
                    size="sm"
                    className="gap-2 h-9 text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </Button>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Progress</span>
                  <span className="text-sm font-bold text-gray-900">{reg.progress}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5">
                  <div
                    className="bg-[#e61381] h-2.5 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${reg.progress}%` }}
                  />
                </div>
              </div>

              {/* Steps */}
              <div className="grid grid-cols-2 gap-8 p-4 bg-gray-50/50 rounded-lg">
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Completed Steps</p>
                  <ul className="space-y-1.5">
                    {reg.completedSteps.map((step, idx) => (
                      <li key={idx} className="text-sm text-green-700 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        {step}
                      </li>
                    ))}
                    {reg.completedSteps.length === 0 && <li className="text-sm text-gray-400 italic">No steps completed</li>}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Pending Steps</p>
                  <ul className="space-y-1.5">
                    {reg.pendingSteps.map((step, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                        {step}
                      </li>
                    ))}
                    {reg.pendingSteps.length === 0 && <li className="text-sm text-gray-400 italic">No pending steps</li>}
                  </ul>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* New Registration Dialog */}
      <Dialog open={isNewRegDialogOpen} onOpenChange={setIsNewRegDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl">New Registration</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="reg-type">Registration Type</Label>
              <Select value={newRegType} onValueChange={setNewRegType}>
                <SelectTrigger id="reg-type">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="brand">Brand</SelectItem>
                  <SelectItem value="retailer">Retailer</SelectItem>
                  <SelectItem value="partner">Partner</SelectItem>
                  <SelectItem value="incomm-brand">InComm Brand</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="reg-name">Entity Name</Label>
              <Input
                id="reg-name"
                placeholder="e.g. Nike, Walmart, etc."
                value={newRegName}
                onChange={(e) => setNewRegName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reg-segment">Segment</Label>
              <Select value={newRegSegment} onValueChange={setNewRegSegment}>
                <SelectTrigger id="reg-segment">
                  <SelectValue placeholder="Select segment" />
                </SelectTrigger>
                <SelectContent>
                  {segments.map(segment => (
                    <SelectItem key={segment} value={segment}>{segment}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setIsNewRegDialogOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleNewRegistration} 
              disabled={!newRegType || !newRegName}
              className="bg-[#e61381] text-white hover:bg-[#c91171]"
            >
              Start Registration
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
