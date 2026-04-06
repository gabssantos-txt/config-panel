import { useState } from 'react';
import { Plus, Search, Edit, Trash2, Upload, Download, FolderOpen } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/app/components/ui/dialog';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Switch } from '@/app/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Badge } from '@/app/components/ui/badge';

interface Store {
  id: string;
  companyName: string;
  cnpj: string;
  tradeName: string;
  franchiseGroup: string;
  storeGroup: string;
  storeId: string;
  isActive: boolean;
  isDigital: boolean;
}

export function StoresSection() {
  const [stores, setStores] = useState<Store[]>([
    { 
      id: '1', 
      companyName: 'Store Corp LLC', 
      cnpj: '12.345.678/0001-90',
      tradeName: 'MegaStore Downtown',
      franchiseGroup: 'Group A',
      storeGroup: 'Downtown Stores',
      storeId: 'ST-001',
      isActive: true,
      isDigital: true
    },
    { 
      id: '2', 
      companyName: 'Retail Point Inc', 
      cnpj: '98.765.432/0001-10',
      tradeName: 'QuickMart Uptown',
      franchiseGroup: 'Group B',
      storeGroup: 'Uptown Stores',
      storeId: 'ST-002',
      isActive: true,
      isDigital: false
    },
  ]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isImportDialogOpen, setIsImportDialogOpen] = useState(false);
  const [editingStore, setEditingStore] = useState<Store | null>(null);
  const [formData, setFormData] = useState({ 
    companyName: '', 
    cnpj: '',
    tradeName: '',
    franchiseGroup: '',
    storeGroup: '',
    storeId: '',
    isActive: true,
    isDigital: false
  });

  const filteredStores = stores.filter(store =>
    store.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    store.tradeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    store.cnpj.includes(searchTerm)
  );

  const handleAdd = () => {
    setEditingStore(null);
    setFormData({ 
      companyName: '', 
      cnpj: '',
      tradeName: '',
      franchiseGroup: '',
      storeGroup: '',
      storeId: '',
      isActive: true,
      isDigital: false
    });
    setIsDialogOpen(true);
  };

  const handleEdit = (store: Store) => {
    setEditingStore(store);
    setFormData(store);
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (editingStore) {
      setStores(stores.map(s => s.id === editingStore.id ? { ...formData, id: editingStore.id } : s));
    } else {
      setStores([...stores, { ...formData, id: Date.now().toString() }]);
    }
    setIsDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this store?')) {
      setStores(stores.filter(s => s.id !== id));
    }
  };

  const handleImportTemplate = () => {
    alert('Downloading CSV template...');
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold">Stores</h2>
          <p className="text-sm text-gray-500 mt-1">Manage store information and groupings</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setIsImportDialogOpen(true)}>
            <Upload className="h-4 w-4 mr-2" />
            Import
          </Button>
          <Button onClick={handleAdd}>
            <Plus className="h-4 w-4 mr-2" />
            Add Store
          </Button>
        </div>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search stores by name, CNPJ..."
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
              <th className="text-left p-4 text-sm font-medium text-gray-700">Store ID</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Company Name</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Trade Name</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">CNPJ</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Groups</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Status</th>
              <th className="text-right p-4 text-sm font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStores.map((store) => (
              <tr key={store.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="p-4 text-sm font-mono">{store.storeId}</td>
                <td className="p-4 text-sm">{store.companyName}</td>
                <td className="p-4 text-sm text-gray-600">{store.tradeName}</td>
                <td className="p-4 text-sm font-mono text-gray-600">{store.cnpj}</td>
                <td className="p-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-gray-500">F: {store.franchiseGroup}</span>
                    <span className="text-xs text-gray-500">S: {store.storeGroup}</span>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex gap-1">
                    <Badge variant={store.isActive ? 'default' : 'secondary'}>
                      {store.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                    {store.isDigital && <Badge variant="outline">Digital</Badge>}
                  </div>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={() => handleEdit(store)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(store.id)}>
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
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingStore ? 'Edit Store' : 'Add Store'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4 max-h-[500px] overflow-y-auto">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="storeId">Store ID</Label>
                <Input
                  id="storeId"
                  value={formData.storeId}
                  onChange={(e) => setFormData({ ...formData, storeId: e.target.value })}
                  placeholder="ST-XXX"
                />
              </div>
              <div>
                <Label htmlFor="cnpj">CNPJ</Label>
                <Input
                  id="cnpj"
                  value={formData.cnpj}
                  onChange={(e) => setFormData({ ...formData, cnpj: e.target.value })}
                  placeholder="XX.XXX.XXX/XXXX-XX"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="companyName">Company Name</Label>
              <Input
                id="companyName"
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                placeholder="Legal company name"
              />
            </div>
            <div>
              <Label htmlFor="tradeName">Trade Name</Label>
              <Input
                id="tradeName"
                value={formData.tradeName}
                onChange={(e) => setFormData({ ...formData, tradeName: e.target.value })}
                placeholder="Commercial name"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="franchiseGroup">Franchise Group</Label>
                <Select 
                  value={formData.franchiseGroup}
                  onValueChange={(value) => setFormData({ ...formData, franchiseGroup: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select group" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Group A">Group A</SelectItem>
                    <SelectItem value="Group B">Group B</SelectItem>
                    <SelectItem value="Group C">Group C</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="storeGroup">Store Group</Label>
                <Select 
                  value={formData.storeGroup}
                  onValueChange={(value) => setFormData({ ...formData, storeGroup: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select group" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Downtown Stores">Downtown Stores</SelectItem>
                    <SelectItem value="Uptown Stores">Uptown Stores</SelectItem>
                    <SelectItem value="Suburban Stores">Suburban Stores</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <Label htmlFor="isActive">Active Status</Label>
                <p className="text-xs text-gray-500">Enable store operations</p>
              </div>
              <Switch
                id="isActive"
                checked={formData.isActive}
                onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
              />
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <Label htmlFor="isDigital">Digital Store</Label>
                <p className="text-xs text-gray-500">Enable digital capabilities</p>
              </div>
              <Switch
                id="isDigital"
                checked={formData.isDigital}
                onCheckedChange={(checked) => setFormData({ ...formData, isDigital: checked })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isImportDialogOpen} onOpenChange={setIsImportDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Import Stores</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <p className="text-sm text-gray-600">
              Import stores in bulk using CSV, XLS, or TXT files
            </p>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
              <Upload className="h-12 w-12 mx-auto text-gray-400 mb-3" />
              <p className="text-sm font-medium">Click to upload or drag and drop</p>
              <p className="text-xs text-gray-500 mt-1">CSV, XLS, or TXT (max. 10MB)</p>
            </div>
            <Button variant="outline" className="w-full" onClick={handleImportTemplate}>
              <Download className="h-4 w-4 mr-2" />
              Download Template
            </Button>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsImportDialogOpen(false)}>Cancel</Button>
            <Button>Import</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
