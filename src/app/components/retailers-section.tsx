import { useState } from 'react';
import { Plus, Search, Edit, Trash2, Link as LinkIcon, Download } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/app/components/ui/dialog';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Badge } from '@/app/components/ui/badge';
import { RetailerRegistrationWizard } from '@/app/components/retailer-registration-wizard';

interface Retailer {
  id: string;
  companyName: string;
  tradeName: string;
  cardProcessor: string;
  rtgQualitaKey: string;
  linkedClients: string[];
  linkedBrands: string[];
}

export function RetailersSection() {
  const [retailers, setRetailers] = useState<Retailer[]>([
    { 
      id: '1', 
      companyName: 'Retail Solutions LLC', 
      tradeName: 'RetailCo', 
      cardProcessor: 'Processor A',
      rtgQualitaKey: 'RTG-12345',
      linkedClients: ['Acme Corporation'],
      linkedBrands: ['Brand X', 'Brand Y']
    },
  ]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLinkDialogOpen, setIsLinkDialogOpen] = useState(false);
  const [editingRetailer, setEditingRetailer] = useState<Retailer | null>(null);
  const [linkingRetailer, setLinkingRetailer] = useState<Retailer | null>(null);
  const [formData, setFormData] = useState({ 
    companyName: '', 
    tradeName: '', 
    cardProcessor: '',
    rtgQualitaKey: '',
  });

  const [showWizard, setShowWizard] = useState(false);

  const filteredRetailers = retailers.filter(retailer =>
    retailer.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    retailer.tradeName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    setShowWizard(true);
  };

  const handleWizardComplete = (data: any) => {
    setRetailers([...retailers, { 
      id: Date.now().toString(),
      companyName: data.name || 'New Retailer',
      tradeName: data.name || 'New Retailer',
      cardProcessor: 'Processor A',
      rtgQualitaKey: 'PENDING',
      linkedClients: [],
      linkedBrands: []
    }]);
    setShowWizard(false);
  };

  const handleEdit = (retailer: Retailer) => {
    setEditingRetailer(retailer);
    setFormData({
      companyName: retailer.companyName,
      tradeName: retailer.tradeName,
      cardProcessor: retailer.cardProcessor,
      rtgQualitaKey: retailer.rtgQualitaKey,
    });
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (editingRetailer) {
      setRetailers(retailers.map(r => 
        r.id === editingRetailer.id 
          ? { ...editingRetailer, ...formData } 
          : r
      ));
    } else {
      setRetailers([...retailers, { 
        ...formData, 
        id: Date.now().toString(),
        linkedClients: [],
        linkedBrands: []
      }]);
    }
    setIsDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this retailer?')) {
      setRetailers(retailers.filter(r => r.id !== id));
    }
  };

  const handleLinkEntities = (retailer: Retailer) => {
    setLinkingRetailer(retailer);
    setIsLinkDialogOpen(true);
  };

  if (showWizard) {
    return (
      <RetailerRegistrationWizard
        registrationName=""
        registrationSegment="Varejo"
        onClose={() => setShowWizard(false)}
        onComplete={handleWizardComplete}
      />
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold">Retailers</h2>
          <p className="text-sm text-gray-500 mt-1">Manage retailer information and links</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => {}}>
            <Download className="h-4 w-4 mr-2" />
            Bulk Import
          </Button>
          <Button onClick={handleAdd}>
            <Plus className="h-4 w-4 mr-2" />
            Add Retailer
          </Button>
        </div>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search retailers..."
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
              <th className="text-left p-4 text-sm font-medium text-gray-700">Company Name</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Trade Name</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Card Processor</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">RTG/Qualitá Key</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Linked Entities</th>
              <th className="text-right p-4 text-sm font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRetailers.map((retailer) => (
              <tr key={retailer.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="p-4 text-sm">{retailer.companyName}</td>
                <td className="p-4 text-sm text-gray-600">{retailer.tradeName}</td>
                <td className="p-4 text-sm text-gray-600">{retailer.cardProcessor}</td>
                <td className="p-4 text-sm text-gray-600 font-mono">{retailer.rtgQualitaKey}</td>
                <td className="p-4">
                  <div className="flex flex-wrap gap-1">
                    {retailer.linkedClients.map((client, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">C: {client}</Badge>
                    ))}
                    {retailer.linkedBrands.map((brand, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">B: {brand}</Badge>
                    ))}
                  </div>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={() => handleLinkEntities(retailer)}>
                      <LinkIcon className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleEdit(retailer)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(retailer.id)}>
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingRetailer ? 'Edit Retailer' : 'Add Retailer'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="companyName">Company Name</Label>
              <Input
                id="companyName"
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                placeholder="Enter company name"
              />
            </div>
            <div>
              <Label htmlFor="tradeName">Trade Name</Label>
              <Input
                id="tradeName"
                value={formData.tradeName}
                onChange={(e) => setFormData({ ...formData, tradeName: e.target.value })}
                placeholder="Enter trade name"
              />
            </div>
            <div>
              <Label htmlFor="cardProcessor">Card Processor</Label>
              <Select 
                value={formData.cardProcessor}
                onValueChange={(value) => setFormData({ ...formData, cardProcessor: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select processor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Processor A">Processor A</SelectItem>
                  <SelectItem value="Processor B">Processor B</SelectItem>
                  <SelectItem value="Processor C">Processor C</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="rtgQualitaKey">RTG/Qualitá Processor Key</Label>
              <Input
                id="rtgQualitaKey"
                value={formData.rtgQualitaKey}
                onChange={(e) => setFormData({ ...formData, rtgQualitaKey: e.target.value })}
                placeholder="RTG-XXXXX"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isLinkDialogOpen} onOpenChange={setIsLinkDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Link Clients & Brands</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <p className="text-sm text-gray-600">
              Configure links for: <span className="font-medium">{linkingRetailer?.companyName}</span>
            </p>
            <div>
              <Label>Link to Clients</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select clients" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="client1">Acme Corporation</SelectItem>
                  <SelectItem value="client2">Global Retail Inc</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Link to Brands</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select brands" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="brand1">Brand X</SelectItem>
                  <SelectItem value="brand2">Brand Y</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg text-sm text-blue-900">
              Linking will create necessary IDs and account names automatically.
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsLinkDialogOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsLinkDialogOpen(false)}>Save Links</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
