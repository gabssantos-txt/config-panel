import { useState } from 'react';
import { Plus, Search, Edit, Trash2, Settings, ExternalLink } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/app/components/ui/dialog';
import { Label } from '@/app/components/ui/label';
import { Textarea } from '@/app/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Switch } from '@/app/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';

interface Whitelabel {
  id: string;
  name: string;
  description: string;
  primaryColor: string;
  secondaryColor: string;
  instanceUrl: string;
}

export function WhitelabelsSection() {
  const [whitelabels, setWhitelabels] = useState<Whitelabel[]>([
    { 
      id: '1', 
      name: 'Corporate Portal', 
      description: 'Main corporate whitelabel instance',
      primaryColor: '#2563EB',
      secondaryColor: '#1E40AF',
      instanceUrl: 'https://portal.example.com'
    },
  ]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isConfigDialogOpen, setIsConfigDialogOpen] = useState(false);
  const [editingWhitelabel, setEditingWhitelabel] = useState<Whitelabel | null>(null);
  const [configuringWhitelabel, setConfiguringWhitelabel] = useState<Whitelabel | null>(null);

  const [formData, setFormData] = useState({ 
    name: '', 
    description: '',
    primaryColor: '#2563EB',
    secondaryColor: '#1E40AF',
    instanceUrl: ''
  });

  const filteredWhitelabels = whitelabels.filter(wl =>
    wl.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    setEditingWhitelabel(null);
    setFormData({ 
      name: '', 
      description: '',
      primaryColor: '#2563EB',
      secondaryColor: '#1E40AF',
      instanceUrl: ''
    });
    setIsDialogOpen(true);
  };

  const handleEdit = (whitelabel: Whitelabel) => {
    setEditingWhitelabel(whitelabel);
    setFormData(whitelabel);
    setIsDialogOpen(true);
  };

  const handleConfigure = (whitelabel: Whitelabel) => {
    setConfiguringWhitelabel(whitelabel);
    setIsConfigDialogOpen(true);
  };

  const handleSave = () => {
    if (editingWhitelabel) {
      setWhitelabels(whitelabels.map(wl => 
        wl.id === editingWhitelabel.id ? { ...formData, id: editingWhitelabel.id } : wl
      ));
    } else {
      setWhitelabels([...whitelabels, { ...formData, id: Date.now().toString() }]);
    }
    setIsDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this whitelabel?')) {
      setWhitelabels(whitelabels.filter(wl => wl.id !== id));
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold">Whitelabels</h2>
          <p className="text-sm text-gray-500 mt-1">Manage whitelabel instances and configurations</p>
        </div>
        <Button onClick={handleAdd}>
          <Plus className="h-4 w-4 mr-2" />
          Create Whitelabel
        </Button>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search whitelabels..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredWhitelabels.map((whitelabel) => (
          <div key={whitelabel.id} className="bg-white rounded-lg border border-gray-200 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-1">{whitelabel.name}</h3>
                <a 
                  href={whitelabel.instanceUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-blue-600 hover:underline flex items-center gap-1"
                >
                  {whitelabel.instanceUrl}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" onClick={() => handleConfigure(whitelabel)}>
                  <Settings className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" onClick={() => handleEdit(whitelabel)}>
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" onClick={() => handleDelete(whitelabel.id)}>
                  <Trash2 className="h-4 w-4 text-red-600" />
                </Button>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-4">{whitelabel.description}</p>
            <div className="flex items-center gap-2">
              <div 
                className="w-8 h-8 rounded border border-gray-200" 
                style={{ backgroundColor: whitelabel.primaryColor }}
              />
              <div 
                className="w-8 h-8 rounded border border-gray-200" 
                style={{ backgroundColor: whitelabel.secondaryColor }}
              />
            </div>
          </div>
        ))}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingWhitelabel ? 'Edit Whitelabel' : 'Create Whitelabel'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="name">Whitelabel Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter whitelabel name"
              />
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Brief description..."
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="instanceUrl">Instance URL</Label>
              <Input
                id="instanceUrl"
                value={formData.instanceUrl}
                onChange={(e) => setFormData({ ...formData, instanceUrl: e.target.value })}
                placeholder="https://instance.example.com"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="primaryColor">Primary Color</Label>
                <div className="flex gap-2">
                  <Input
                    id="primaryColor"
                    type="color"
                    value={formData.primaryColor}
                    onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                    className="w-20 h-10"
                  />
                  <Input
                    value={formData.primaryColor}
                    onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                    placeholder="#000000"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="secondaryColor">Secondary Color</Label>
                <div className="flex gap-2">
                  <Input
                    id="secondaryColor"
                    type="color"
                    value={formData.secondaryColor}
                    onChange={(e) => setFormData({ ...formData, secondaryColor: e.target.value })}
                    className="w-20 h-10"
                  />
                  <Input
                    value={formData.secondaryColor}
                    onChange={(e) => setFormData({ ...formData, secondaryColor: e.target.value })}
                    placeholder="#000000"
                  />
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isConfigDialogOpen} onOpenChange={setIsConfigDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Configure: {configuringWhitelabel?.name}</DialogTitle>
          </DialogHeader>
          <Tabs defaultValue="branding" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="branding">Branding</TabsTrigger>
              <TabsTrigger value="links">Links</TabsTrigger>
              <TabsTrigger value="features">Feature Flags</TabsTrigger>
              <TabsTrigger value="custom">Custom Config</TabsTrigger>
            </TabsList>
            <TabsContent value="branding" className="space-y-4 overflow-y-auto max-h-[400px] p-4">
              <div>
                <Label>Favicon</Label>
                <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <p className="text-sm text-gray-500">Upload favicon (16x16 or 32x32)</p>
                </div>
              </div>
              <div>
                <Label>Logo</Label>
                <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <p className="text-sm text-gray-500">Upload logo image</p>
                </div>
              </div>
              <div>
                <Label>Font Family</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select font" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="inter">Inter</SelectItem>
                    <SelectItem value="roboto">Roboto</SelectItem>
                    <SelectItem value="opensans">Open Sans</SelectItem>
                    <SelectItem value="lato">Lato</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </TabsContent>
            <TabsContent value="links" className="space-y-4 overflow-y-auto max-h-[400px] p-4">
              <div className="space-y-3">
                <div className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium">Custom Links</h4>
                    <Button size="sm" variant="outline">
                      <Plus className="h-3 w-3 mr-1" />
                      Add Link
                    </Button>
                  </div>
                  <div className="space-y-3">
                    <div className="grid grid-cols-12 gap-2">
                      <div className="col-span-4">
                        <Input placeholder="Link title" />
                      </div>
                      <div className="col-span-7">
                        <Input placeholder="https://example.com" />
                      </div>
                      <div className="col-span-1">
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <Label>Instance Link Description</Label>
                  <Textarea placeholder="Description for instance links..." rows={2} />
                </div>
              </div>
            </TabsContent>
            <TabsContent value="features" className="space-y-4 overflow-y-auto max-h-[400px] p-4">
              <p className="text-sm text-gray-600 mb-4">Activate feature flags for this whitelabel instance</p>
              <div className="space-y-2">
                {[
                  'Enable Gift Card Conversion',
                  'Enable Digital Wallet',
                  'Enable Multi-Currency',
                  'Enable Advanced Analytics',
                  'Enable Custom Branding',
                  'Enable API Access',
                  'Enable Bulk Operations'
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <Label>{feature}</Label>
                    <Switch />
                  </div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="custom" className="space-y-4 overflow-y-auto max-h-[400px] p-4">
              <div>
                <Label>Custom Configuration (JSON)</Label>
                <Textarea
                  placeholder='{\n  "key": "value"\n}'
                  rows={12}
                  className="font-mono text-sm"
                />
              </div>
              <p className="text-xs text-gray-500">
                Add custom configuration options in JSON format
              </p>
            </TabsContent>
          </Tabs>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsConfigDialogOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsConfigDialogOpen(false)}>Save Configuration</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
