import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { useApp } from '../../context/AppContext';
import { motion } from 'motion/react';
import logo from 'figma:asset/adb1f5669b350bacef1202e25e589a3af3bd74a1.png';

export default function CustomerLogin() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const { loginCustomer } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && phone) {
      loginCustomer(name, phone);
      navigate('/customer/dashboard');
    }
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-pink-300 to-purple-400 flex items-center justify-center p-4 z-50">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white/90 backdrop-blur-sm p-8 md:p-12 rounded-[2rem] shadow-2xl w-full max-w-md flex flex-col items-center gap-6"
      >
        {/* Logo */}
        <div className="w-32 mb-2">
           <img src={logo} alt="Fan Engineering Consultancy" className="w-full h-auto object-contain" />
        </div>

        <h1 className="text-2xl font-bold text-gray-800 tracking-wide">اهلا بك</h1>

        <form onSubmit={handleSubmit} className="w-full space-y-5">
          <div className="space-y-2">
            <label className="block text-sm text-gray-600 pr-2 font-medium">الاسم</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-6 py-3 rounded-full bg-gray-50 border border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all text-gray-800 text-center placeholder-gray-400"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm text-gray-600 pr-2 font-medium">رقم التواصل</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-6 py-3 rounded-full bg-gray-50 border border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all text-gray-800 text-center placeholder-gray-400"
              dir="ltr"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-6 rounded-full transition-all shadow-lg shadow-pink-200 mt-4 active:scale-95"
          >
            دخول
          </button>
        </form>
      </motion.div>
      
      <Link to="/employee" className="absolute bottom-4 text-pink-700/40 hover:text-pink-900 text-sm font-light transition-colors">
        دخول الموظفين
      </Link>
    </div>
  );
}
