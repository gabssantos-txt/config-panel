import { useState } from 'react';
import { Plus, Search, Edit, Trash2, Lock, Shield } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/app/components/ui/dialog';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Switch } from '@/app/components/ui/switch';
import { Badge } from '@/app/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';

interface UserAuthorization {
  id: string;
  email: string;
  ssoEnabled: boolean;
  linkedEntities: {
    clients: string[];
    brands: string[];
    stores: string[];
    retailers: string[];
    franchiseGroups: string[];
  };
  permissions: {
    backoffice: string[];
    reports: string[];
  };
}

export function UsersSection() {
  const [users, setUsers] = useState<UserAuthorization[]>([
    { 
      id: '1', 
      email: 'user@example.com',
      ssoEnabled: true,
      linkedEntities: {
        clients: ['Acme Corporation'],
        brands: ['Brand X'],
        stores: [],
        retailers: ['RetailCo'],
        franchiseGroups: []
      },
      permissions: {
        backoffice: ['View', 'Edit'],
        reports: ['Monthly Sales Report']
      }
    },
  ]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserAuthorization | null>(null);
  const [formData, setFormData] = useState({ 
    email: '',
    ssoEnabled: false,
    password: ''
  });

  const filteredUsers = users.filter(user =>
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    setEditingUser(null);
    setFormData({ email: '', ssoEnabled: false, password: '' });
    setIsDialogOpen(true);
  };

  const handleEdit = (user: UserAuthorization) => {
    setEditingUser(user);
    setFormData({ 
      email: user.email, 
      ssoEnabled: user.ssoEnabled,
      password: ''
    });
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    const userData = {
      email: formData.email,
      ssoEnabled: formData.ssoEnabled,
      linkedEntities: editingUser?.linkedEntities || {
        clients: [],
        brands: [],
        stores: [],
        retailers: [],
        franchiseGroups: []
      },
      permissions: editingUser?.permissions || {
        backoffice: [],
        reports: []
      }
    };

    if (editingUser) {
      setUsers(users.map(u => 
        u.id === editingUser.id 
          ? { ...userData, id: editingUser.id } 
          : u
      ));
    } else {
      setUsers([...users, { ...userData, id: Date.now().toString() }]);
    }
    setIsDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this user authorization?')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold">User Authorizations</h2>
          <p className="text-sm text-gray-500 mt-1">Manage user permissions and entity access</p>
        </div>
        <Button onClick={handleAdd}>
          <Plus className="h-4 w-4 mr-2" />
          Add User
        </Button>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search users..."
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
              <th className="text-left p-4 text-sm font-medium text-gray-700">Authentication</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Linked Entities</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Permissions</th>
              <th className="text-right p-4 text-sm font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="p-4 text-sm">{user.email}</td>
                <td className="p-4">
                  <Badge variant={user.ssoEnabled ? 'default' : 'secondary'}>
                    {user.ssoEnabled ? 'SSO' : 'Password'}
                  </Badge>
                </td>
                <td className="p-4">
                  <div className="flex flex-col gap-1 text-xs text-gray-600">
                    {user.linkedEntities.clients.length > 0 && (
                      <span>Clients: {user.linkedEntities.clients.length}</span>
                    )}
                    {user.linkedEntities.brands.length > 0 && (
                      <span>Brands: {user.linkedEntities.brands.length}</span>
                    )}
                    {user.linkedEntities.retailers.length > 0 && (
                      <span>Retailers: {user.linkedEntities.retailers.length}</span>
                    )}
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex flex-wrap gap-1">
                    {user.permissions.backoffice.map((perm, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {perm}
                      </Badge>
                    ))}
                  </div>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={() => handleEdit(user)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(user.id)}>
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
            <DialogTitle>{editingUser ? 'Edit User Authorization' : 'Add User Authorization'}</DialogTitle>
          </DialogHeader>
          <Tabs defaultValue="general" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="general">General</TabsTrigger>
              <TabsTrigger value="entities">Linked Entities</TabsTrigger>
              <TabsTrigger value="permissions">Permissions</TabsTrigger>
            </TabsList>
            <TabsContent value="general" className="space-y-4 p-4">
              <div>
                <Label htmlFor="email">User Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="user@example.com"
                />
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-gray-600" />
                  <div>
                    <Label htmlFor="ssoEnabled">Enable SSO</Label>
                    <p className="text-xs text-gray-500">Use Single Sign-On authentication</p>
                  </div>
                </div>
                <Switch
                  id="ssoEnabled"
                  checked={formData.ssoEnabled}
                  onCheckedChange={(checked) => setFormData({ ...formData, ssoEnabled: checked })}
                />
              </div>
              {!formData.ssoEnabled && (
                <div>
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="password"
                      type="password"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      placeholder="Enter password"
                      className="pl-10"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {editingUser ? 'Leave blank to keep current password' : 'Set initial password'}
                  </p>
                </div>
              )}
            </TabsContent>
            <TabsContent value="entities" className="space-y-4 overflow-y-auto max-h-[400px] p-4">
              <p className="text-sm text-gray-600 mb-4">
                Link user to specific entities for scoped access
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
                  <Label>Stores</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select stores" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="store1">MegaStore Downtown</SelectItem>
                      <SelectItem value="store2">QuickMart Uptown</SelectItem>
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
            <TabsContent value="permissions" className="space-y-4 overflow-y-auto max-h-[400px] p-4">
              <div>
                <h4 className="font-medium mb-3">Backoffice Permissions</h4>
                <div className="space-y-2">
                  {['View', 'Edit', 'Delete', 'Manage Users', 'Financial Access'].map((perm) => (
                    <div key={perm} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50">
                      <input type="checkbox" id={`backoffice-${perm}`} className="rounded" />
                      <label htmlFor={`backoffice-${perm}`} className="text-sm flex-1 cursor-pointer">
                        {perm}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t">
                <h4 className="font-medium mb-3">Report Access</h4>
                <div className="space-y-2">
                  {['Monthly Sales Report', 'Inventory Report', 'Financial Report', 'Analytics Dashboard'].map((report) => (
                    <div key={report} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50">
                      <input type="checkbox" id={`report-${report}`} className="rounded" />
                      <label htmlFor={`report-${report}`} className="text-sm flex-1 cursor-pointer">
                        {report}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>Save User</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
