import { useState, useEffect } from 'react';
import { Plus, Search, Edit, Key, RefreshCw, Send, Copy, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/app/components/ui/dialog';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Badge } from '@/app/components/ui/badge';

interface ChavesDeAcessoTabProps {
  data: any;
  onChange: (data: any) => void;
}

interface APIKey {
  id: string;
  context: string;
  key: string;
  linkedEntity: string;
  limit: number;
  lastUpdated: string;
  lastSent: string;
}

export function ChavesDeAcessoTab({ data, onChange }: ChavesDeAcessoTabProps) {
  const [apiKeys, setApiKeys] = useState<APIKey[]>(data.apiKeys || [
    { 
      id: '1', 
      context: 'Production',
      key: 'pk_live_51Hxxx...xxxxx',
      linkedEntity: data.name || 'Current Entity',
      limit: 100000,
      lastUpdated: '2025-01-29',
      lastSent: '-'
    },
    { 
      id: '2', 
      context: 'Testing',
      key: 'pk_test_82Jyyy...yyyyy',
      linkedEntity: data.name || 'Current Entity',
      limit: 50000,
      lastUpdated: '2025-01-29',
      lastSent: '-'
    },
    { 
      id: '3', 
      context: 'api-connect',
      key: 'pk_conn_23Kzzz...zzzzz',
      linkedEntity: data.name || 'Current Entity',
      limit: 200000,
      lastUpdated: '2025-01-29',
      lastSent: '-'
    },
    { 
      id: '4', 
      context: 'api-backoffice',
      key: 'pk_back_99Lwww...wwwww',
      linkedEntity: data.name || 'Current Entity',
      limit: 10000,
      lastUpdated: '2025-01-29',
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
    limit: 10000
  });

  useEffect(() => {
    onChange({ apiKeys });
  }, [apiKeys]);

  const filteredKeys = apiKeys.filter(key =>
    key.context.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    setEditingKey(null);
    setFormData({ context: '', limit: 10000 });
    setIsDialogOpen(true);
  };

  const handleEdit = (key: APIKey) => {
    setEditingKey(key);
    setFormData({ 
      context: key.context, 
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
      setApiKeys(apiKeys.map(k => 
        k.id === editingKey.id 
          ? { ...k, context: formData.context, limit: formData.limit, key: newKey, lastUpdated: today } 
          : k
      ));
    } else {
      setApiKeys([...apiKeys, { 
        id: Date.now().toString(),
        context: formData.context,
        limit: formData.limit,
        key: newKey,
        linkedEntity: data.name || 'Current Entity',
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
      setApiKeys(apiKeys.map(k => 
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
      setApiKeys(apiKeys.map(k => 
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
    <div className="p-8 max-w-6xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold">Access Keys</h2>
          <p className="text-sm text-gray-500 mt-1">Manage API keys with context and limits for this registration</p>
        </div>
        <Button onClick={handleAdd} className="bg-[#e61381] text-white hover:bg-[#c91171]">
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

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="text-left p-4 text-sm font-medium text-gray-700">Context</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">API Key</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Limit</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Last Updated</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Last Sent</th>
              <th className="text-right p-4 text-sm font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredKeys.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-gray-500 italic">
                  No API keys generated yet
                </td>
              </tr>
            ) : (
              filteredKeys.map((key) => (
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
                  <td className="p-4 text-sm">{key.limit.toLocaleString()}</td>
                  <td className="p-4 text-sm text-gray-600">{key.lastUpdated}</td>
                  <td className="p-4 text-sm text-gray-600">{key.lastSent}</td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="sm" onClick={() => handleSendKey(key)} title="Send Key">
                        <Send className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleRegenerateKey(key)} title="Regenerate">
                        <RefreshCw className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(key)} title="Edit">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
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
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-900">
                {editingKey 
                  ? 'A new API key will be generated. The previous key will be invalidated.'
                  : 'The API key will be generated automatically in the backend.'}
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} className="bg-[#e61381] text-white hover:bg-[#c91171]">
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
            <Button onClick={handleConfirmSend} disabled={!sendEmail} className="bg-[#e61381] text-white hover:bg-[#c91171]">
              <Send className="h-4 w-4 mr-2" />
              Send Key
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
