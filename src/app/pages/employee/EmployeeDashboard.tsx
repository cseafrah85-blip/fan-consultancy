import React, { useState } from 'react';
import { useApp, Employee, Request } from '../../context/AppContext';
import { motion } from 'motion/react';
import { Check, UserPlus, Filter, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export default function EmployeeDashboard() {
  const { currentEmployee, requests, updateRequestStatus, addEmployee } = useApp();
  const [showAddEmployee, setShowAddEmployee] = useState(false);

  // New Employee Form State
  const [newEmpName, setNewEmpName] = useState('');
  const [newEmpId, setNewEmpId] = useState('');
  const [newEmpRole, setNewEmpRole] = useState('sales');

  if (!currentEmployee) return null;

  // Filter requests based on role
  const filteredRequests = requests.filter(req => {
    if (currentEmployee.role === 'manager') return true;
    if (currentEmployee.role === 'sales') return req.type === 'renew_contract';
    if (currentEmployee.role === 'engineer') return req.type === 'maintenance' || req.type === 'consultation';
    if (currentEmployee.role === 'customer_service') return req.type === 'complaint';
    return false;
  });

  const handleAddEmployee = async (e: React.FormEvent) => {
    e.preventDefault();
    const titles: Record<string, string> = {
        sales: 'مبيعات',
        engineer: 'مهندس',
        customer_service: 'خدمة عملاء',
        manager: 'مدير'
    };
    
    await addEmployee({
        id: newEmpId,
        name: newEmpName,
        role: newEmpRole as any,
        title: titles[newEmpRole]
    });
    
    toast.success('تم إضافة الموظف بنجاح');
    setShowAddEmployee(false);
    setNewEmpName('');
    setNewEmpId('');
  };

  const getStatusColor = (checked: boolean) => checked ? 'bg-green-500 border-green-500' : 'bg-white border-gray-300';

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h1 className="text-3xl font-bold text-pink-900">لوحة تحكم الموظفين</h1>
           <p className="text-gray-500 mt-1">
             مرحباً، {currentEmployee.name} - {currentEmployee.title}
           </p>
        </div>

        {currentEmployee.role === 'manager' && (
          <button 
            onClick={() => setShowAddEmployee(!showAddEmployee)}
            className="flex items-center gap-2 bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 transition-colors shadow-md"
          >
            <UserPlus size={20} />
            إضافة موظف
          </button>
        )}
      </div>

      {/* Add Employee Form (Manager Only) */}
      {showAddEmployee && currentEmployee.role === 'manager' && (
        <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            className="bg-white p-6 rounded-xl border border-pink-200 shadow-sm overflow-hidden"
        >
            <h3 className="font-bold text-gray-800 mb-4">إضافة موظف جديد</h3>
            <form onSubmit={handleAddEmployee} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                <div>
                    <label className="block text-sm text-gray-600 mb-1">الاسم</label>
                    <input type="text" required value={newEmpName} onChange={e => setNewEmpName(e.target.value)} className="w-full border rounded-lg p-2" />
                </div>
                <div>
                    <label className="block text-sm text-gray-600 mb-1">الرقم الوظيفي</label>
                    <input type="text" pattern="\d*" placeholder="مثال: 101, 102" required value={newEmpId} onChange={e => setNewEmpId(e.target.value)} className="w-full border rounded-lg p-2" />
                    <p className="text-xs text-gray-400 mt-1">يمكنك استخدام أرقام فقط</p>
                </div>
                <div>
                    <label className="block text-sm text-gray-600 mb-1">المسمى الوظيفي</label>
                    <select value={newEmpRole} onChange={e => setNewEmpRole(e.target.value)} className="w-full border rounded-lg p-2 bg-white">
                        <option value="sales">مبيعات</option>
                        <option value="engineer">مهندس</option>
                        <option value="customer_service">خدمة عملاء</option>
                        <option value="manager">مدير</option>
                    </select>
                </div>
                <button type="submit" className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800">حفظ</button>
            </form>
        </motion.div>
      )}

      {/* Requests Table */}
      <div className="bg-white rounded-xl shadow-lg border border-pink-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-pink-50/50">
            <h2 className="font-bold text-gray-800 flex items-center gap-2">
                <Filter size={18} className="text-pink-600" />
                قائمة الطلبات ({filteredRequests.length})
            </h2>
            <button onClick={() => window.location.reload()} className="p-2 text-gray-400 hover:text-pink-600"><RefreshCw size={18} /></button>
        </div>
        
        <div className="overflow-x-auto">
            <table className="w-full text-right">
                <thead className="bg-gray-50 text-gray-600 text-sm font-semibold">
                    <tr>
                        <th className="p-4">رقم المعاملة</th>
                        <th className="p-4">النوع</th>
                        <th className="p-4">اسم العميل</th>
                        <th className="p-4">رقم التواصل</th>
                        <th className="p-4">التفاصيل</th>
                        <th className="p-4 text-center">أرسل</th>
                        <th className="p-4 text-center">تم الاطلاع</th>
                        <th className="p-4 text-center">تم التواصل</th>
                        <th className="p-4 text-center">إغلاق</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {filteredRequests.length === 0 ? (
                        <tr>
                            <td colSpan={9} className="p-8 text-center text-gray-400">لا توجد طلبات متاحة حالياً</td>
                        </tr>
                    ) : (
                        filteredRequests.map((req) => (
                            <tr key={req.id} className="hover:bg-pink-50/30 transition-colors text-sm text-gray-700">
                                <td className="p-4 font-mono font-medium text-pink-600">{req.id}</td>
                                <td className="p-4">
                                    {req.type === 'maintenance' && 'صيانة'}
                                    {req.type === 'renew_contract' && 'تجديد عقد'}
                                    {req.type === 'consultation' && 'استشارة'}
                                    {req.type === 'complaint' && 'اعتراض'}
                                </td>
                                <td className="p-4">{req.customerName}</td>
                                <td className="p-4" dir="ltr">{req.customerPhone}</td>
                                <td className="p-4 max-w-xs truncate text-gray-500" title={req.institutionName || req.complaintText}>
                                    {req.institutionName || req.complaintText || '-'}
                                </td>
                                
                                {/* Status Checkboxes */}
                                <td className="p-4 text-center">
                                    <div className="inline-flex items-center justify-center w-6 h-6 rounded bg-green-500 text-white">
                                        <Check size={14} />
                                    </div>
                                </td>
                                <td className="p-4 text-center">
                                    <button 
                                        onClick={() => updateRequestStatus(req.id, 'viewed', !req.viewed)}
                                        className={`w-6 h-6 rounded border transition-colors flex items-center justify-center ${req.viewed ? 'bg-blue-500 border-blue-500 text-white' : 'bg-white border-gray-300 text-transparent hover:border-blue-400'}`}
                                    >
                                        <Check size={14} />
                                    </button>
                                </td>
                                <td className="p-4 text-center">
                                    <button 
                                        onClick={() => updateRequestStatus(req.id, 'contacted', !req.contacted)}
                                        className={`w-6 h-6 rounded border transition-colors flex items-center justify-center ${req.contacted ? 'bg-purple-500 border-purple-500 text-white' : 'bg-white border-gray-300 text-transparent hover:border-purple-400'}`}
                                    >
                                        <Check size={14} />
                                    </button>
                                </td>
                                <td className="p-4 text-center">
                                    <button 
                                        onClick={() => updateRequestStatus(req.id, 'closed', !req.closed)}
                                        className={`w-6 h-6 rounded border transition-colors flex items-center justify-center ${req.closed ? 'bg-gray-600 border-gray-600 text-white' : 'bg-white border-gray-300 text-transparent hover:border-gray-400'}`}
                                    >
                                        <Check size={14} />
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
}
