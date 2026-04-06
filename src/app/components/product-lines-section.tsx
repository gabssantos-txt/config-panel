import { useState } from 'react';
import { Plus, Search, Edit, Trash2, Settings, ChevronRight } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/app/components/ui/dialog';
import { Label } from '@/app/components/ui/label';
import { Textarea } from '@/app/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Switch } from '@/app/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Badge } from '@/app/components/ui/badge';

interface ProductLine {
  id: string;
  name: string;
  category: string;
  description: string;
  isTest: boolean;
  primaryColor: string;
  secondaryColor: string;
  visibleB2BHome: boolean;
  visibleZiftConverter: boolean;
}

export function ProductLinesSection() {
  const [productLines, setProductLines] = useState<ProductLine[]>([
    { 
      id: '1', 
      name: 'Premium Gift Cards', 
      category: 'Gift Cards',
      description: 'High-value premium gift card line',
      isTest: false,
      primaryColor: '#3B82F6',
      secondaryColor: '#1E40AF',
      visibleB2BHome: true,
      visibleZiftConverter: true
    },
  ]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isConfigDialogOpen, setIsConfigDialogOpen] = useState(false);
  const [editingProductLine, setEditingProductLine] = useState<ProductLine | null>(null);
  const [configuringProductLine, setConfiguringProductLine] = useState<ProductLine | null>(null);
  const [formData, setFormData] = useState({ 
    name: '', 
    category: '',
    description: '',
    isTest: false,
    primaryColor: '#3B82F6',
    secondaryColor: '#1E40AF',
    visibleB2BHome: true,
    visibleZiftConverter: true
  });

  const filteredProductLines = productLines.filter(pl =>
    pl.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pl.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    setEditingProductLine(null);
    setFormData({ 
      name: '', 
      category: '',
      description: '',
      isTest: false,
      primaryColor: '#3B82F6',
      secondaryColor: '#1E40AF',
      visibleB2BHome: true,
      visibleZiftConverter: true
    });
    setIsDialogOpen(true);
  };

  const handleEdit = (productLine: ProductLine) => {
    setEditingProductLine(productLine);
    setFormData(productLine);
    setIsDialogOpen(true);
  };

  const handleConfigure = (productLine: ProductLine) => {
    setConfiguringProductLine(productLine);
    setIsConfigDialogOpen(true);
  };

  const handleSave = () => {
    if (editingProductLine) {
      setProductLines(productLines.map(pl => 
        pl.id === editingProductLine.id ? { ...formData, id: editingProductLine.id } : pl
      ));
    } else {
      setProductLines([...productLines, { ...formData, id: Date.now().toString() }]);
    }
    setIsDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this product line?')) {
      setProductLines(productLines.filter(pl => pl.id !== id));
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold">Product Lines</h2>
          <p className="text-sm text-gray-500 mt-1">Manage product categories and configurations</p>
        </div>
        <Button onClick={handleAdd}>
          <Plus className="h-4 w-4 mr-2" />
          Add Product Line
        </Button>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search product lines..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredProductLines.map((productLine) => (
          <div key={productLine.id} className="bg-white rounded-lg border border-gray-200 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-lg">{productLine.name}</h3>
                  {productLine.isTest && <Badge variant="secondary">Test</Badge>}
                </div>
                <span className="text-sm text-gray-600">{productLine.category}</span>
              </div>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" onClick={() => handleConfigure(productLine)}>
                  <Settings className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" onClick={() => handleEdit(productLine)}>
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" onClick={() => handleDelete(productLine.id)}>
                  <Trash2 className="h-4 w-4 text-red-600" />
                </Button>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-4">{productLine.description}</p>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-2">
                <div 
                  className="w-6 h-6 rounded border border-gray-200" 
                  style={{ backgroundColor: productLine.primaryColor }}
                />
                <div 
                  className="w-6 h-6 rounded border border-gray-200" 
                  style={{ backgroundColor: productLine.secondaryColor }}
                />
              </div>
            </div>
            <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
              <div className="flex gap-2">
                {productLine.visibleB2BHome && <Badge variant="outline" className="text-xs">B2B Home</Badge>}
                {productLine.visibleZiftConverter && <Badge variant="outline" className="text-xs">Zift Converter</Badge>}
              </div>
              <Button variant="ghost" size="sm" onClick={() => handleConfigure(productLine)} className="text-xs">
                Configure <ChevronRight className="h-3 w-3 ml-1" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingProductLine ? 'Edit Product Line' : 'Add Product Line'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Product Line Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter product line name"
                />
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <Select 
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Gift Cards">Gift Cards</SelectItem>
                    <SelectItem value="Loyalty Cards">Loyalty Cards</SelectItem>
                    <SelectItem value="Prepaid Cards">Prepaid Cards</SelectItem>
                    <SelectItem value="Digital Vouchers">Digital Vouchers</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Product line description..."
                rows={3}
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
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <Label htmlFor="isTest">Test Mode</Label>
                <Switch
                  id="isTest"
                  checked={formData.isTest}
                  onCheckedChange={(checked) => setFormData({ ...formData, isTest: checked })}
                />
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <Label htmlFor="visibleB2BHome">Visible on B2B Home</Label>
                <Switch
                  id="visibleB2BHome"
                  checked={formData.visibleB2BHome}
                  onCheckedChange={(checked) => setFormData({ ...formData, visibleB2BHome: checked })}
                />
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <Label htmlFor="visibleZiftConverter">Visible on Zift Converter</Label>
                <Switch
                  id="visibleZiftConverter"
                  checked={formData.visibleZiftConverter}
                  onCheckedChange={(checked) => setFormData({ ...formData, visibleZiftConverter: checked })}
                />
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
            <DialogTitle>Configure: {configuringProductLine?.name}</DialogTitle>
          </DialogHeader>
          <Tabs defaultValue="general" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="general">General</TabsTrigger>
              <TabsTrigger value="giftcard">Gift Card</TabsTrigger>
              <TabsTrigger value="branding">Branding</TabsTrigger>
              <TabsTrigger value="advanced">Advanced</TabsTrigger>
            </TabsList>
            <TabsContent value="general" className="space-y-4 overflow-y-auto max-h-[400px] p-4">
              <div>
                <Label>About Product</Label>
                <Textarea placeholder="About this product..." rows={3} />
              </div>
              <div>
                <Label>How to Use</Label>
                <Textarea placeholder="Usage instructions..." rows={3} />
              </div>
              <div>
                <Label>FAQ</Label>
                <Textarea placeholder="Frequently asked questions..." rows={3} />
              </div>
              <div>
                <Label>Terms & Conditions</Label>
                <Textarea placeholder="Terms and conditions..." rows={3} />
              </div>
            </TabsContent>
            <TabsContent value="giftcard" className="space-y-4 overflow-y-auto max-h-[400px] p-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Gift Card Name</Label>
                  <Input placeholder="Gift card display name" />
                </div>
                <div>
                  <Label>Extended BIN</Label>
                  <Input placeholder="Extended BIN number" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>BIN</Label>
                  <Input placeholder="BIN number" />
                </div>
                <div>
                  <Label>UPC</Label>
                  <Input placeholder="UPC code" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Revalidation Time (days)</Label>
                  <Input type="number" placeholder="30" />
                </div>
                <div>
                  <Label>Expiration Time (days)</Label>
                  <Input type="number" placeholder="365" />
                </div>
              </div>
              <div>
                <Label>Barcode Encoding Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select encoding" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="UAB">UAB</SelectItem>
                    <SelectItem value="IAB">IAB</SelectItem>
                    <SelectItem value="Todo">Todo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Redemption Field Prefix</Label>
                <Input placeholder="Prefix for redemption" />
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <Label>Signature Gift Card</Label>
                <Switch />
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <Label>Online Redemption</Label>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <Label>In-Store Redemption</Label>
                <Switch defaultChecked />
              </div>
            </TabsContent>
            <TabsContent value="branding" className="space-y-4 overflow-y-auto max-h-[400px] p-4">
              <div>
                <Label>Favicon</Label>
                <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-500">Upload favicon image</p>
                </div>
              </div>
              <div>
                <Label>Logo</Label>
                <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-500">Upload logo image</p>
                </div>
              </div>
              <div>
                <Label>Font</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select font" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="inter">Inter</SelectItem>
                    <SelectItem value="roboto">Roboto</SelectItem>
                    <SelectItem value="opensans">Open Sans</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </TabsContent>
            <TabsContent value="advanced" className="space-y-4 overflow-y-auto max-h-[400px] p-4">
              <div>
                <Label>Pricing Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select pricing type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="open">Open Value</SelectItem>
                    <SelectItem value="range">Range</SelectItem>
                    <SelectItem value="fixed">Fixed Value</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Minimum Value</Label>
                  <Input type="number" placeholder="0.00" />
                </div>
                <div>
                  <Label>Maximum Value</Label>
                  <Input type="number" placeholder="1000.00" />
                </div>
              </div>
              <div>
                <Label>Relevance Score</Label>
                <Input type="number" placeholder="1-100" />
              </div>
              <div>
                <Label>Signature Text</Label>
                <Input placeholder="Optional signature text" />
              </div>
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
