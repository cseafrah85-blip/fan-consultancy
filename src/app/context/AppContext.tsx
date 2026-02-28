import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { projectId, publicAnonKey } from '/utils/supabase/info';

// Types
export type RequestType = 'maintenance' | 'renew_contract' | 'consultation' | 'complaint';

export interface Request {
  id: string; // Transaction Number
  type: RequestType;
  customerName: string;
  customerPhone: string;
  membershipNumber?: string;
  institutionName?: string;
  city?: string;
  subscriptionDuration?: string;
  consultationText?: string;
  complaintType?: 'complaint' | 'callback';
  complaintText?: string;
  originalRequestId?: string; // For complaints linked to a request
  date: string;
  
  // Status fields
  sent: boolean;
  viewed: boolean;
  contacted: boolean;
  closed: boolean;
}

export type EmployeeRole = 'sales' | 'engineer' | 'customer_service' | 'manager';

export interface Employee {
  id: string; // Job Number
  name: string;
  role: EmployeeRole;
  title: string;
}

export interface CustomerSession {
  name: string;
  phone: string;
}

interface AppContextType {
  // Customer State
  customerSession: CustomerSession | null;
  loginCustomer: (name: string, phone: string) => void;
  logoutCustomer: () => void;
  
  // Employee State
  currentEmployee: Employee | null;
  loginEmployee: (name: string, jobNumber: string, role?: EmployeeRole) => boolean;
  logoutEmployee: () => void;
  employees: Employee[];
  addEmployee: (employee: Employee) => Promise<void>;

  // Request State
  requests: Request[];
  addRequest: (req: Omit<Request, 'id' | 'date' | 'sent' | 'viewed' | 'contacted' | 'closed'>) => Promise<string>;
  updateRequestStatus: (id: string, field: 'viewed' | 'contacted' | 'closed', value: boolean) => Promise<void>;
  
  // Loading State
  isLoading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const API_URL = `https://${projectId}.supabase.co/functions/v1/make-server-aaa435f6`;

const INITIAL_EMPLOYEES: Employee[] = [
  { id: 'A85K', name: 'المدير العام', role: 'manager', title: 'مدير عام' },
  { id: 'ENG01', name: 'م. أحمد', role: 'engineer', title: 'مهندس مدني' },
  { id: 'SAL01', name: 'سارة', role: 'sales', title: 'مندوب مبيعات' },
  { id: 'CS01', name: 'خالد', role: 'customer_service', title: 'خدمة عملاء' },
];

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [customerSession, setCustomerSession] = useState<CustomerSession | null>(null);
  const [currentEmployee, setCurrentEmployee] = useState<Employee | null>(null);
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [requests, setRequests] = useState<Request[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch initial data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const headers = {
          'Authorization': `Bearer ${publicAnonKey}`,
          'Content-Type': 'application/json'
        };

        // Fetch Employees
        const empRes = await fetch(`${API_URL}/employees`, { headers });
        if (empRes.ok) {
          const empData = await empRes.json();
          if (Array.isArray(empData) && empData.length > 0) {
            setEmployees(empData);
          }
        }

        // Fetch Requests
        const reqRes = await fetch(`${API_URL}/requests`, { headers });
        if (reqRes.ok) {
            const reqData = await reqRes.json();
            if (Array.isArray(reqData)) {
                setRequests(reqData);
            }
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const loginCustomer = (name: string, phone: string) => {
    setCustomerSession({ name, phone });
  };

  const logoutCustomer = () => {
    setCustomerSession(null);
  };

  const loginEmployee = (name: string, jobNumber: string, role?: EmployeeRole) => {
    // Special check for manager
    if (jobNumber === 'A85K') {
      const manager = employees.find(e => e.id === 'A85K');
      if (manager) {
        setCurrentEmployee(manager);
        return true;
      }
    }

    const employee = employees.find(e => e.id === jobNumber && e.name === name);
    if (employee) {
      setCurrentEmployee(employee);
      return true;
    }
    
    // Fallback for demo if exact match not found but valid role passed (optional, strictly stick to ID for now)
    return false;
  };

  const logoutEmployee = () => {
    setCurrentEmployee(null);
  };

  const addEmployee = async (employee: Employee) => {
    // Optimistic update
    setEmployees(prev => [...prev, employee]);

    try {
        await fetch(`${API_URL}/employees`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${publicAnonKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(employee)
        });
    } catch (error) {
        console.error("Error adding employee:", error);
        // Revert optimistic update if needed, but for now simple log
    }
  };

  const addRequest = async (req: Omit<Request, 'id' | 'date' | 'sent' | 'viewed' | 'contacted' | 'closed'>) => {
    // Generate temporary ID for optimistic update
    const tempId = Date.now().toString();
    
    const newRequest: Request = {
      ...req,
      id: tempId,
      date: new Date().toISOString(),
      sent: true,
      viewed: false,
      contacted: false,
      closed: false,
    };

    // Optimistic update
    setRequests(prev => [newRequest, ...prev]);

    try {
        const res = await fetch(`${API_URL}/requests`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${publicAnonKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newRequest)
        });
        
        if (res.ok) {
            const data = await res.json();
            // Update the request with the real ID from server
            if (data && data.id) {
                setRequests(prev => prev.map(r => r.id === tempId ? { ...r, id: data.id } : r));
                return data.id;
            }
        }
    } catch (error) {
        console.error("Error adding request:", error);
    }
    return tempId;
  };

  const updateRequestStatus = async (id: string, field: 'viewed' | 'contacted' | 'closed', value: boolean) => {
    // Optimistic update
    setRequests(prev => prev.map(req => 
      req.id === id ? { ...req, [field]: value } : req
    ));

    try {
        await fetch(`${API_URL}/requests/${id}/status`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${publicAnonKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ field, value })
        });
    } catch (error) {
        console.error("Error updating request status:", error);
    }
  };

  return (
    <AppContext.Provider value={{
      customerSession,
      loginCustomer,
      logoutCustomer,
      currentEmployee,
      loginEmployee,
      logoutEmployee,
      employees,
      addEmployee,
      requests,
      addRequest,
      updateRequestStatus,
      isLoading,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};