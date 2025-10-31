import React, { useState } from 'react';
import Layout from '../shared/components/layout/Layout';
import TabNavigation from '../shared/components/ui/TabNavigation';
import ProductList from '../features/products/components/ProductList';
import MovementList from '../features/movements/components/MovementList';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('products');


  const tabs = [
    {
      id: 'products',
      label: 'Productos',
    },
    {
      id: 'movements',
      label: 'Movimientos',
    },
  ];

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
  };

  return (
    <Layout>
      <div className="space-y-8">
        <TabNavigation
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />

        {activeTab === 'products' && <ProductList />}
        {activeTab === 'movements' && <MovementList />}
      </div>
    </Layout>
  );
};

export default Dashboard;