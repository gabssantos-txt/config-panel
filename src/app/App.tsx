import { useState } from 'react';
import { ConfigSidebar } from '@/app/components/config-sidebar';
import { DashboardSection } from '@/app/components/dashboard-section';
import { ClientsSection } from '@/app/components/clients-section';
import { RetailersSection } from '@/app/components/retailers-section';
import { BrandsSection } from '@/app/components/brands-section';
import { StoresSection } from '@/app/components/stores-section';
import { ProductLinesSection } from '@/app/components/product-lines-section';
import { WhitelabelsSection } from '@/app/components/whitelabels-section';
import { PartnersSection } from '@/app/components/partners-section';
import { OperatorsSection } from '@/app/components/operators-section';
import { APIKeysSection } from '@/app/components/api-keys-section';
import { ReportsSection } from '@/app/components/reports-section';
import { UsersSection } from '@/app/components/users-section';
import { FinancialRulesSection } from '@/app/components/financial-rules-section';

export default function App() {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <DashboardSection />;
      case 'clients':
        return <ClientsSection />;
      case 'retailers':
        return <RetailersSection />;
      case 'brands':
        return <BrandsSection />;
      case 'stores':
        return <StoresSection />;
      case 'product-lines':
        return <ProductLinesSection />;
      case 'whitelabels':
        return <WhitelabelsSection />;
      case 'partners':
        return <PartnersSection />;
      case 'operators':
        return <OperatorsSection />;
      case 'api-keys':
        return <APIKeysSection />;
      case 'financial-rules':
        return <FinancialRulesSection />;
      case 'reports':
        return <ReportsSection />;
      case 'users':
        return <UsersSection />;
      default:
        return <ClientsSection />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <ConfigSidebar 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
      />
      <main className="flex-1 overflow-y-auto">
        {renderSection()}
      </main>
    </div>
  );
}