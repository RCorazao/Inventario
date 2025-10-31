import React from 'react';
import Layout from '../shared/components/layout/Layout';
import ProductList from '../features/products/components/ProductList';

const Dashboard: React.FC = () => {
  return (
    <Layout>
      <div className="space-y-8">
        <ProductList />
      </div>
    </Layout>
  );
};

export default Dashboard;