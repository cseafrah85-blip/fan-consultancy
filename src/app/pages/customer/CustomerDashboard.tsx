import React from 'react';
import { Link } from 'react-router';
import { useApp } from '../../context/AppContext';
import { Wrench, FileSignature, MessageCircleQuestion, ClipboardList } from 'lucide-react';
import { motion } from 'motion/react';

export default function CustomerDashboard() {
  const { customerSession } = useApp();

  if (!customerSession) return null;

  const actions = [
    {
      title: 'طلب صيانة',
      icon: <Wrench size={32} />,
      link: '/customer/request/maintenance',
      color: 'bg-pink-100 text-pink-600',
    },
    {
      title: 'تجديد عقد',
      icon: <FileSignature size={32} />,
      link: '/customer/request/renew',
      color: 'bg-pink-100 text-pink-600',
    },
    {
      title: 'طلب استشارة',
      icon: <MessageCircleQuestion size={32} />,
      link: '/customer/request/consultation',
      color: 'bg-pink-100 text-pink-600',
    },
    {
      title: 'متابعة طلب',
      icon: <ClipboardList size={32} />,
      link: '/customer/track',
      color: 'bg-pink-100 text-pink-600',
    },
  ];

  return (
    <div className="space-y-8">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-8 shadow-sm border border-pink-100 text-center space-y-2"
      >
        <h1 className="text-3xl font-bold text-pink-900">مرحباً بك {customerSession.name} ✨</h1>
        <p className="text-xl text-pink-500 font-light">كيف ممكن أخدمك؟</p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 max-w-md mx-auto">
        {actions.map((action, index) => (
          <Link key={index} to={action.link}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white p-4 rounded-xl shadow-md hover:shadow-xl transition-all border border-pink-50 h-full flex flex-row items-center gap-4 cursor-pointer group"
            >
              <div className={`p-4 rounded-full ${action.color} group-hover:bg-pink-600 group-hover:text-white transition-colors shrink-0`}>
                {React.cloneElement(action.icon as React.ReactElement, { size: 32 })}
              </div>
              <h3 className="text-xl font-bold text-gray-800 flex-1 text-center">{action.title}</h3>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
