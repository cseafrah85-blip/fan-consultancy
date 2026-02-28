import { createBrowserRouter } from "react-router";
import Layout from "./layout/Layout";
import CustomerLogin from "./pages/customer/CustomerLogin";
import CustomerDashboard from "./pages/customer/CustomerDashboard";
import MaintenanceForm from "./pages/customer/forms/MaintenanceForm";
import RenewContractForm from "./pages/customer/forms/RenewContractForm";
import ConsultationForm from "./pages/customer/forms/ConsultationForm";
import TrackRequest from "./pages/customer/forms/TrackRequest";
import EmployeeLogin from "./pages/employee/EmployeeLogin";
import EmployeeDashboard from "./pages/employee/EmployeeDashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: CustomerLogin }, // Root is now Customer Login
      
      // Customer Routes
      { path: "customer/dashboard", Component: CustomerDashboard },
      { path: "customer/request/maintenance", Component: MaintenanceForm },
      { path: "customer/request/renew", Component: RenewContractForm },
      { path: "customer/request/consultation", Component: ConsultationForm },
      { path: "customer/track", Component: TrackRequest },
      
      // Employee Routes
      { path: "employee", Component: EmployeeLogin }, // Employee login is a separate link
      { path: "employee/dashboard", Component: EmployeeDashboard },
    ],
  },
]);
