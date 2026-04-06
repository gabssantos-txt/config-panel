import { useState } from 'react';
import { Plus, Search, Edit, Trash2, Shield } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/app/components/ui/dialog';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Badge } from '@/app/components/ui/badge';
import { Checkbox } from '@/app/components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';

interface Operator {
  id: string;
  email: string;
  permissions: string[];
  linkedEntities: {
    clients: string[];
    brands: string[];
    stores: string[];
    retailers: string[];
    storeGroups: string[];
    franchiseGroups: string[];
  };
}

export function OperatorsSection() {
  const [operators, setOperators] = useState<Operator[]>([
    { 
      id: '1', 
      email: 'operator@example.com',
      permissions: ['Backoffice Admin', 'View Reports'],
      linkedEntities: {
        clients: ['Acme Corporation'],
        brands: ['Brand X'],
        stores: [],
        retailers: ['RetailCo'],
        storeGroups: [],
        franchiseGroups: []
      }
    },
  ]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingOperator, setEditingOperator] = useState<Operator | null>(null);
  const [formData, setFormData] = useState({ email: '' });

  const availablePermissions = [
    'Backoffice Admin',
    'View Reports',
    'Edit Configurations',
    'Manage Users',
    'Manage Stores',
    'Manage Products',
    'Financial Access',
    'API Access'
  ];

  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);

  const filteredOperators = operators.filter(operator =>
    operator.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    setEditingOperator(null);
    setFormData({ email: '' });
    setSelectedPermissions([]);
    setIsDialogOpen(true);
  };

  const handleEdit = (operator: Operator) => {
    setEditingOperator(operator);
    setFormData({ email: operator.email });
    setSelectedPermissions(operator.permissions);
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    const operatorData = {
      email: formData.email,
      permissions: selectedPermissions,
      linkedEntities: editingOperator?.linkedEntities || {
        clients: [],
        brands: [],
        stores: [],
        retailers: [],
        storeGroups: [],
        franchiseGroups: []
      }
    };

    if (editingOperator) {
      setOperators(operators.map(o => 
        o.id === editingOperator.id 
          ? { ...operatorData, id: editingOperator.id } 
          : o
      ));
    } else {
      setOperators([...operators, { ...operatorData, id: Date.now().toString() }]);
    }
    setIsDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this operator?')) {
      setOperators(operators.filter(o => o.id !== id));
    }
  };

  const handleTogglePermission = (permission: string) => {
    setSelectedPermissions(prev => 
      prev.includes(permission)
        ? prev.filter(p => p !== permission)
        : [...prev, permission]
    );
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold">Operators</h2>
          <p className="text-sm text-gray-500 mt-1">Manage operators, permissions, and entity access</p>
        </div>
        <Button onClick={handleAdd}>
          <Plus className="h-4 w-4 mr-2" />
          Add Operator
        </Button>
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
              <th className="text-left p-4 text-sm font-medium text-gray-700">Email</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Permissions</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Linked Entities</th>
              <th className="text-right p-4 text-sm font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOperators.map((operator) => (
              <tr key={operator.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="p-4 text-sm">{operator.email}</td>
                <td className="p-4">
                  <div className="flex flex-wrap gap-1">
                    {operator.permissions.map((perm, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {perm}
                      </Badge>
                    ))}
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex flex-col gap-1 text-xs text-gray-600">
                    {operator.linkedEntities.clients.length > 0 && (
                      <span>Clients: {operator.linkedEntities.clients.length}</span>
                    )}
                    {operator.linkedEntities.brands.length > 0 && (
                      <span>Brands: {operator.linkedEntities.brands.length}</span>
                    )}
                    {operator.linkedEntities.retailers.length > 0 && (
                      <span>Retailers: {operator.linkedEntities.retailers.length}</span>
                    )}
                  </div>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={() => handleEdit(operator)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(operator.id)}>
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
        <DialogContent className="max-w-3xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>{editingOperator ? 'Edit Operator' : 'Add Operator'}</DialogTitle>
          </DialogHeader>
          <Tabs defaultValue="general" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="general">General</TabsTrigger>
              <TabsTrigger value="permissions">Permissions</TabsTrigger>
              <TabsTrigger value="entities">Linked Entities</TabsTrigger>
            </TabsList>
            <TabsContent value="general" className="space-y-4 p-4">
              <div>
                <Label htmlFor="email">Operator Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="operator@example.com"
                />
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex gap-2">
                  <Shield className="h-5 w-5 text-blue-600 flex-shrink-0" />
                  <div className="text-sm text-blue-900">
                    <p className="font-medium mb-1">Security Notice</p>
                    <p>Operators will be linked to permission objects for backoffice actions and report access.</p>
                  </div>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="permissions" className="space-y-4 overflow-y-auto max-h-[400px] p-4">
              <p className="text-sm text-gray-600 mb-4">
                Select permissions for this operator
              </p>
              <div className="space-y-2">
                {availablePermissions.map((permission) => (
                  <div 
                    key={permission} 
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer"
                    onClick={() => handleTogglePermission(permission)}
                  >
                    <Checkbox
                      checked={selectedPermissions.includes(permission)}
                      onCheckedChange={() => handleTogglePermission(permission)}
                    />
                    <label className="text-sm cursor-pointer flex-1">{permission}</label>
                  </div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="entities" className="space-y-4 overflow-y-auto max-h-[400px] p-4">
              <p className="text-sm text-gray-600 mb-4">
                Link operator to specific entities
              </p>
              <div className="space-y-4">
                <div>
                  <Label>Clients</Label>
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
                  <Label>Brands</Label>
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
                <div>
                  <Label>Retailers</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select retailers" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="retailer1">RetailCo</SelectItem>
                      <SelectItem value="retailer2">Retail Solutions</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Store Groups</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select store groups" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="group1">Downtown Stores</SelectItem>
                      <SelectItem value="group2">Uptown Stores</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Franchise Groups</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select franchise groups" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fgroup1">Group A</SelectItem>
                      <SelectItem value="fgroup2">Group B</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </TabsContent>
          </Tabs>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>Save Operator</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
