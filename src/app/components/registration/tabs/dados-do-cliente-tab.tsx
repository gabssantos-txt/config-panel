import { useState, useEffect } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Button } from '@/app/components/ui/button';
import { Textarea } from '@/app/components/ui/textarea';

interface DadosDoClienteTabProps {
  data: any;
  onChange: (data: any) => void;
  hideBrands?: boolean;
}

export function DadosDoClienteTab({ data, onChange, hideBrands = false }: DadosDoClienteTabProps) {
  const [formData, setFormData] = useState({
    id: data.id || data.name || '',
    cnpjs: data.cnpjs || [{ cnpj: '', companyName: '', fantasyName: '' }],
    cardProcessor: data.cardProcessor || '',
    processorKey: data.processorKey || '',
    brands: data.brands || [],
    newBrand: { name: '', segment: '', description: '' },
  });

  useEffect(() => {
    onChange(formData);
  }, [formData]);

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const addCNPJ = () => {
    setFormData((prev) => ({
      ...prev,
      cnpjs: [...prev.cnpjs, { cnpj: '', companyName: '', fantasyName: '' }],
    }));
  };

  const updateCNPJ = (index: number, field: string, value: string) => {
    const newCnpjs = [...formData.cnpjs];
    newCnpjs[index] = { ...newCnpjs[index], [field]: value };
    setFormData((prev) => ({ ...prev, cnpjs: newCnpjs }));
  };

  const removeCNPJ = (index: number) => {
    if (formData.cnpjs.length === 1) return; // Keep at least one CNPJ
    setFormData((prev) => ({
      ...prev,
      cnpjs: prev.cnpjs.filter((_: any, i: number) => i !== index),
    }));
  };

  const addBrand = () => {
    if (!formData.newBrand.name) return; // Require at least a name
    setFormData((prev) => ({
      ...prev,
      brands: [...prev.brands, prev.newBrand],
      newBrand: { name: '', segment: '', description: '' },
    }));
  };

  const removeBrand = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      brands: prev.brands.filter((_: any, i: number) => i !== index),
    }));
  };

  return (
    <div className="p-8 max-w-5xl">
      {/* ID */}
      <div className="mb-6">
        <Label htmlFor="id" className="text-sm font-medium">
          ID
        </Label>
        <p className="text-xs text-gray-500 mb-2">Identifier generated in Qualitta</p>
        <Input
          id="id"
          placeholder="Type here..."
          value={formData.id}
          onChange={(e) => handleChange('id', e.target.value)}
          className="max-w-md"
        />
      </div>

      {/* CNPJ Section */}
      <div className="mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
          {formData.cnpjs.map((cnpj: any, index: number) => (
            <div key={index} className="space-y-3 p-4 border border-gray-100 rounded-lg bg-gray-50/50">
              <div>
                <Label className="text-sm font-medium">CNPJ</Label>
                <p className="text-xs text-gray-500 mb-1">Enter some useful description text</p>
                <Input
                  placeholder="Type here..."
                  value={cnpj.cnpj}
                  onChange={(e) => updateCNPJ(index, 'cnpj', e.target.value)}
                />
              </div>
              <div>
                <Label className="text-sm font-medium">Company Name</Label>
                <p className="text-xs text-gray-500 mb-1">Enter some useful description text</p>
                <Input
                  placeholder="Type here..."
                  value={cnpj.companyName}
                  onChange={(e) => updateCNPJ(index, 'companyName', e.target.value)}
                />
              </div>
              <div>
                <Label className="text-sm font-medium">Trade Name</Label>
                <p className="text-xs text-gray-500 mb-1">Enter some useful description text</p>
                <Input
                  placeholder="Type here..."
                  value={cnpj.fantasyName}
                  onChange={(e) => updateCNPJ(index, 'fantasyName', e.target.value)}
                />
              </div>
              <div className="flex justify-end pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => removeCNPJ(index)}
                  className="gap-2 text-red-600 hover:text-red-700 hover:bg-red-50 border-red-100"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={addCNPJ}
          className="gap-2"
        >
          <Plus className="h-4 w-4" />
          add another CNPJ
        </Button>
      </div>

      {/* Card Processor */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div>
          <Label className="text-sm font-medium">Card Processor</Label>
          <p className="text-xs text-gray-500 mb-2">Enter some useful description text</p>
          <Select value={formData.cardProcessor} onValueChange={(value) => handleChange('cardProcessor', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select option" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="processor1">Processor 1</SelectItem>
              <SelectItem value="processor2">Processor 2</SelectItem>
              <SelectItem value="processor3">Processor 3</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-sm font-medium">Processor Key</Label>
          <p className="text-xs text-gray-500 mb-2">Enter some useful description text</p>
          <Input
            placeholder="Type here..."
            value={formData.processorKey}
            onChange={(e) => handleChange('processorKey', e.target.value)}
          />
        </div>
      </div>

      {!hideBrands && (
        <>
          {/* Marcas Section */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Brands</h2>

            <div className="mb-6 p-6 bg-gray-50 rounded-lg">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <Label className="text-sm font-medium">Brand Name</Label>
                  <p className="text-xs text-gray-500 mb-2">Enter some useful description text</p>
                  <Input
                    placeholder="Type here..."
                    value={formData.newBrand.name}
                    onChange={(e) => handleChange('newBrand', { ...formData.newBrand, name: e.target.value })}
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium">Segment</Label>
                  <p className="text-xs text-gray-500 mb-2">Enter some useful description text</p>
                  <Select value={formData.newBrand.segment} onValueChange={(value) => handleChange('newBrand', { ...formData.newBrand, segment: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select option" />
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
              <div>
                <Label className="text-sm font-medium">About the Brand</Label>
                <Textarea
                  placeholder="Brand description..."
                  value={formData.newBrand.description}
                  onChange={(e) => handleChange('newBrand', { ...formData.newBrand, description: e.target.value })}
                  rows={4}
                  className="mt-2"
                />
              </div>
            </div>

            <Button
              onClick={addBrand}
              className="bg-black text-white hover:bg-gray-800"
            >
              Add to Brand List
            </Button>
          </div>

          {/* Marcas Cadastradas */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Registered Brands</h3>
            {formData.brands.length === 0 ? (
              <p className="text-gray-500 text-sm">No brands registered yet</p>
            ) : (
              <div className="space-y-2">
                {formData.brands.map((brand: any, index: number) => (
                  brand.name && (
                    <div key={index} className="p-3 bg-white border border-gray-200 rounded flex items-center justify-between">
                      <div>
                        <p className="font-medium">{brand.name}</p>
                        {brand.segment && <p className="text-sm text-gray-500">{brand.segment}</p>}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeBrand(index)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  )
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
