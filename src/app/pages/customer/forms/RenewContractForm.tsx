import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { useApp } from '../../../context/AppContext';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle } from 'lucide-react';

export default function RenewContractForm() {
  const { customerSession, addRequest } = useApp();
  const navigate = useNavigate();
  const [membershipNumber, setMembershipNumber] = useState('');
  const [institutionName, setInstitutionName] = useState('');
  const [duration, setDuration] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  if (!customerSession) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = await addRequest({
      type: 'renew_contract',
      customerName: customerSession.name,
      customerPhone: customerSession.phone,
      membershipNumber,
      institutionName,
      subscriptionDuration: duration,
    });
    setSubmittedId(id);
  };

  if (submittedId) {
    return (
      <div className="max-w-md mx-auto text-center py-12 px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-8 rounded-2xl shadow-lg border border-pink-100"
        >
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">شكراً لثقتك</h2>
          <p className="text-lg text-gray-600 mb-6">سوف نتواصل معك</p>
          
          <div className="bg-pink-50 rounded-xl p-4 mb-8">
            <p className="text-sm text-pink-600 mb-1">رقم الطلب</p>
            <p className="text-3xl font-bold text-pink-700 font-mono tracking-wider">{submittedId}</p>
          </div>
          
          <Link 
            to="/customer/dashboard" 
            className="block w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 px-4 rounded-xl transition-colors shadow-md"
          >
            عودة للرئيسية
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <Link to="/customer/dashboard" className="inline-flex items-center text-pink-600 hover:text-pink-800">
          <ArrowRight className="ml-2 w-4 h-4" />
          عودة للرئيسية
        </Link>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-pink-500"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-4">تجديد عقد</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">الاسم</label>
              <input type="text" value={customerSession.name} disabled className="w-full px-4 py-2 bg-gray-50 rounded-lg border border-gray-200 text-gray-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">رقم التواصل</label>
              <input type="text" value={customerSession.phone} disabled className="w-full px-4 py-2 bg-gray-50 rounded-lg border border-gray-200 text-gray-500" dir="ltr" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">رقم العضوية</label>
            <input
              type="text"
              required
              value={membershipNumber}
              onChange={(e) => setMembershipNumber(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 outline-none"
              placeholder="ادخل رقم العضوية"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">اسم المؤسسة</label>
            <input
              type="text"
              required
              value={institutionName}
              onChange={(e) => setInstitutionName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 outline-none"
              placeholder="ادخل اسم المؤسسة"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">مدة الاشتراك (اختياري)</label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 outline-none bg-white"
            >
              <option value="">اختر المدة</option>
              <option value="سنة">سنة</option>
              <option value="سنتين">سنتين</option>
              <option value="ثلاث سنوات">ثلاث سنوات</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-md"
          >
            رفع الطلب
          </button>
        </form>
      </motion.div>
    </div>
  );
}