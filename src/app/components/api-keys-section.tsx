import { useState } from 'react';
import { Plus, Search, Edit, Key, RefreshCw, Send, Copy, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/app/components/ui/dialog';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Badge } from '@/app/components/ui/badge';

interface APIKey {
  id: string;
  context: string;
  key: string;
  linkedRetailer: string;
  limit: number;
  lastUpdated: string;
  lastSent: string;
}

export function APIKeysSection() {
  const [apiKeys, setAPIKeys] = useState<APIKey[]>([
    { 
      id: '1', 
      context: 'Production',
      key: 'pk_live_51Hxxx...xxxxx',
      linkedRetailer: 'RetailCo',
      limit: 100000,
      lastUpdated: '2025-01-15',
      lastSent: '2025-01-15'
    },
    { 
      id: '2', 
      context: 'Testing',
      key: 'pk_test_82Jyyy...yyyyy',
      linkedRetailer: 'RetailCo',
      limit: 50000,
      lastUpdated: '2025-01-20',
      lastSent: '-'
    },
    { 
      id: '3', 
      context: 'api-connect',
      key: 'pk_conn_23Kzzz...zzzzz',
      linkedRetailer: 'Global Partners',
      limit: 200000,
      lastUpdated: '2025-01-25',
      lastSent: '2025-01-26'
    },
    { 
      id: '4', 
      context: 'api-backoffice',
      key: 'pk_back_99Lwww...wwwww',
      linkedRetailer: 'Internal Ops',
      limit: 0,
      lastUpdated: '2025-01-28',
      lastSent: '-'
    },
  ]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSendDialogOpen, setIsSendDialogOpen] = useState(false);
  const [editingKey, setEditingKey] = useState<APIKey | null>(null);
  const [sendingKey, setSendingKey] = useState<APIKey | null>(null);
  const [showKeys, setShowKeys] = useState<{ [key: string]: boolean }>({});
  const [sendEmail, setSendEmail] = useState('');
  
  const [formData, setFormData] = useState({ 
    context: '', 
    linkedRetailer: '',
    limit: 10000
  });

  const filteredKeys = apiKeys.filter(key =>
    key.context.toLowerCase().includes(searchTerm.toLowerCase()) ||
    key.linkedRetailer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    setEditingKey(null);
    setFormData({ context: '', linkedRetailer: '', limit: 10000 });
    setIsDialogOpen(true);
  };

  const handleEdit = (key: APIKey) => {
    setEditingKey(key);
    setFormData({ 
      context: key.context, 
      linkedRetailer: key.linkedRetailer,
      limit: key.limit
    });
    setIsDialogOpen(true);
  };

  const generateKey = () => {
    const prefix = formData.context === 'Production' ? 'pk_live' : 'pk_test';
    const randomKey = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    return `${prefix}_${randomKey}`;
  };

  const handleSave = () => {
    const newKey = generateKey();
    const today = new Date().toISOString().split('T')[0];
    
    if (editingKey) {
      setAPIKeys(apiKeys.map(k => 
        k.id === editingKey.id 
          ? { ...formData, id: editingKey.id, key: newKey, lastUpdated: today, lastSent: editingKey.lastSent } 
          : k
      ));
    } else {
      setAPIKeys([...apiKeys, { 
        ...formData, 
        id: Date.now().toString(),
        key: newKey,
        lastUpdated: today,
        lastSent: '-'
      }]);
    }
    setIsDialogOpen(false);
  };

  const handleRegenerateKey = (key: APIKey) => {
    if (confirm('Are you sure you want to regenerate this API key? The old key will be invalidated.')) {
      const newKey = generateKey();
      const today = new Date().toISOString().split('T')[0];
      setAPIKeys(apiKeys.map(k => 
        k.id === key.id 
          ? { ...k, key: newKey, lastUpdated: today } 
          : k
      ));
    }
  };

  const handleSendKey = (key: APIKey) => {
    setSendingKey(key);
    setSendEmail('');
    setIsSendDialogOpen(true);
  };

  const handleConfirmSend = () => {
    if (sendingKey && sendEmail) {
      const today = new Date().toISOString().split('T')[0];
      setAPIKeys(apiKeys.map(k => 
        k.id === sendingKey.id 
          ? { ...k, lastSent: today } 
          : k
      ));
      alert(`API key sent to ${sendEmail}`);
      setIsSendDialogOpen(false);
    }
  };

  const handleCopyKey = (key: string) => {
    navigator.clipboard.writeText(key);
    alert('API key copied to clipboard');
  };

  const toggleShowKey = (id: string) => {
    setShowKeys(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const maskKey = (key: string) => {
    const parts = key.split('_');
    if (parts.length >= 2) {
      return `${parts[0]}_${parts[1]}_${'*'.repeat(20)}`;
    }
    return '*'.repeat(key.length);
  };

  const getBadgeVariant = (context: string) => {
    switch (context.toLowerCase()) {
      case 'production': return 'default';
      case 'testing': return 'secondary';
      case 'api-connect': return 'outline';
      case 'api-backoffice': return 'destructive';
      default: return 'secondary';
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold">API Access Keys</h2>
          <p className="text-sm text-gray-500 mt-1">Manage API keys with context and limits</p>
        </div>
        <Button onClick={handleAdd}>
          <Plus className="h-4 w-4 mr-2" />
          Generate New Key
        </Button>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search API keys..."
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
              <th className="text-left p-4 text-sm font-medium text-gray-700">Context</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">API Key</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Linked Retailer</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Limit</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Last Updated</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Last Sent</th>
              <th className="text-right p-4 text-sm font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredKeys.map((key) => (
              <tr key={key.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="p-4">
                  <Badge variant={getBadgeVariant(key.context)}>
                    {key.context}
                  </Badge>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <code className="text-sm font-mono bg-gray-100 px-2 py-1 rounded">
                      {showKeys[key.id] ? key.key : maskKey(key.key)}
                    </code>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => toggleShowKey(key.id)}
                    >
                      {showKeys[key.id] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => handleCopyKey(key.key)}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
                <td className="p-4 text-sm">{key.linkedRetailer}</td>
                <td className="p-4 text-sm">{key.limit.toLocaleString()}</td>
                <td className="p-4 text-sm text-gray-600">{key.lastUpdated}</td>
                <td className="p-4 text-sm text-gray-600">{key.lastSent}</td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={() => handleSendKey(key)}>
                      <Send className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleRegenerateKey(key)}>
                      <RefreshCw className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleEdit(key)}>
                      <Edit className="h-4 w-4" />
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
            <DialogTitle>
              <div className="flex items-center gap-2">
                <Key className="h-5 w-5" />
                {editingKey ? 'Update API Key' : 'Generate New API Key'}
              </div>
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="context">Context</Label>
              <Select 
                value={formData.context}
                onValueChange={(value) => setFormData({ ...formData, context: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select context" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Production">Production</SelectItem>
                  <SelectItem value="Testing">Testing</SelectItem>
                  <SelectItem value="Development">Development</SelectItem>
                  <SelectItem value="Sandbox">Sandbox</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="linkedRetailer">Linked Retailer</Label>
              <Select 
                value={formData.linkedRetailer}
                onValueChange={(value) => setFormData({ ...formData, linkedRetailer: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select retailer" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="RetailCo">RetailCo</SelectItem>
                  <SelectItem value="Retail Solutions">Retail Solutions</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="limit">Request Limit</Label>
              <Input
                id="limit"
                type="number"
                value={formData.limit}
                onChange={(e) => setFormData({ ...formData, limit: parseInt(e.target.value) || 0 })}
                placeholder="10000"
              />
              <p className="text-xs text-gray-500 mt-1">Maximum number of API requests per month</p>
            </div>
            <div className="p-4 bg-pink-50 rounded-lg">
              <p className="text-sm text-[#e61381]">
                {editingKey 
                  ? 'A new API key will be generated. The previous key will be invalidated.'
                  : 'The API key will be generated automatically in the backend.'}
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>
              {editingKey ? 'Update Key' : 'Generate Key'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isSendDialogOpen} onOpenChange={setIsSendDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Send API Key</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <p className="text-sm text-gray-600">
              Send API key for: <span className="font-medium">{sendingKey?.context}</span>
            </p>
            <div>
              <Label htmlFor="sendEmail">Recipient Email</Label>
              <Input
                id="sendEmail"
                type="email"
                value={sendEmail}
                onChange={(e) => setSendEmail(e.target.value)}
                placeholder="recipient@example.com"
              />
            </div>
            {sendingKey && (
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-600 mb-2">API Key Preview:</p>
                <code className="text-sm font-mono bg-gray-100 px-2 py-1 rounded block">
                  {sendingKey.key}
                </code>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsSendDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleConfirmSend} disabled={!sendEmail}>
              <Send className="h-4 w-4 mr-2" />
              Send Key
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
