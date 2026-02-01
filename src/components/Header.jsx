import React from 'react';
import { Heart } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-red-600 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Heart size={32} className="fill-white" />
            <div>
              <h1 className="text-2xl font-bold">Blood Group Management System</h1>
              <p className="text-red-100 text-sm">Manage donor information efficiently</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-red-100">Total Records</p>
            <p className="text-2xl font-bold">...</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;