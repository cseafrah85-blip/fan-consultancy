import React, { useState } from 'react';
import { Link } from 'react-router';
import { useApp, Request } from '../../../context/AppContext';
import { motion } from 'motion/react';
import { ArrowRight, Search, AlertTriangle, CheckCircle } from 'lucide-react';

export default function TrackRequest() {
  const { customerSession, requests, addRequest } = useApp();
  const [transactionNumber, setTransactionNumber] = useState('');
  const [foundRequest, setFoundRequest] = useState<Request | null>(null);
  const [error, setError] = useState('');
  
  // Objection Form State
  const [isObjectionOpen, setIsObjectionOpen] = useState(false);
  const [objectionType, setObjectionType] = useState<'complaint' | 'callback' | ''>('');
  const [objectionText, setObjectionText] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  if (!customerSession) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const req = requests.find(r => r.id === transactionNumber && r.customerPhone === customerSession.phone);
    if (req) {
      setFoundRequest(req);
      setError('');
    } else {
      setFoundRequest(null);
      setError('لم يتم العثور على طلب بهذا الرقم أو الرقم غير مرتبط برقم جوالك');
    }
  };

  const handleObjectionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!foundRequest) return;
    
    const id = await addRequest({
        type: 'complaint',
        customerName: customerSession.name,
        customerPhone: customerSession.phone,
        originalRequestId: foundRequest.id,
        complaintType: objectionType as 'complaint' | 'callback',
        complaintText: objectionText,
    });

    setSubmittedId(id);
    setIsObjectionOpen(false);
    setObjectionType('');
    setObjectionText('');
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
          
          <button 
            onClick={() => {
              setSubmittedId(null);
              setTransactionNumber('');
              setFoundRequest(null);
            }}
            className="block w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 px-4 rounded-xl transition-colors shadow-md mb-3"
          >
            متابعة طلب آخر
          </button>
          
          <Link 
            to="/customer/dashboard" 
            className="block w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 px-4 rounded-xl transition-colors"
          >
            عودة للرئيسية
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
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
        <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-4">متابعة طلب</h2>
        
        <form onSubmit={handleSearch} className="flex gap-4 mb-8">
          <input
            type="text"
            required
            value={transactionNumber}
            onChange={(e) => setTransactionNumber(e.target.value)}
            className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 outline-none"
            placeholder="ادخل رقم المعاملة"
          />
          <button
            type="submit"
            className="bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 px-6 rounded-lg transition-colors shadow-md flex items-center gap-2"
          >
            <Search size={20} />
            بحث
          </button>
        </form>

        {error && (
            <div className="p-4 bg-red-50 text-red-600 rounded-lg border border-red-200">
                {error}
            </div>
        )}

        {foundRequest && (
            <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }}
                className="bg-pink-50 rounded-xl p-6 border border-pink-100"
            >
                <div className="grid grid-cols-1 gap-4 mb-6">
                    <div>
                        <span className="text-gray-500 text-sm block">نوع الطلب</span>
                        <span className="font-semibold text-gray-800">
                            {foundRequest.type === 'maintenance' && 'صيانة'}
                            {foundRequest.type === 'renew_contract' && 'تجديد عقد'}
                            {foundRequest.type === 'consultation' && 'استشارة'}
                            {foundRequest.type === 'complaint' && 'اعتراض/شكوى'}
                        </span>
                    </div>
                    <div>
                        <span className="text-gray-500 text-sm block">تاريخ الطلب</span>
                        <span className="font-semibold text-gray-800">{new Date(foundRequest.date).toLocaleDateString('ar-EG')}</span>
                    </div>
                    <div>
                        <span className="text-gray-500 text-sm block">حالة الطلب</span>
                        <div className="flex gap-2 flex-wrap mt-1">
                            {foundRequest.sent && <span className="bg-green-100 text-green-700 px-2 py-1 rounded-md text-xs">تم الإرسال</span>}
                            {foundRequest.viewed && <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-md text-xs">تم الاطلاع</span>}
                            {foundRequest.contacted && <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-md text-xs">تم التواصل</span>}
                            {foundRequest.closed && <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded-md text-xs">مغلق</span>}
                        </div>
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-pink-200 flex justify-end">
                    <button
                        onClick={() => setIsObjectionOpen(true)}
                        className="text-red-600 hover:text-red-700 font-medium flex items-center gap-2 text-sm hover:underline"
                    >
                        <AlertTriangle size={16} />
                        للاعتراض على الإجراء
                    </button>
                </div>
            </motion.div>
        )}
      </motion.div>

      {/* Objection Modal */}
      {isObjectionOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-2xl"
            >
                <h3 className="text-xl font-bold text-gray-900 mb-4">اعتراض على الإجراء</h3>
                <form onSubmit={handleObjectionSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 bg-gray-50 p-3 rounded-lg">
                        <div>
                            <span className="text-xs text-gray-500 block">الاسم</span>
                            <span className="text-sm font-medium">{customerSession.name}</span>
                        </div>
                        <div>
                            <span className="text-xs text-gray-500 block">رقم التواصل</span>
                            <span className="text-sm font-medium" dir="ltr">{customerSession.phone}</span>
                        </div>
                        <div className="col-span-2">
                             <span className="text-xs text-gray-500 block">رقم المعاملة المعترض عليها</span>
                             <span className="text-sm font-medium">{foundRequest?.id}</span>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">نوع الطلب (اختياري)</label>
                        <select 
                            value={objectionType}
                            onChange={(e) => setObjectionType(e.target.value as any)}
                            className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 outline-none bg-white"
                        >
                            <option value="">اختر...</option>
                            <option value="complaint">شكوى</option>
                            <option value="callback">إعادة اتصال</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">التفاصيل</label>
                        <textarea
                            required
                            value={objectionText}
                            onChange={(e) => setObjectionText(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 outline-none"
                            rows={4}
                            placeholder="اكتب تفاصيل اعتراضك هنا..."
                        ></textarea>
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={() => setIsObjectionOpen(false)}
                            className="flex-1 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
                        >
                            إلغاء
                        </button>
                        <button
                            type="submit"
                            className="flex-1 py-2 rounded-lg bg-pink-600 text-white hover:bg-pink-700 transition-colors font-medium"
                        >
                            إرسال
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
      )}
    </div>
  );
}