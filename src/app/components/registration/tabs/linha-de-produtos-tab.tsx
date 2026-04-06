import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Upload, Image as ImageIcon, ArrowLeft, X } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Checkbox } from '@/app/components/ui/checkbox';
import { Textarea } from '@/app/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/app/components/ui/dialog';
import { RadioGroup, RadioGroupItem } from '@/app/components/ui/radio-group';

interface LinhaDeProdutosTabProps {
  data: any;
  onChange: (data: any) => void;
}

interface GiftcardImage {
  image: string;
  relevance: string;
  description: string;
  orientation: 'landscape' | 'portrait';
}

interface GiftcardConfiguration {
  id: string;
  cardType: string;
  pricingType: 'open-loop' | 'closed-loop' | 'closed-open-loop';
  minValue?: string;
  maxValue?: string;
  fixedValues?: string[];
  rescueFieldPrefix: string;
  relevance: string;
  upc: string;
}

interface ProductLine {
  id: string;
  // Product Line
  name: string;
  category: string;
  
  // Product Line Configurations
  isTestLine: boolean;
  primaryColor: string;
  secondaryColor: string;
  aboutProduct: string;
  faq: string;
  howToUse: string;
  termsAndConditions: string;
  favicon: File | string | null;
  logo: File | string | null;
  font: string;
  barcodeEncodingType: string;
  giftCardName: string;
  extendedBIN: string;
  bin: string;
  revalidationTime: string;
  expirationTime: string;
  subscriptionGiftCard: boolean;
  subscriptionText: string;
  rescueInStore: boolean;
  rescueOnline: boolean;
  timesOfRevalidation: string;
  
  // Product Line Visibility
  visibleB2BHome: boolean;
  visibleZiftConverterHome: boolean;
  
  // Giftcard Configurations (list)
  giftcardConfigurations: GiftcardConfiguration[];
  
  // Giftcard Images
  images: GiftcardImage[];
}

// Google Fonts list
const GOOGLE_FONTS = [
  'Roboto',
  'Open Sans',
  'Lato',
  'Montserrat',
  'Poppins',
  'Inter',
  'Raleway',
  'Nunito',
  'Ubuntu',
  'Playfair Display',
  'Merriweather',
  'PT Sans',
  'Oswald',
  'Source Sans Pro',
  'Noto Sans',
];

export function LinhaDeProdutosTab({ data, onChange }: LinhaDeProdutosTabProps) {
  const [productLines, setProductLines] = useState<ProductLine[]>(data.productLines || []);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [currentImage, setCurrentImage] = useState<GiftcardImage>({ 
    image: '', 
    relevance: '', 
    description: '', 
    orientation: 'landscape' 
  });

  // New giftcard configuration form
  const [newGiftcardConfig, setNewGiftcardConfig] = useState<Partial<GiftcardConfiguration>>({
    cardType: '',
    pricingType: 'open-loop',
    minValue: '',
    maxValue: '',
    fixedValues: [],
    rescueFieldPrefix: '',
    relevance: '',
    upc: '',
  });

  const [currentFixedValue, setCurrentFixedValue] = useState('');
  
  const [formData, setFormData] = useState<Partial<ProductLine>>({
    // Product Line
    name: '',
    category: '',
    
    // Product Line Configurations
    isTestLine: false,
    primaryColor: '#000000',
    secondaryColor: '#ffffff',
    aboutProduct: '',
    faq: '',
    howToUse: '',
    termsAndConditions: '',
    favicon: null,
    logo: null,
    font: '',
    barcodeEncodingType: '',
    giftCardName: '',
    extendedBIN: '',
    bin: '',
    revalidationTime: '',
    expirationTime: '',
    subscriptionGiftCard: false,
    subscriptionText: '',
    rescueInStore: false,
    rescueOnline: false,
    timesOfRevalidation: '',
    
    // Product Line Visibility
    visibleB2BHome: false,
    visibleZiftConverterHome: false,
    
    // Giftcard Configurations
    giftcardConfigurations: [],
    
    // Giftcard Images
    images: [],
  });

  useEffect(() => {
    onChange({ productLines });
  }, [productLines]);

  const handleEdit = (index: number) => {
    setFormData(productLines[index]);
    setEditingIndex(index);
    setIsFormOpen(true);
  };

  const handleDelete = (index: number) => {
    if (confirm('Are you sure you want to delete this product line?')) {
      setProductLines(productLines.filter((_, i) => i !== index));
    }
  };

  const handleSaveProductLine = () => {
    if (editingIndex !== null) {
      const updated = [...productLines];
      updated[editingIndex] = formData as ProductLine;
      setProductLines(updated);
    } else {
      setProductLines([...productLines, { ...formData, id: Date.now().toString() } as ProductLine]);
    }
    
    setIsFormOpen(false);
    setEditingIndex(null);
    resetForm();
  };

  const handleCancel = () => {
    setIsFormOpen(false);
    setEditingIndex(null);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      category: '',
      isTestLine: false,
      primaryColor: '#000000',
      secondaryColor: '#ffffff',
      aboutProduct: '',
      faq: '',
      howToUse: '',
      termsAndConditions: '',
      favicon: null,
      logo: null,
      font: '',
      barcodeEncodingType: '',
      giftCardName: '',
      extendedBIN: '',
      bin: '',
      revalidationTime: '',
      expirationTime: '',
      subscriptionGiftCard: false,
      subscriptionText: '',
      rescueInStore: false,
      rescueOnline: false,
      timesOfRevalidation: '',
      visibleB2BHome: false,
      visibleZiftConverterHome: false,
      giftcardConfigurations: [],
      images: [],
    });
    setNewGiftcardConfig({
      cardType: '',
      pricingType: 'open-loop',
      minValue: '',
      maxValue: '',
      fixedValues: [],
      rescueFieldPrefix: '',
      relevance: '',
      upc: '',
    });
    setCurrentFixedValue('');
  };

  const handleAddImage = () => {
    setFormData({
      ...formData,
      images: [...(formData.images || []), currentImage],
    });
    setCurrentImage({ image: '', relevance: '', description: '', orientation: 'landscape' });
    setIsImageModalOpen(false);
  };

  const handleRemoveImage = (index: number) => {
    setFormData({
      ...formData,
      images: formData.images?.filter((_, i) => i !== index) || [],
    });
  };

  const handleFaviconUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, favicon: file });
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, logo: file });
    }
  };

  const handleRemoveFavicon = () => {
    setFormData({ ...formData, favicon: null });
  };

  const handleRemoveLogo = () => {
    setFormData({ ...formData, logo: null });
  };

  const handleAddFixedValue = () => {
    if (!currentFixedValue) {
      alert('Please enter a fixed value');
      return;
    }
    setNewGiftcardConfig({
      ...newGiftcardConfig,
      fixedValues: [...(newGiftcardConfig.fixedValues || []), currentFixedValue],
    });
    setCurrentFixedValue('');
  };

  const handleRemoveFixedValue = (index: number) => {
    setNewGiftcardConfig({
      ...newGiftcardConfig,
      fixedValues: newGiftcardConfig.fixedValues?.filter((_, i) => i !== index) || [],
    });
  };

  const handleAddGiftcardConfig = () => {
    const { cardType, pricingType, rescueFieldPrefix, relevance, upc } = newGiftcardConfig;
    
    if (!cardType || !pricingType || !rescueFieldPrefix || !relevance || !upc) {
      alert('Please fill in all required fields');
      return;
    }

    if (pricingType === 'open-loop' || pricingType === 'closed-open-loop') {
      if (!newGiftcardConfig.minValue || !newGiftcardConfig.maxValue) {
        alert('Please fill in Minimum and Maximum Value');
        return;
      }
    }

    if (pricingType === 'closed-loop' || pricingType === 'closed-open-loop') {
      if (!newGiftcardConfig.fixedValues || newGiftcardConfig.fixedValues.length === 0) {
        alert('Please add at least one fixed value');
        return;
      }
    }

    setFormData({
      ...formData,
      giftcardConfigurations: [
        ...(formData.giftcardConfigurations || []),
        { ...newGiftcardConfig, id: Date.now().toString() } as GiftcardConfiguration,
      ],
    });

    setNewGiftcardConfig({
      cardType: '',
      pricingType: 'open-loop',
      minValue: '',
      maxValue: '',
      fixedValues: [],
      rescueFieldPrefix: '',
      relevance: '',
      upc: '',
    });
    setCurrentFixedValue('');
  };

  const handleRemoveGiftcardConfig = (index: number) => {
    setFormData({
      ...formData,
      giftcardConfigurations: formData.giftcardConfigurations?.filter((_, i) => i !== index) || [],
    });
  };

  // If form is open, show the form view
  if (isFormOpen) {
    return (
      <div className="p-8 max-w-5xl">
        <button
          onClick={handleCancel}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="h-5 w-5" />
          back to list
        </button>

        <h2 className="text-2xl font-semibold mb-6">
          {editingIndex !== null ? 'Edit' : 'Add'} Product Line
        </h2>

        <div className="space-y-8">
          {/* PRODUCT LINE */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Product Line</h3>
            
            <div>
              <Label>Name</Label>
              <Input
                placeholder="Product line name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="mt-1.5"
              />
            </div>

            <div>
              <Label>Category</Label>
              <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                <SelectTrigger className="mt-1.5">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beauty">Beauty</SelectItem>
                  <SelectItem value="gastronomy">Gastronomy</SelectItem>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="payments">Payments</SelectItem>
                  <SelectItem value="retail">Retail</SelectItem>
                  <SelectItem value="miscellaneous">Miscellaneous</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* PRODUCT LINE CONFIGURATIONS */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Product Line Configurations</h3>
            
            <div className="flex items-center space-x-2">
              <Checkbox
                id="isTestLine"
                checked={formData.isTestLine}
                onCheckedChange={(checked) => setFormData({ ...formData, isTestLine: checked as boolean })}
              />
              <Label htmlFor="isTestLine" className="cursor-pointer">
                Test product line
              </Label>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Primary Color</Label>
                <div className="flex gap-2 mt-1.5">
                  <Input
                    type="color"
                    value={formData.primaryColor}
                    onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                    className="w-16 h-10"
                  />
                  <Input
                    type="text"
                    value={formData.primaryColor}
                    onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                    placeholder="#000000"
                  />
                </div>
              </div>

              <div>
                <Label>Secondary Color</Label>
                <div className="flex gap-2 mt-1.5">
                  <Input
                    type="color"
                    value={formData.secondaryColor}
                    onChange={(e) => setFormData({ ...formData, secondaryColor: e.target.value })}
                    className="w-16 h-10"
                  />
                  <Input
                    type="text"
                    value={formData.secondaryColor}
                    onChange={(e) => setFormData({ ...formData, secondaryColor: e.target.value })}
                    placeholder="#ffffff"
                  />
                </div>
              </div>
            </div>

            <div>
              <Label>About the Product</Label>
              <Textarea
                placeholder="Product description"
                value={formData.aboutProduct}
                onChange={(e) => setFormData({ ...formData, aboutProduct: e.target.value })}
                rows={3}
                className="mt-1.5"
              />
            </div>

            <div>
              <Label>FAQ</Label>
              <Textarea
                placeholder="Frequently asked questions"
                value={formData.faq}
                onChange={(e) => setFormData({ ...formData, faq: e.target.value })}
                rows={3}
                className="mt-1.5"
              />
            </div>

            <div>
              <Label>How to Use</Label>
              <Textarea
                placeholder="Usage instructions"
                value={formData.howToUse}
                onChange={(e) => setFormData({ ...formData, howToUse: e.target.value })}
                rows={3}
                className="mt-1.5"
              />
            </div>

            <div>
              <Label>Terms and Conditions</Label>
              <Textarea
                placeholder="Terms and conditions"
                value={formData.termsAndConditions}
                onChange={(e) => setFormData({ ...formData, termsAndConditions: e.target.value })}
                rows={3}
                className="mt-1.5"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Favicon</Label>
                <div className="mt-1.5">
                  {formData.favicon ? (
                    <div className="flex items-center gap-2 p-3 border border-gray-300 rounded-lg bg-gray-50">
                      <ImageIcon className="h-5 w-5 text-gray-400" />
                      <span className="text-sm flex-1">
                        {formData.favicon instanceof File ? formData.favicon.name : 'favicon.png'}
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={handleRemoveFavicon}
                        className="text-red-600 hover:text-red-700"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFaviconUpload}
                        className="hidden"
                        id="favicon-upload"
                      />
                      <label htmlFor="favicon-upload" className="cursor-pointer">
                        <Upload className="h-6 w-6 mx-auto text-gray-400 mb-1" />
                        <p className="text-sm text-gray-600">Upload favicon</p>
                      </label>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <Label>Logo</Label>
                <div className="mt-1.5">
                  {formData.logo ? (
                    <div className="flex items-center gap-2 p-3 border border-gray-300 rounded-lg bg-gray-50">
                      <ImageIcon className="h-5 w-5 text-gray-400" />
                      <span className="text-sm flex-1">
                        {formData.logo instanceof File ? formData.logo.name : 'logo.png'}
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={handleRemoveLogo}
                        className="text-red-600 hover:text-red-700"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="hidden"
                        id="logo-upload"
                      />
                      <label htmlFor="logo-upload" className="cursor-pointer">
                        <Upload className="h-6 w-6 mx-auto text-gray-400 mb-1" />
                        <p className="text-sm text-gray-600">Upload logo</p>
                      </label>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div>
              <Label>Font</Label>
              <Select value={formData.font} onValueChange={(value) => setFormData({ ...formData, font: value })}>
                <SelectTrigger className="mt-1.5">
                  <SelectValue placeholder="Select a Google Font" />
                </SelectTrigger>
                <SelectContent>
                  {GOOGLE_FONTS.map((font) => (
                    <SelectItem key={font} value={font}>
                      {font}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Bar code encoding type</Label>
              <Select value={formData.barcodeEncodingType} onValueChange={(value) => setFormData({ ...formData, barcodeEncodingType: value })}>
                <SelectTrigger className="mt-1.5">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="uab">UAB</SelectItem>
                  <SelectItem value="iab">IAB</SelectItem>
                  <SelectItem value="todo">Todo</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Gift Card Name</Label>
              <Input
                placeholder="Gift card name"
                value={formData.giftCardName}
                onChange={(e) => setFormData({ ...formData, giftCardName: e.target.value })}
                className="mt-1.5"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Extended BIN</Label>
                <Input
                  placeholder="Extended BIN"
                  value={formData.extendedBIN}
                  onChange={(e) => setFormData({ ...formData, extendedBIN: e.target.value })}
                  className="mt-1.5"
                />
              </div>

              <div>
                <Label>BIN</Label>
                <Input
                  placeholder="BIN"
                  value={formData.bin}
                  onChange={(e) => setFormData({ ...formData, bin: e.target.value })}
                  className="mt-1.5"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Card Revalidation Time</Label>
                <Input
                  placeholder="In days"
                  value={formData.revalidationTime}
                  onChange={(e) => setFormData({ ...formData, revalidationTime: e.target.value })}
                  className="mt-1.5"
                />
              </div>

              <div>
                <Label>Card Expiration Time</Label>
                <Input
                  placeholder="In days"
                  value={formData.expirationTime}
                  onChange={(e) => setFormData({ ...formData, expirationTime: e.target.value })}
                  className="mt-1.5"
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="subscriptionGiftCard"
                  checked={formData.subscriptionGiftCard}
                  onCheckedChange={(checked) => setFormData({ ...formData, subscriptionGiftCard: checked as boolean })}
                />
                <Label htmlFor="subscriptionGiftCard" className="cursor-pointer">
                  Subscription Gift Card
                </Label>
              </div>

              {formData.subscriptionGiftCard && (
                <div>
                  <Label>Subscription Text</Label>
                  <Textarea
                    placeholder="Subscription text"
                    value={formData.subscriptionText}
                    onChange={(e) => setFormData({ ...formData, subscriptionText: e.target.value })}
                    rows={2}
                    className="mt-1.5"
                  />
                </div>
              )}
            </div>

            <div className="flex gap-6">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="rescueInStore"
                  checked={formData.rescueInStore}
                  onCheckedChange={(checked) => setFormData({ ...formData, rescueInStore: checked as boolean })}
                />
                <Label htmlFor="rescueInStore" className="cursor-pointer">
                  In-Store Redemption?
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="rescueOnline"
                  checked={formData.rescueOnline}
                  onCheckedChange={(checked) => setFormData({ ...formData, rescueOnline: checked as boolean })}
                />
                <Label htmlFor="rescueOnline" className="cursor-pointer">
                  Online Redemption?
                </Label>
              </div>
            </div>

            <div>
              <Label>Times of revalidation</Label>
              <Input
                placeholder="Number of revalidations"
                value={formData.timesOfRevalidation}
                onChange={(e) => setFormData({ ...formData, timesOfRevalidation: e.target.value })}
                className="mt-1.5"
              />
            </div>
          </div>

          {/* PRODUCT LINE VISIBILITY */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Product Line Visibility</h3>
            
            <div className="flex items-center space-x-2">
              <Checkbox
                id="visibleB2BHome"
                checked={formData.visibleB2BHome}
                onCheckedChange={(checked) => setFormData({ ...formData, visibleB2BHome: checked as boolean })}
              />
              <Label htmlFor="visibleB2BHome" className="cursor-pointer">
                Visible on B2B (home)
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="visibleZiftConverterHome"
                checked={formData.visibleZiftConverterHome}
                onCheckedChange={(checked) => setFormData({ ...formData, visibleZiftConverterHome: checked as boolean })}
              />
              <Label htmlFor="visibleZiftConverterHome" className="cursor-pointer">
                Visible on Zift Converter (home)
              </Label>
            </div>
          </div>

          {/* GIFTCARD CONFIGURATIONS */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Giftcard Configurations</h3>
            
            <div className="bg-gray-50 p-4 rounded-lg space-y-4 border border-gray-200">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Card Type</Label>
                  <Select 
                    value={newGiftcardConfig.cardType} 
                    onValueChange={(value) => setNewGiftcardConfig({ ...newGiftcardConfig, cardType: value })}
                  >
                    <SelectTrigger className="mt-1.5">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="physical">Physical</SelectItem>
                      <SelectItem value="digital">Digital</SelectItem>
                      <SelectItem value="both">Physical and Digital</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Pricing Type</Label>
                  <Select 
                    value={newGiftcardConfig.pricingType} 
                    onValueChange={(value: 'open-loop' | 'closed-loop' | 'closed-open-loop') => 
                      setNewGiftcardConfig({ ...newGiftcardConfig, pricingType: value, fixedValues: [] })
                    }
                  >
                    <SelectTrigger className="mt-1.5">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="open-loop">Open Loop</SelectItem>
                      <SelectItem value="closed-loop">Closed Loop</SelectItem>
                      <SelectItem value="closed-open-loop">Closed & Open Loop</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Open Loop or Closed & Open Loop - Min/Max Values */}
              {(newGiftcardConfig.pricingType === 'open-loop' || newGiftcardConfig.pricingType === 'closed-open-loop') && (
                <div className="space-y-3">
                  {newGiftcardConfig.pricingType === 'closed-open-loop' && (
                    <div className="bg-blue-50 border border-blue-200 rounded p-3 text-sm text-blue-800">
                      <strong>Note:</strong> Minimum and Maximum values will be used to compose the "Other Value" field.
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Minimum Value</Label>
                      <Input
                        placeholder="$ 0.00"
                        value={newGiftcardConfig.minValue}
                        onChange={(e) => setNewGiftcardConfig({ ...newGiftcardConfig, minValue: e.target.value })}
                        className="mt-1.5"
                      />
                    </div>

                    <div>
                      <Label>Maximum Value</Label>
                      <Input
                        placeholder="$ 0.00"
                        value={newGiftcardConfig.maxValue}
                        onChange={(e) => setNewGiftcardConfig({ ...newGiftcardConfig, maxValue: e.target.value })}
                        className="mt-1.5"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Closed Loop or Closed & Open Loop - Fixed Values */}
              {(newGiftcardConfig.pricingType === 'closed-loop' || newGiftcardConfig.pricingType === 'closed-open-loop') && (
                <div className="space-y-3">
                  <Label>Fixed Values</Label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter fixed value (e.g., 50.00)"
                      value={currentFixedValue}
                      onChange={(e) => setCurrentFixedValue(e.target.value)}
                    />
                    <Button
                      type="button"
                      onClick={handleAddFixedValue}
                      variant="outline"
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Add
                    </Button>
                  </div>

                  {newGiftcardConfig.fixedValues && newGiftcardConfig.fixedValues.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {newGiftcardConfig.fixedValues.map((value, idx) => (
                        <div key={idx} className="bg-white border border-gray-300 rounded px-3 py-1 flex items-center gap-2">
                          <span className="text-sm font-medium">$ {value}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveFixedValue(idx)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div>
                <Label>Redemption Field Prefix</Label>
                <Input
                  placeholder="Prefix"
                  value={newGiftcardConfig.rescueFieldPrefix}
                  onChange={(e) => setNewGiftcardConfig({ ...newGiftcardConfig, rescueFieldPrefix: e.target.value })}
                  className="mt-1.5"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Relevance</Label>
                  <Input
                    placeholder="Relevance number"
                    value={newGiftcardConfig.relevance}
                    onChange={(e) => setNewGiftcardConfig({ ...newGiftcardConfig, relevance: e.target.value })}
                    className="mt-1.5"
                  />
                </div>

                <div>
                  <Label>UPC</Label>
                  <Input
                    placeholder="UPC code"
                    value={newGiftcardConfig.upc}
                    onChange={(e) => setNewGiftcardConfig({ ...newGiftcardConfig, upc: e.target.value })}
                    className="mt-1.5"
                  />
                </div>
              </div>

              <Button
                type="button"
                onClick={handleAddGiftcardConfig}
                className="w-full bg-black text-white hover:bg-gray-800"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Configuration to List
              </Button>
            </div>

            {/* Configurations Added */}
            {formData.giftcardConfigurations && formData.giftcardConfigurations.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-semibold text-sm">Configurations Added</h4>
                {formData.giftcardConfigurations.map((config, index) => (
                  <div key={config.id} className="bg-white border border-gray-200 p-4 rounded-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <span className="font-semibold">Configuration #{index + 1}</span>
                        <p className="text-sm text-gray-600">
                          {config.cardType} • {config.pricingType.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveGiftcardConfig(index)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      {(config.pricingType === 'open-loop' || config.pricingType === 'closed-open-loop') && (
                        <>
                          <div>
                            <span className="font-medium">Min Value:</span> $ {config.minValue}
                          </div>
                          <div>
                            <span className="font-medium">Max Value:</span> $ {config.maxValue}
                          </div>
                        </>
                      )}
                      {(config.pricingType === 'closed-loop' || config.pricingType === 'closed-open-loop') && config.fixedValues && (
                        <div className="col-span-2">
                          <span className="font-medium">Fixed Values:</span> {config.fixedValues.map(v => `$ ${v}`).join(', ')}
                        </div>
                      )}
                      <div>
                        <span className="font-medium">Prefix:</span> {config.rescueFieldPrefix}
                      </div>
                      <div>
                        <span className="font-medium">Relevance:</span> {config.relevance}
                      </div>
                      <div>
                        <span className="font-medium">UPC:</span> {config.upc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* GIFTCARD IMAGES */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Giftcard Images</h3>
            
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsImageModalOpen(true)}
              className="gap-2"
            >
              <ImageIcon className="h-4 w-4" />
              Add Image
            </Button>
            
            {formData.images && formData.images.length > 0 && (
              <div className="space-y-2">
                {formData.images.map((img: GiftcardImage, idx: number) => (
                  <div key={idx} className="p-3 bg-gray-50 rounded flex items-center justify-between">
                    <div className="text-sm">
                      <p className="font-medium">{img.description || 'Image without description'}</p>
                      <p className="text-gray-500">
                        Relevance: {img.relevance} | Orientation: {img.orientation === 'landscape' ? 'Landscape' : 'Portrait'}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveImage(idx)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button onClick={handleSaveProductLine} className="bg-black text-white hover:bg-gray-800">
            {editingIndex !== null ? 'Save' : 'Add'}
          </Button>
        </div>

        {/* Image Upload Modal */}
        <Dialog open={isImageModalOpen} onOpenChange={setIsImageModalOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add Gift Card Image</DialogTitle>
            </DialogHeader>

            <div className="space-y-4 py-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                <p className="text-sm text-gray-600">Upload image</p>
                <p className="text-xs text-gray-400 mt-1">drag and drop or click to select</p>
              </div>

              <div>
                <Label>Relevance</Label>
                <Input
                  placeholder="Relevance number"
                  value={currentImage.relevance}
                  onChange={(e) => setCurrentImage({ ...currentImage, relevance: e.target.value })}
                  className="mt-1.5"
                />
              </div>

              <div>
                <Label>Description</Label>
                <Input
                  placeholder="Image description"
                  value={currentImage.description}
                  onChange={(e) => setCurrentImage({ ...currentImage, description: e.target.value })}
                  className="mt-1.5"
                />
              </div>

              <div>
                <Label>Orientation</Label>
                <RadioGroup
                  value={currentImage.orientation}
                  onValueChange={(value: 'landscape' | 'portrait') => setCurrentImage({ ...currentImage, orientation: value })}
                  className="flex gap-4 mt-1.5"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="landscape" id="landscape" />
                    <Label htmlFor="landscape">Landscape</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="portrait" id="portrait" />
                    <Label htmlFor="portrait">Portrait</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setIsImageModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddImage} className="bg-black text-white hover:bg-gray-800">
                Add
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  // Default view: List of product lines
  return (
    <div className="p-8">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Product Lines</h2>
        <Button onClick={() => setIsFormOpen(true)} className="bg-black text-white hover:bg-gray-800">
          register new product line
        </Button>
      </div>

      {productLines.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No product lines registered yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {productLines.map((line, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 p-6 rounded-lg flex items-center justify-between"
            >
              <div>
                <p className="font-medium text-lg">{line.name}</p>
                <p className="text-sm text-gray-600">{line.category}</p>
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
