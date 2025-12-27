
import React from 'react';
import { Link } from 'react-router-dom';

const Join: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-32 px-4">
      <div className="max-w-md w-full bg-white border border-gray-200 p-10 shadow-sm">
        <div className="text-center mb-10">
          <h1 className="text-2xl font-black uppercase tracking-tighter mb-2">Join DC Studio</h1>
          <p className="text-gray-400 text-sm">Become part of the premier office design database</p>
        </div>
        
        <form className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-2">First Name</label>
              <input type="text" className="w-full border border-gray-200 px-4 py-3 rounded text-sm focus:outline-none focus:border-black" />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-2">Last Name</label>
              <input type="text" className="w-full border border-gray-200 px-4 py-3 rounded text-sm focus:outline-none focus:border-black" />
            </div>
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-2">Email Address</label>
            <input type="email" className="w-full border border-gray-200 px-4 py-3 rounded text-sm focus:outline-none focus:border-black" />
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-2">Password</label>
            <input type="password" className="w-full border border-gray-200 px-4 py-3 rounded text-sm focus:outline-none focus:border-black" />
          </div>
          
          <button type="submit" className="w-full bg-[#111] text-white py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#D35400] transition-all">
            Create Account
          </button>
        </form>
        
        <div className="mt-8 pt-8 border-t border-gray-100 text-center">
          <p className="text-sm text-gray-500">
            Already have an account? <Link to="/login" className="text-[#D35400] font-bold hover:underline">Log In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Join;
