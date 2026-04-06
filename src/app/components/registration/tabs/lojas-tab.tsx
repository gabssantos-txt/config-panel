import { useState, useEffect } from 'react';
import { Upload } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Checkbox } from '@/app/components/ui/checkbox';

interface LojasTabProps {
  data: any;
  onChange: (data: any) => void;
}

export function LojasTab({ data, onChange }: LojasTabProps) {
  const [viewMode, setViewMode] = useState<'import' | 'manual'>('manual');
  const [stores, setStores] = useState(data.stores || []);
  const [newStore, setNewStore] = useState({
    cnpj: '',
    companyName: '',
    isDigital: false,
    isPartOfGroup: false,
    groupName: '',
    isMainStore: false,
    bank: '',
    agency: '',
    account: '',
    accountCnpj: '',
  });

  useEffect(() => {
    onChange({ stores, viewMode });
  }, [stores, viewMode]);

  const handleAddStore = () => {
    setStores([...stores, { ...newStore, id: Date.now().toString() }]);
    setNewStore({
      cnpj: '',
      companyName: '',
      isDigital: false,
      isPartOfGroup: false,
      groupName: '',
      isMainStore: false,
      bank: '',
      agency: '',
      account: '',
      accountCnpj: '',
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      alert(`Arquivo ${file.name} selecionado`);
    }
  };

  return (
    <div className="p-8">
      {/* Tab switcher */}
      <div className="flex gap-2 mb-6 border-b border-gray-200">
        <button
          onClick={() => setViewMode('import')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            viewMode === 'import'
              ? 'border-[#e61381] text-[#e61381]'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Import Data
        </button>
        <button
          onClick={() => setViewMode('manual')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            viewMode === 'manual'
              ? 'border-[#e61381] text-[#e61381]'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Insert Manually
        </button>
      </div>

      {viewMode === 'import' ? (
        <div className="max-w-2xl">
          <div className="bg-gray-100 rounded-lg p-12 border-2 border-dashed border-gray-300 text-center mb-6">
            <p className="text-gray-600 mb-2">Import store data</p>
            <p className="text-sm text-gray-500 mb-6">drag and drop here<br />(.csv, .xls, .txt)</p>
            <label>
              <input
                type="file"
                accept=".csv,.xls,.xlsx,.txt"
                onChange={handleFileUpload}
                className="hidden"
              />
              <Button variant="outline" className="cursor-pointer" asChild>
                <span>upload data</span>
              </Button>
            </label>
          </div>
          <Button variant="outline" size="sm">
            download import template
          </Button>

          {/* Lojas Agrupadas */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4">Grouped Stores</h3>
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      {Array(9).fill('Data').map((_, i) => (
                        <th key={i} className="px-4 py-2 text-left font-medium text-gray-600">Data</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {Array(10).fill(null).map((_, rowIdx) => (
                      <tr key={rowIdx} className="border-b">
                        {Array(9).fill('Data').map((_, colIdx) => (
                          <td key={colIdx} className="px-4 py-2">Data</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Lojas */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4">Stores</h3>
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      {Array(9).fill('Data').map((_, i) => (
                        <th key={i} className="px-4 py-2 text-left font-medium text-gray-600">Data</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {Array(10).fill(null).map((_, rowIdx) => (
                      <tr key={rowIdx} className="border-b">
                        {Array(9).fill('Data').map((_, colIdx) => (
                          <td key={colIdx} className="px-4 py-2">Data</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-2xl">
          <h3 className="text-lg font-semibold mb-6">New Store</h3>

          <div className="space-y-6 bg-white p-6 rounded-lg border border-gray-200 mb-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>CNPJ</Label>
                <p className="text-xs text-gray-500 mb-1">Enter some useful description text</p>
                <Input
                  placeholder="Type here..."
                  value={newStore.cnpj}
                  onChange={(e) => setNewStore({ ...newStore, cnpj: e.target.value })}
                />
              </div>
              <div>
                <Label>Company Name</Label>
                <p className="text-xs text-gray-500 mb-1">Enter some useful description text</p>
                <Input
                  placeholder="Type here..."
                  value={newStore.companyName}
                  onChange={(e) => setNewStore({ ...newStore, companyName: e.target.value })}
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="isDigital"
                checked={newStore.isDigital}
                onCheckedChange={(checked) => setNewStore({ ...newStore, isDigital: checked as boolean })}
              />
              <Label htmlFor="isDigital" className="cursor-pointer">Digital Store</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="isPartOfGroup"
                checked={newStore.isPartOfGroup}
                onCheckedChange={(checked) => setNewStore({ ...newStore, isPartOfGroup: checked as boolean })}
              />
              <Label htmlFor="isPartOfGroup" className="cursor-pointer">Part of a Store Group</Label>
              {newStore.isPartOfGroup && (
                <div className="flex-1 flex gap-2">
                  <Select value={newStore.groupName} onValueChange={(value) => setNewStore({ ...newStore, groupName: value })}>
                    <SelectTrigger className="flex-1">
                      <SelectValue placeholder="select option" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="group1">Group 1</SelectItem>
                      <SelectItem value="group2">Group 2</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" size="sm">register new store group</Button>
                </div>
              )}
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="isMainStore"
                checked={newStore.isMainStore}
                onCheckedChange={(checked) => setNewStore({ ...newStore, isMainStore: checked as boolean })}
              />
              <Label htmlFor="isMainStore" className="cursor-pointer">Main Store in Group</Label>
            </div>

            <div>
              <h4 className="font-medium mb-3">Banking Information</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Bank</Label>
                  <Select value={newStore.bank} onValueChange={(value) => setNewStore({ ...newStore, bank: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="select option" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bank1">Bank 1</SelectItem>
                      <SelectItem value="bank2">Bank 2</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Branch</Label>
                  <Input
                    placeholder="Type here..."
                    value={newStore.agency}
                    onChange={(e) => setNewStore({ ...newStore, agency: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Account</Label>
                  <Input
                    placeholder="Type here..."
                    value={newStore.account}
                    onChange={(e) => setNewStore({ ...newStore, account: e.target.value })}
                  />
                </div>
                <div>
                  <Label>CNPJ</Label>
                  <Input
                    placeholder="Type here..."
                    value={newStore.accountCnpj}
                    onChange={(e) => setNewStore({ ...newStore, accountCnpj: e.target.value })}
                  />
                </div>
              </div>
            </div>
          </div>

          <Button onClick={handleAddStore} className="bg-[#e61381] text-white hover:bg-[#c91171]">
            save store
          </Button>

          {/* Lista de lojas */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4">Grouped Stores</h3>
            {stores.length === 0 ? (
              <p className="text-gray-500 text-sm">No stores registered</p>
            ) : (
              <div className="space-y-2">
                {stores.map((store: any) => (
                  <div key={store.id} className="p-4 bg-white border border-gray-200 rounded">
                    <p className="font-medium">{store.companyName}</p>
                    <p className="text-sm text-gray-500">CNPJ: {store.cnpj}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}