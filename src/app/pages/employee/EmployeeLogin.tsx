import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../../context/AppContext';
import { motion } from 'motion/react';
import { toast } from 'sonner';

export default function EmployeeLogin() {
  const [name, setName] = useState('');
  const [jobNumber, setJobNumber] = useState('');
  const [jobTitle, setJobTitle] = useState(''); 
  
  const { loginEmployee, employees } = useApp();
  const navigate = useNavigate();

  // Auto-fill job title based on job number
  React.useEffect(() => {
    // Check if any employee has this ID (partially or fully) - actually just check exact match for autofill or maybe just prefix?
    // The prompt says "When the employee writes their job number, it gets put for them automatically".
    // Since we have a list of employees in context, we can find by ID.
    const employee = employees.find(e => e.id === jobNumber);
    if (employee) {
      setJobTitle(employee.title);
    } else {
      setJobTitle('');
    }
  }, [jobNumber, employees]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = loginEmployee(name, jobNumber);
    if (success) {
      toast.success('تم تسجيل الدخول بنجاح');
      navigate('/employee/dashboard');
    } else {
      toast.error('بيانات الدخول غير صحيحة. تأكد من الاسم والرقم الوظيفي.');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-pink-100"
      >
        <h2 className="text-2xl font-bold text-pink-800 mb-6 text-center">دخول الموظفين</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">اسم الموظف</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">الرقم الوظيفي</label>
            <input
              type="text"
              required
              value={jobNumber}
              onChange={(e) => setJobNumber(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">المسمى الوظيفي (تلقائي)</label>
            <input
              type="text"
              readOnly
              value={jobTitle}
              placeholder="سيظهر المسمى الوظيفي تلقائياً عند إدخال الرقم الصحيح"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-100 text-gray-500 cursor-not-allowed outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-lg shadow-pink-200"
          >
            دخول
          </button>
        </form>
      </motion.div>
    </div>
  );
}
