import React from 'react';
import SideBar from '../components/layout/SideBar';
import UserTable from '../components/UserTable';

const Users = () => {
  return (
    <div className="flex h-screen">
      
      <div className="w-64 border-r border-gray-200">
        <SideBar />
      </div>

    
      <div className="flex-1 p-6 bg-gray-50 overflow-auto">
        <UserTable />
      </div>
    </div>
  );
};

export default Users;
