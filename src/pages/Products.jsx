import React from 'react';
import SideBar from '../components/layout/SideBar';
import Product from '../components/Product';

const Products = () => {
  return (
    <div className="flex h-screen">
      
      <div className="w-64 border-r border-gray-200">
        <SideBar />
      </div>

    
      <div className="flex-1 p-6 bg-gray-50 overflow-auto">
        <Product />
      </div>
    </div>
  );
};

export default Products;
