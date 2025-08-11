// import React from 'react';
// import SideBar from '../components/layout/SideBar';
// import Action from '../components/Action';

// const Categories = () => {
//   return (
//     <div className="flex h-screen">
      
//       <div className="w-64 border-r border-gray-200">
//         <SideBar />
//       </div>

    
//       <div className="flex-1 p-6 bg-gray-50 overflow-auto">
        
//       </div>
//     </div>
//   );
// };

// export default Categories;

import React, { useContext } from 'react';
import { ProductContext } from '../context/ProductContext'; 
import SideBar from '../components/layout/SideBar';

const Categories = () => {
  const { productList } = useContext(ProductContext);

  
  const uniqueCategories = [...new Set(productList.map((product) => product.category))];

  return (
    <div className="flex h-screen">
      {/* Sidebar on the left */}
      <div className="w-64 border-r border-gray-200">
        <SideBar />
      </div>

      {/* Main content on the right */}
      <div className="flex-1 p-6 bg-gray-50 overflow-auto">
        <h1 className="text-2xl font-semibold mb-4">Product Categories</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {uniqueCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white p-4 rounded-lg shadow border border-gray-200 hover:shadow-md transition">
            
              <h2 className="text-lg font-medium text-gray-800">{category}</h2>
              <p className="text-sm text-gray-500">
                {
                  productList.filter(product => product.category === category).length
                }{' '}
                products
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;
