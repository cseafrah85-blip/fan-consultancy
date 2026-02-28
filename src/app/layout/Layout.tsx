import React from 'react';
import { Outlet, Link, useLocation } from 'react-router';
import logo from 'figma:asset/adb1f5669b350bacef1202e25e589a3af3bd74a1.png';
import { useApp } from '../context/AppContext';

export default function Layout() {
  const { customerSession, logoutCustomer, currentEmployee, logoutEmployee } = useApp();
  const location = useLocation();

  const isCustomerPage = location.pathname.startsWith('/customer');
  const isEmployeePage = location.pathname.startsWith('/employee');
  const isLoginPage = location.pathname === '/' || location.pathname === '/employee';

  return (
    <div className="min-h-screen bg-pink-50 font-sans text-right" dir="rtl">
      {/* Header - Hidden on login pages */}
      {!isLoginPage && (
        <header className="bg-white shadow-md border-b border-pink-100 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
            
            <div className="flex items-center gap-4">
               {/* Logo */}
              <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                <img src={logo} alt="Fan Engineering Consultancy" className="h-16 w-auto object-contain" />
                <span className="font-bold text-pink-900 text-lg hidden md:block">CSE.FAN.COM</span>
              </Link>
            </div>

            <div className="flex items-center gap-4">
              {isCustomerPage && customerSession && (
                <div className="flex items-center gap-3">
                   <span className="text-pink-800 font-medium hidden sm:block">مرحبا، {customerSession.name}</span>
                   <button 
                    onClick={logoutCustomer}
                    className="text-sm text-pink-600 hover:text-pink-800 underline"
                   >
                     تسجيل خروج
                   </button>
                </div>
              )}
               {isEmployeePage && currentEmployee && (
                <div className="flex items-center gap-3">
                   <span className="text-pink-800 font-medium hidden sm:block">
                      {currentEmployee.name} ({currentEmployee.title})
                   </span>
                   <button 
                    onClick={logoutEmployee}
                    className="text-sm text-pink-600 hover:text-pink-800 underline"
                   >
                     تسجيل خروج
                   </button>
                </div>
              )}
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className={!isLoginPage ? "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" : ""}>
        <Outlet />
      </main>
      
      {/* Footer - Hidden on login pages */}
      {!isLoginPage && (
        <footer className="bg-pink-900 text-pink-100 py-6 mt-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
              <p className="text-sm font-semibold mb-1">CSE.FAN.COM</p>
              <p className="text-xs opacity-70">© {new Date().getFullYear()} Fan Engineering Consultancy. جميع الحقوق محفوظة.</p>
          </div>
        </footer>
      )}
    </div>
  );
}
