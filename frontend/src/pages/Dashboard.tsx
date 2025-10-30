import React from 'react';
import Layout from '../shared/components/layout/Layout';

const Dashboard: React.FC = () => {
  return (
    <Layout>
      <div className="space-y-8">
        <div className="bg-white p-8 rounded-xl shadow-sm text-center">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Sistema de Inventario
          </h2>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;