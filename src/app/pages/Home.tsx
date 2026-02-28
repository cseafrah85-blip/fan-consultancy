import React from 'react';
import { Link } from 'react-router';
import { User, Briefcase } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] gap-8">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl font-bold text-pink-900">أهلاً بك في بوابة خدمات العملاء</h1>
        <p className="text-lg text-pink-600">الرجاء اختيار نوع الدخول للمتابعة</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
        <Link to="/customer" className="group">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-white p-8 rounded-2xl shadow-lg border-2 border-transparent group-hover:border-pink-300 transition-all flex flex-col items-center gap-4 h-full"
          >
            <div className="w-20 h-20 bg-pink-100 rounded-full flex items-center justify-center text-pink-600 group-hover:bg-pink-600 group-hover:text-white transition-colors">
              <User size={40} />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">عميل</h2>
            <p className="text-gray-500 text-center">دخول العملاء لتقديم ومتابعة الطلبات</p>
          </motion.div>
        </Link>

        <Link to="/employee" className="group">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-white p-8 rounded-2xl shadow-lg border-2 border-transparent group-hover:border-pink-300 transition-all flex flex-col items-center gap-4 h-full"
          >
            <div className="w-20 h-20 bg-pink-100 rounded-full flex items-center justify-center text-pink-600 group-hover:bg-pink-600 group-hover:text-white transition-colors">
              <Briefcase size={40} />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">موظف</h2>
            <p className="text-gray-500 text-center">دخول الموظفين والإدارة</p>
          </motion.div>
        </Link>
      </div>
    </div>
  );
}
