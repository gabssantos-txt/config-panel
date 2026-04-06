import { useState } from 'react';
import { Plus, Search, Edit, Trash2, BarChart3 } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/app/components/ui/dialog';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Badge } from '@/app/components/ui/badge';

interface Report {
  id: string;
  reportId: string;
  name: string;
  permissionLevel: string;
  type: string;
  linkedOperators: string[];
  filterBy: string;
}

export function ReportsSection() {
  const [reports, setReports] = useState<Report[]>([
    { 
      id: '1', 
      reportId: 'RPT-001',
      name: 'Monthly Sales Report',
      permissionLevel: 'Admin',
      type: 'Sales',
      linkedOperators: ['operator@example.com'],
      filterBy: 'Client'
    },
  ]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingReport, setEditingReport] = useState<Report | null>(null);
  const [formData, setFormData] = useState({ 
    reportId: '',
    name: '', 
    permissionLevel: '',
    type: '',
    filterBy: ''
  });

  const [selectedFilterEntity, setSelectedFilterEntity] = useState('');

  const filteredReports = reports.filter(report =>
    report.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.reportId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    setEditingReport(null);
    setFormData({ reportId: '', name: '', permissionLevel: '', type: '', filterBy: '' });
    setSelectedFilterEntity('');
    setIsDialogOpen(true);
  };

  const handleEdit = (report: Report) => {
    setEditingReport(report);
    setFormData({
      reportId: report.reportId,
      name: report.name,
      permissionLevel: report.permissionLevel,
      type: report.type,
      filterBy: report.filterBy
    });
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (editingReport) {
      setReports(reports.map(r => 
        r.id === editingReport.id 
          ? { ...formData, id: editingReport.id, linkedOperators: editingReport.linkedOperators } 
          : r
      ));
    } else {
      setReports([...reports, { 
        ...formData, 
        id: Date.now().toString(),
        linkedOperators: []
      }]);
    }
    setIsDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this report?')) {
      setReports(reports.filter(r => r.id !== id));
    }
  };

  const getFilterOptions = () => {
    switch (formData.filterBy) {
      case 'Client':
        return ['Acme Corporation', 'Global Retail Inc'];
      case 'Brand':
        return ['Brand X', 'Brand Y'];
      case 'Retailer':
        return ['RetailCo', 'Retail Solutions'];
      case 'Store':
        return ['MegaStore Downtown', 'QuickMart Uptown'];
      case 'Franchise Group':
        return ['Group A', 'Group B', 'Group C'];
      default:
        return [];
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold">Reports</h2>
          <p className="text-sm text-gray-500 mt-1">Configure reports and access permissions</p>
        </div>
        <Button onClick={handleAdd}>
          <Plus className="h-4 w-4 mr-2" />
          Create Report
        </Button>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search reports..."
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
              <th className="text-left p-4 text-sm font-medium text-gray-700">Report ID</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Name</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Type</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Permission Level</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Filter By</th>
              <th className="text-left p-4 text-sm font-medium text-gray-700">Linked Operators</th>
              <th className="text-right p-4 text-sm font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredReports.map((report) => (
              <tr key={report.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="p-4 text-sm font-mono">{report.reportId}</td>
                <td className="p-4 text-sm font-medium">{report.name}</td>
                <td className="p-4">
                  <Badge variant="outline">{report.type}</Badge>
                </td>
                <td className="p-4">
                  <Badge variant="secondary">{report.permissionLevel}</Badge>
                </td>
                <td className="p-4 text-sm text-gray-600">{report.filterBy}</td>
                <td className="p-4 text-sm text-gray-600">
                  {report.linkedOperators.length} operator{report.linkedOperators.length !== 1 ? 's' : ''}
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={() => handleEdit(report)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(report.id)}>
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
            <DialogTitle>
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                {editingReport ? 'Edit Report' : 'Create Report'}
              </div>
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="reportId">Report ID</Label>
                <Input
                  id="reportId"
                  value={formData.reportId}
                  onChange={(e) => setFormData({ ...formData, reportId: e.target.value })}
                  placeholder="RPT-XXX"
                />
              </div>
              <div>
                <Label htmlFor="type">Report Type</Label>
                <Select 
                  value={formData.type}
                  onValueChange={(value) => setFormData({ ...formData, type: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Sales">Sales</SelectItem>
                    <SelectItem value="Inventory">Inventory</SelectItem>
                    <SelectItem value="Financial">Financial</SelectItem>
                    <SelectItem value="Analytics">Analytics</SelectItem>
                    <SelectItem value="Performance">Performance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="name">Report Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter report name"
              />
            </div>
            <div>
              <Label htmlFor="permissionLevel">Permission Level</Label>
              <Select 
                value={formData.permissionLevel}
                onValueChange={(value) => setFormData({ ...formData, permissionLevel: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select permission level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Admin">Admin</SelectItem>
                  <SelectItem value="Manager">Manager</SelectItem>
                  <SelectItem value="Operator">Operator</SelectItem>
                  <SelectItem value="Viewer">Viewer</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg space-y-4">
              <h4 className="font-medium text-sm">Filter Configuration</h4>
              <div>
                <Label htmlFor="filterBy">Filter By (Step 1)</Label>
                <Select 
                  value={formData.filterBy}
                  onValueChange={(value) => {
                    setFormData({ ...formData, filterBy: value });
                    setSelectedFilterEntity('');
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select filter type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Client">Client</SelectItem>
                    <SelectItem value="Brand">Brand</SelectItem>
                    <SelectItem value="Retailer">Retailer</SelectItem>
                    <SelectItem value="Store">Store</SelectItem>
                    <SelectItem value="Franchise Group">Franchise Group</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {formData.filterBy && (
                <div>
                  <Label htmlFor="filterEntity">Select {formData.filterBy} (Step 2)</Label>
                  <Select 
                    value={selectedFilterEntity}
                    onValueChange={setSelectedFilterEntity}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={`Select ${formData.filterBy.toLowerCase()}`} />
                    </SelectTrigger>
                    <SelectContent>
                      {getFilterOptions().map((option) => (
                        <SelectItem key={option} value={option}>{option}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>
            <div className="p-4 bg-blue-50 rounded-lg text-sm text-blue-900">
              Reports can be linked to operators with appropriate permissions for access control.
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>Save Report</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
