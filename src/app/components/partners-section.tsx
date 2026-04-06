import { useState } from 'react';
import { Plus, Search, Edit, Trash2, Link as LinkIcon, Download } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/app/components/ui/dialog';
import { Label } from '@/app/components/ui/label';
import { Checkbox } from '@/app/components/ui/checkbox';
import { Badge } from '@/app/components/ui/badge';
import { PartnerRegistrationWizard } from '@/app/components/registration/partner-registration-wizard';

interface Partner {
  id: string;
  name: string;
  email: string;
  linkedProductLines: string[];
}

export function PartnersSection() {
  const [partners, setPartners] = useState<Partner[]>([
    { 
      id: '1', 
      name: 'Partner Alpha', 
      email: 'contact@alpha.com',
      linkedProductLines: ['Premium Gift Cards']
    },
    { 
      id: '2', 
      name: 'Partner Beta', 
      email: 'info@beta.com',
      linkedProductLines: []
    },
  ]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLinkDialogOpen, setIsLinkDialogOpen] = useState(false);
  const [editingPartner, setEditingPartner] = useState<Partner | null>(null);
  const [linkingPartner, setLinkingPartner] = useState<Partner | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '' });
  
  const [showWizard, setShowWizard] = useState(false);

  const availableProductLines = [
    'Premium Gift Cards',
    'Standard Gift Cards',
    'Loyalty Program',
    'Digital Vouchers',
    'Prepaid Cards'
  ];

  const [selectedProductLines, setSelectedProductLines] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);

  const filteredPartners = partners.filter(partner =>
    partner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    partner.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    setShowWizard(true);
  };

  const handleWizardComplete = (data: any) => {
    setPartners([...partners, { 
      id: Date.now().toString(),
      name: data.name || 'New Partner',
      email: data.email || '',
      linkedProductLines: data.productLines?.selectedProductLines || []
    }]);
    setShowWizard(false);
  };

  const handleEdit = (partner: Partner) => {
    setEditingPartner(partner);
    setFormData({ name: partner.name, email: partner.email });
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (editingPartner) {
      setPartners(partners.map(p => 
        p.id === editingPartner.id 
          ? { ...editingPartner, ...formData } 
          : p
      ));
    } else {
      setPartners([...partners, { 
        ...formData, 
        id: Date.now().toString(),
        linkedProductLines: []
      }]);
    }
    setIsDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this partner?')) {
      setPartners(partners.filter(p => p.id !== id));
    }
  };

  const handleLinkProductLines = (partner: Partner) => {
    setLinkingPartner(partner);
    setSelectedProductLines(partner.linkedProductLines);
    setSelectAll(partner.linkedProductLines.length === availableProductLines.length);
    setIsLinkDialogOpen(true);
  };

  const handleToggleProductLine = (productLine: string) => {
    setSelectedProductLines(prev => 
      prev.includes(productLine)
        ? prev.filter(pl => pl !== productLine)
        : [...prev, productLine]
    );
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedProductLines([]);
      setSelectAll(false);
    } else {
      setSelectedProductLines([...availableProductLines]);
      setSelectAll(true);
    }
  };

  const handleSaveLinks = () => {
    if (linkingPartner) {
      setPartners(partners.map(p => 
        p.id === linkingPartner.id 
          ? { ...p, linkedProductLines: selectedProductLines } 
          : p
      ));
    }
    setIsLinkDialogOpen(false);
  };

  if (showWizard) {
    return (
      <PartnerRegistrationWizard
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
          <h2 className="text-2xl font-semibold">Partners</h2>
          <p className="text-sm text-gray-500 mt-1">Manage partners and product line access</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => {}}>
            <Download className="h-4 w-4 mr-2" />
            Bulk Import
          </Button>
          <Button onClick={handleAdd}>
            <Plus className="h-4 w-4 mr-2" />
            Add Partner
          </Button>
        </div>
      </div>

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

      <div className="bg-white rounded-lg border border-gray-200">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="text-left p-4 text-sm font-medium text-gray-700">Partner Name</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Email</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Linked Product Lines</th>
              <th className="text-right p-4 text-sm font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPartners.map((partner) => (
              <tr key={partner.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="p-4 text-sm font-medium">{partner.name}</td>
                <td className="p-4 text-sm text-gray-600">{partner.email}</td>
                <td className="p-4">
                  <div className="flex flex-wrap gap-1">
                    {partner.linkedProductLines.length > 0 ? (
                      partner.linkedProductLines.map((pl, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {pl}
                        </Badge>
                      ))
                    ) : (
                      <span className="text-sm text-gray-400">No product lines linked</span>
                    )}
                  </div>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={() => handleLinkProductLines(partner)}>
                      <LinkIcon className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleEdit(partner)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(partner.id)}>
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
            <DialogTitle>{editingPartner ? 'Edit Partner' : 'Add Partner'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="name">Partner Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter partner name"
              />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="partner@example.com"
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
            <DialogTitle>Link Product Lines</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm text-gray-600 mb-4">
              Select product lines that <span className="font-medium">{linkingPartner?.name}</span> can access
            </p>
            <div className="flex items-center justify-between mb-4 pb-3 border-b">
              <span className="text-sm font-medium">
                {selectedProductLines.length} of {availableProductLines.length} selected
              </span>
              <Button variant="outline" size="sm" onClick={handleSelectAll}>
                {selectAll ? 'Deselect All' : 'Select All'}
              </Button>
            </div>
            <div className="space-y-3 max-h-[300px] overflow-y-auto">
              {availableProductLines.map((productLine) => (
                <div 
                  key={productLine} 
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer"
                  onClick={() => handleToggleProductLine(productLine)}
                >
                  <Checkbox
                    checked={selectedProductLines.includes(productLine)}
                    onCheckedChange={() => handleToggleProductLine(productLine)}
                  />
                  <label className="text-sm cursor-pointer flex-1">{productLine}</label>
                </div>
              ))}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsLinkDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveLinks}>Save Links</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
