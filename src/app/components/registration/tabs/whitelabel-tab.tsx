import { useState, useEffect } from 'react';
import { Edit, Trash2, Upload, Plus, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Checkbox } from '@/app/components/ui/checkbox';
import { Badge } from '@/app/components/ui/badge';
import { Switch } from '@/app/components/ui/switch';

interface WhitelabelTabProps {
  data: any;
  onChange: (data: any) => void;
}

interface InstanceLink {
  description: string;
  text: string;
  link: string;
  visibility: boolean;
}

interface EmailBanner {
  image: File | string | null;
  validity: string;
  visibility: boolean;
  type: 'common' | 'promotional';
}

interface Whitelabel {
  id: string;
  productLineId: string;
  productLineName: string;
  name: string;
  visible: boolean;
  instanceLinks: InstanceLink[];
  emailBanners: EmailBanner[];
  // Product Line Configurations (loaded from selected product line)
  primaryColor?: string;
  secondaryColor?: string;
  font?: string;
  faq?: string;
  // Feature Flags
  featureFlags: {
    logo: boolean;
    modal: boolean;
    todoLgpd: boolean;
    customPrice: boolean;
    redemption: boolean;
  };
  // Custom configurations (metadata from product line)
  customConfigurations: Record<string, any>;
}

// Mock product lines for dropdown (should come from the Product Lines tab data)
const mockProductLines = [
  { id: '1', name: 'Gift Card Beleza', category: 'Beleza', primaryColor: '#FF69B4', secondaryColor: '#FFB6C1', font: 'Roboto', faq: 'FAQ sobre gift cards de beleza...' },
  { id: '2', name: 'Gift Card Gastronomia', category: 'Gastronomia', primaryColor: '#FF6347', secondaryColor: '#FFA07A', font: 'Open Sans', faq: 'FAQ sobre gift cards de gastronomia...' },
  { id: '3', name: 'Gift Card Tecnologia', category: 'Tecnologia', primaryColor: '#4169E1', secondaryColor: '#87CEEB', font: 'Inter', faq: 'FAQ sobre gift cards de tecnologia...' },
];

export function WhitelabelTab({ data, onChange }: WhitelabelTabProps) {
  const [whitelabels, setWhitelabels] = useState<Whitelabel[]>(data.whitelabels || []);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [selectedProductLine, setSelectedProductLine] = useState<any>(null);
  
  const [formData, setFormData] = useState<Partial<Whitelabel>>({
    productLineId: '',
    productLineName: '',
    name: '',
    visible: true,
    instanceLinks: [],
    emailBanners: [],
    featureFlags: {
      logo: false,
      modal: false,
      todoLgpd: false,
      customPrice: false,
      redemption: false,
    },
    customConfigurations: {},
  });

  // New instance link form
  const [newLink, setNewLink] = useState<InstanceLink>({
    description: '',
    text: '',
    link: '',
    visibility: true,
  });

  // New email banner form
  const [newBanner, setNewBanner] = useState<Partial<EmailBanner>>({
    image: null,
    validity: '',
    visibility: true,
    type: 'common',
  });

  useEffect(() => {
    onChange({ whitelabels });
  }, [whitelabels]);

  const handleEdit = (index: number) => {
    const whitelabel = whitelabels[index];
    setFormData(whitelabel);
    setEditingIndex(index);
    
    // Load product line configuration
    const productLine = mockProductLines.find(pl => pl.id === whitelabel.productLineId);
    if (productLine) {
      setSelectedProductLine(productLine);
    }
    
    setIsFormOpen(true);
  };

  const handleDelete = (index: number) => {
    if (confirm('Are you sure you want to delete this whitelabel?')) {
      setWhitelabels(whitelabels.filter((_, i) => i !== index));
    }
  };

  const handleSaveWhitelabel = () => {
    if (!formData.productLineId || !formData.name) {
      alert('Please fill in the required fields: Product Line and Whitelabel Name');
      return;
    }

    if (editingIndex !== null) {
      const updated = [...whitelabels];
      updated[editingIndex] = formData as Whitelabel;
      setWhitelabels(updated);
    } else {
      setWhitelabels([...whitelabels, { 
        ...formData, 
        id: Date.now().toString(),
        primaryColor: selectedProductLine?.primaryColor,
        secondaryColor: selectedProductLine?.secondaryColor,
        font: selectedProductLine?.font,
        faq: selectedProductLine?.faq,
      } as Whitelabel]);
    }
    
    setIsFormOpen(false);
    setEditingIndex(null);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      productLineId: '',
      productLineName: '',
      name: '',
      visible: true,
      instanceLinks: [],
      emailBanners: [],
      featureFlags: {
        logo: false,
        modal: false,
        todoLgpd: false,
        customPrice: false,
        redemption: false,
      },
      customConfigurations: {},
    });
    setSelectedProductLine(null);
    setNewLink({ description: '', text: '', link: '', visibility: true });
    setNewBanner({ image: null, validity: '', visibility: true, type: 'common' });
  };

  const handleProductLineChange = (productLineId: string) => {
    const productLine = mockProductLines.find(pl => pl.id === productLineId);
    setSelectedProductLine(productLine);
    setFormData({
      ...formData,
      productLineId,
      productLineName: productLine?.name || '',
    });
  };

  const handleAddInstanceLink = () => {
    if (!newLink.description || !newLink.text || !newLink.link) {
      alert('Please fill in all link fields');
      return;
    }

    setFormData({
      ...formData,
      instanceLinks: [...(formData.instanceLinks || []), newLink],
    });

    setNewLink({ description: '', text: '', link: '', visibility: true });
  };

  const handleRemoveInstanceLink = (index: number) => {
    setFormData({
      ...formData,
      instanceLinks: formData.instanceLinks?.filter((_, i) => i !== index) || [],
    });
  };

  const handleEditInstanceLink = (index: number) => {
    const link = formData.instanceLinks?.[index];
    if (link) {
      setNewLink(link);
      handleRemoveInstanceLink(index);
    }
  };

  const handleAddEmailBanner = () => {
    if (!newBanner.image || !newBanner.validity) {
      alert('Please upload an image and set validity');
      return;
    }

    setFormData({
      ...formData,
      emailBanners: [...(formData.emailBanners || []), newBanner as EmailBanner],
    });

    setNewBanner({ image: null, validity: '', visibility: true, type: 'common' });
  };

  const handleRemoveEmailBanner = (index: number) => {
    setFormData({
      ...formData,
      emailBanners: formData.emailBanners?.filter((_, i) => i !== index) || [],
    });
  };

  const handleBannerImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setNewBanner({ ...newBanner, image: file });
    }
  };

  // Main list view
  if (!isFormOpen) {
    return (
      <div className="p-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Whitelabel</h2>
          <Button 
            onClick={() => setIsFormOpen(true)} 
            className="bg-black text-white hover:bg-gray-800"
          >
            Configure New Whitelabel
          </Button>
        </div>

        {whitelabels.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-gray-500">No whitelabels configured yet</p>
            <p className="text-sm text-gray-400 mt-2">Click the button above to create your first whitelabel</p>
          </div>
        ) : (
          <div className="space-y-3">
            {whitelabels.map((whitelabel, index) => (
              <div
                key={whitelabel.id}
                className="bg-white border border-gray-200 p-6 rounded-lg flex items-center justify-between hover:border-gray-300 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <p className="font-medium text-lg">{whitelabel.name}</p>
                    <Badge 
                      variant={whitelabel.visible ? 'default' : 'secondary'}
                      className={whitelabel.visible ? 'bg-green-100 text-green-800 hover:bg-green-100' : 'bg-gray-100 text-gray-600'}
                    >
                      {whitelabel.visible ? (
                        <>
                          <Eye className="h-3 w-3 mr-1" />
                          Visible
                        </>
                      ) : (
                        <>
                          <EyeOff className="h-3 w-3 mr-1" />
                          Not Visible
                        </>
                      )}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600">Product Line: {whitelabel.productLineName}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {whitelabel.instanceLinks?.length || 0} instance links · {whitelabel.emailBanners?.length || 0} email banners
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleEdit(index)}
                    variant="outline"
                    size="sm"
                    className="gap-2"
                  >
                    <Edit className="h-4 w-4" />
                    Edit
                  </Button>
                  <Button
                    onClick={() => handleDelete(index)}
                    variant="outline"
                    size="sm"
                    className="gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Form view
  return (
    <div className="p-8">
      <div className="mb-6">
        <Button 
          onClick={() => {
            setIsFormOpen(false);
            setEditingIndex(null);
            resetForm();
          }} 
          variant="ghost"
          className="gap-2 mb-4"
        >
          ← Back to List
        </Button>
        <h2 className="text-2xl font-semibold">
          {editingIndex !== null ? 'Edit Whitelabel' : 'New Whitelabel'}
        </h2>
      </div>

      <div className="space-y-6 max-w-4xl">
        {/* Basic Information */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Basic Information</h3>
            <div className="flex items-center gap-2">
              <Label htmlFor="visibility-toggle" className="text-sm">Visible</Label>
              <Switch
                id="visibility-toggle"
                checked={formData.visible}
                onCheckedChange={(checked) => setFormData({ ...formData, visible: checked })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm text-gray-600">Product Line</Label>
              <p className="text-xs text-gray-500 mb-2">Select a product line</p>
              <Select 
                value={formData.productLineId} 
                onValueChange={handleProductLineChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select option" />
                </SelectTrigger>
                <SelectContent>
                  {mockProductLines.map((pl) => (
                    <SelectItem key={pl.id} value={pl.id}>
                      {pl.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-sm text-gray-600">Whitelabel Name</Label>
              <p className="text-xs text-gray-500 mb-2">Enter some useful description text</p>
              <Input
                placeholder="Type here..."
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* Instance Links */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 space-y-4">
          <h3 className="text-lg font-semibold">Instance Links</h3>

          <div className="space-y-3">
            <div className="grid grid-cols-12 gap-3 items-end">
              <div className="col-span-3">
                <Label className="text-sm text-gray-600">Description</Label>
                <p className="text-xs text-gray-500 mb-2">Enter some useful description text</p>
                <Input
                  placeholder="Type here..."
                  value={newLink.description}
                  onChange={(e) => setNewLink({ ...newLink, description: e.target.value })}
                />
              </div>
              <div className="col-span-3">
                <Label className="text-sm text-gray-600">Text</Label>
                <p className="text-xs text-gray-500 mb-2">Enter some useful description text</p>
                <Input
                  placeholder="Type here..."
                  value={newLink.text}
                  onChange={(e) => setNewLink({ ...newLink, text: e.target.value })}
                />
              </div>
              <div className="col-span-2">
                <Label className="text-sm text-gray-600">Link</Label>
                <p className="text-xs text-gray-500 mb-2">Enter some useful description text</p>
                <Input
                  placeholder="Type here..."
                  value={newLink.link}
                  onChange={(e) => setNewLink({ ...newLink, link: e.target.value })}
                />
              </div>
              <div className="col-span-2">
                <Label className="text-sm text-gray-600">Visibility</Label>
                <div className="flex items-center gap-2 mt-2">
                  <Switch
                    checked={newLink.visibility}
                    onCheckedChange={(checked) => setNewLink({ ...newLink, visibility: checked })}
                  />
                  <span className="text-sm text-gray-600">
                    {newLink.visibility ? 'Visible' : 'Invisible'}
                  </span>
                </div>
              </div>
              <div className="col-span-2">
                <Button
                  type="button"
                  onClick={handleAddInstanceLink}
                  className="bg-black text-white hover:bg-gray-800 w-full"
                >
                  Add to List
                </Button>
              </div>
            </div>
          </div>

          {/* Instance Links Added */}
          {formData.instanceLinks && formData.instanceLinks.length > 0 && (
            <div className="mt-4">
              <h4 className="text-sm font-semibold mb-2">Instance Links Added</h4>
              <div className="space-y-2">
                {formData.instanceLinks.map((link, index) => (
                  <div key={index} className="bg-gray-50 p-3 rounded flex items-center justify-between">
                    <div className="flex-1 grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Description:</span> {link.description}
                      </div>
                      <div>
                        <span className="font-medium">Text:</span> {link.text}
                      </div>
                      <div>
                        <span className="font-medium">Link:</span>{' '}
                        <a href={link.link} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                          {link.link}
                        </a>
                      </div>
                      <div>
                        <span className="font-medium">Visibility:</span> {link.visibility ? 'Visible' : 'Hidden'}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditInstanceLink(index)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveInstanceLink(index)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Email Banners */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 space-y-4">
          <h3 className="text-lg font-semibold">Email Banners</h3>

          <div className="space-y-4">
            <div className="flex gap-4 items-end">
              <div className="flex-1">
                <Label className="text-sm text-gray-600">Upload Banner Image</Label>
                <div className="mt-2 p-8 border-2 border-dashed border-gray-300 rounded-lg text-center">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleBannerImageUpload}
                    className="hidden"
                    id="banner-upload"
                  />
                  <label htmlFor="banner-upload" className="cursor-pointer">
                    <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-gray-600">Click to upload banner image</p>
                    {newBanner.image && (
                      <p className="text-xs text-green-600 mt-2">
                        File selected: {newBanner.image instanceof File ? newBanner.image.name : 'Image uploaded'}
                      </p>
                    )}
                  </label>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4">
              <div>
                <Label className="text-sm text-gray-600">Banner Type</Label>
                <Select 
                  value={newBanner.type} 
                  onValueChange={(value: 'common' | 'promotional') => setNewBanner({ ...newBanner, type: value })}
                >
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="common">Common Banner</SelectItem>
                    <SelectItem value="promotional">Promotional Banner</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-sm text-gray-600">Banner Validity</Label>
                <Input
                  type="date"
                  className="mt-2"
                  value={newBanner.validity}
                  onChange={(e) => setNewBanner({ ...newBanner, validity: e.target.value })}
                />
              </div>

              <div>
                <Label className="text-sm text-gray-600">Banner Visible</Label>
                <div className="flex items-center gap-2 mt-2">
                  <Switch
                    checked={newBanner.visibility}
                    onCheckedChange={(checked) => setNewBanner({ ...newBanner, visibility: checked })}
                  />
                  <span className="text-sm text-gray-600">
                    {newBanner.visibility ? 'Visible' : 'Invisible'}
                  </span>
                </div>
              </div>

              <div className="flex items-end">
                <Button
                  type="button"
                  onClick={handleAddEmailBanner}
                  className="bg-black text-white hover:bg-gray-800 w-full"
                >
                  Add Banner to List
                </Button>
              </div>
            </div>
          </div>

          {/* Email Banners Added */}
          {formData.emailBanners && formData.emailBanners.length > 0 && (
            <div className="mt-4">
              <h4 className="text-sm font-semibold mb-2">Email Banners Added</h4>
              <div className="space-y-2">
                {formData.emailBanners.map((banner, index) => (
                  <div key={index} className="bg-gray-50 p-3 rounded flex items-center justify-between">
                    <div className="flex-1 grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Image:</span>{' '}
                        {banner.image instanceof File ? banner.image.name : 'image.jpg'}
                      </div>
                      <div>
                        <span className="font-medium">Type:</span>{' '}
                        {banner.type === 'common' ? 'Common' : 'Promotional'}
                      </div>
                      <div>
                        <span className="font-medium">Validity:</span> {banner.validity || 'N/A'}
                      </div>
                      <div>
                        <span className="font-medium">Visibility:</span> {banner.visibility ? 'Visible' : 'Hidden'}
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveEmailBanner(index)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Product Line Email Configurations */}
        {selectedProductLine && (
          <div className="bg-white p-6 rounded-lg border border-gray-200 space-y-4">
            <h3 className="text-lg font-semibold">Product Line Email Configurations</h3>
            <p className="text-sm text-gray-600">
              These configurations are loaded from the selected product line: <strong>{selectedProductLine.name}</strong>
            </p>

            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <Label className="text-sm text-gray-600">Primary Color</Label>
                <div className="flex gap-2 mt-2">
                  <div 
                    className="w-10 h-10 rounded border border-gray-300"
                    style={{ backgroundColor: selectedProductLine.primaryColor }}
                  />
                  <Input
                    type="text"
                    value={selectedProductLine.primaryColor}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm text-gray-600">Secondary Color</Label>
                <div className="flex gap-2 mt-2">
                  <div 
                    className="w-10 h-10 rounded border border-gray-300"
                    style={{ backgroundColor: selectedProductLine.secondaryColor }}
                  />
                  <Input
                    type="text"
                    value={selectedProductLine.secondaryColor}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm text-gray-600">Font</Label>
                <Input
                  type="text"
                  value={selectedProductLine.font}
                  disabled
                  className="bg-gray-50 mt-2"
                />
              </div>

              <div>
                <Label className="text-sm text-gray-600">Category</Label>
                <Input
                  type="text"
                  value={selectedProductLine.category}
                  disabled
                  className="bg-gray-50 mt-2"
                />
              </div>

              <div className="col-span-2">
                <Label className="text-sm text-gray-600">FAQ</Label>
                <textarea
                  value={selectedProductLine.faq}
                  disabled
                  className="w-full mt-2 p-2 border border-gray-300 rounded bg-gray-50 text-sm"
                  rows={3}
                />
              </div>
            </div>
          </div>
        )}

        {/* Feature Flags */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 space-y-4">
          <h3 className="text-lg font-semibold">Feature Flags</h3>

          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="flag-logo"
                checked={formData.featureFlags?.logo}
                onCheckedChange={(checked) => 
                  setFormData({ 
                    ...formData, 
                    featureFlags: { ...formData.featureFlags!, logo: checked as boolean } 
                  })
                }
              />
              <Label htmlFor="flag-logo" className="cursor-pointer">logo</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="flag-modal"
                checked={formData.featureFlags?.modal}
                onCheckedChange={(checked) => 
                  setFormData({ 
                    ...formData, 
                    featureFlags: { ...formData.featureFlags!, modal: checked as boolean } 
                  })
                }
              />
              <Label htmlFor="flag-modal" className="cursor-pointer">modal</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="flag-todo-lgpd"
                checked={formData.featureFlags?.todoLgpd}
                onCheckedChange={(checked) => 
                  setFormData({ 
                    ...formData, 
                    featureFlags: { ...formData.featureFlags!, todoLgpd: checked as boolean } 
                  })
                }
              />
              <Label htmlFor="flag-todo-lgpd" className="cursor-pointer">todo-lgpd</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="flag-custom-price"
                checked={formData.featureFlags?.customPrice}
                onCheckedChange={(checked) => 
                  setFormData({ 
                    ...formData, 
                    featureFlags: { ...formData.featureFlags!, customPrice: checked as boolean } 
                  })
                }
              />
              <Label htmlFor="flag-custom-price" className="cursor-pointer">custom-price</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="flag-redemption"
                checked={formData.featureFlags?.redemption}
                onCheckedChange={(checked) => 
                  setFormData({ 
                    ...formData, 
                    featureFlags: { ...formData.featureFlags!, redemption: checked as boolean } 
                  })
                }
              />
              <Label htmlFor="flag-redemption" className="cursor-pointer">redemption</Label>
            </div>
          </div>
        </div>

        {/* Custom Configuration Fields */}
        {selectedProductLine && (
          <div className="bg-white p-6 rounded-lg border border-gray-200 space-y-4">
            <h3 className="text-lg font-semibold">Custom Configuration Fields</h3>
            <p className="text-sm text-gray-600">
              Metadata from the selected product line
            </p>

            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="font-medium">Product Line ID:</span>
                  <span className="text-gray-600">{selectedProductLine.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Category:</span>
                  <span className="text-gray-600">{selectedProductLine.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Configuration Type:</span>
                  <span className="text-gray-600">Standard Whitelabel</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Template Version:</span>
                  <span className="text-gray-600">v2.0</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 pt-4">
          <Button
            variant="outline"
            onClick={() => {
              setIsFormOpen(false);
              setEditingIndex(null);
              resetForm();
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSaveWhitelabel}
            className="bg-black text-white hover:bg-gray-800"
          >
            Save Configuration
          </Button>
        </div>
      </div>
    </div>
  );
}