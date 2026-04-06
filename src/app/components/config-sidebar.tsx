import { 
  Building2, 
  Store, 
  Tag, 
  ShoppingBag, 
  Package, 
  Tags, 
  Users, 
  Settings, 
  Key, 
  FileText,
  UserCog,
  LayoutDashboard,
  Calculator
} from 'lucide-react';
import { cn } from '@/app/components/ui/utils';

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'clients', label: 'Clients', icon: Building2 },
  { id: 'retailers', label: 'Retailers', icon: Store },
  { id: 'brands', label: 'Brands', icon: Tag },
  { id: 'stores', label: 'Stores', icon: ShoppingBag },
  { id: 'product-lines', label: 'Product Lines', icon: Package },
  { id: 'whitelabels', label: 'Whitelabels', icon: Tags },
  { id: 'partners', label: 'Partners', icon: Users },
  { id: 'operators', label: 'Operators', icon: UserCog },
  { id: 'api-keys', label: 'API Access Keys', icon: Key },
  { id: 'financial-rules', label: 'Financial Rules', icon: Calculator },
  { id: 'reports', label: 'Reports', icon: FileText },
  { id: 'users', label: 'User Authorizations', icon: Settings },
];

interface ConfigSidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export function ConfigSidebar({ activeSection, onSectionChange }: ConfigSidebarProps) {
  return (
    <div className="w-64 bg-black border-r border-gray-800 h-screen overflow-y-auto text-white">
      <div className="p-6 border-b border-gray-800">
        <h1 className="font-semibold text-xl text-white">Configuration Panel</h1>
        <p className="text-sm text-gray-400 mt-1">B2B Platform Settings</p>
      </div>
      
      <nav className="p-4">
        <ul className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onSectionChange(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-colors",
                    activeSection === item.id
                      ? "bg-[#e61381] text-white font-medium"
                      : "text-gray-300 hover:bg-white/10 hover:text-white"
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}