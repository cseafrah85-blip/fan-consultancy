import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

const BASE_PATH = "/make-server-aaa435f6";

// Health check endpoint
app.get(`${BASE_PATH}/health`, (c) => {
  return c.json({ status: "ok" });
});

// --- Employees ---

// GET all employees
app.get(`${BASE_PATH}/employees`, async (c) => {
  try {
    let employees = await kv.getByPrefix("employee:");
    
    // Seed initial employees if empty (and no data exists at all)
    // We check if "employee:" returns nothing.
    if (!employees || employees.length === 0) {
      console.log("Seeding initial employees...");
      const initialEmployees = [
        { id: 'A85K', name: 'المدير العام', role: 'manager', title: 'مدير عام' },
        { id: 'ENG01', name: 'م. أحمد', role: 'engineer', title: 'مهندس مدني' },
        { id: 'SAL01', name: 'سارة', role: 'sales', title: 'مندوب مبيعات' },
        { id: 'CS01', name: 'خالد', role: 'customer_service', title: 'خدمة عملاء' },
      ];
      
      const seedPromises = initialEmployees.map(emp => kv.set(`employee:${emp.id}`, emp));
      await Promise.all(seedPromises);
      employees = initialEmployees;
    }
    
    return c.json(employees);
  } catch (error) {
    console.error("Error fetching employees:", error);
    return c.json({ error: "Failed to fetch employees" }, 500);
  }
});

// POST add employee
app.post(`${BASE_PATH}/employees`, async (c) => {
  try {
    const employee = await c.req.json();
    if (!employee.id || !employee.name) {
      return c.json({ error: "Missing required fields" }, 400);
    }
    
    // Check if ID already exists
    const existing = await kv.get(`employee:${employee.id}`);
    if (existing) {
         // Optionally update or fail. Let's overwrite for simplicity or valid updates.
         // But usually adding same ID might be a mistake.
         // For now, simple set.
    }
    
    await kv.set(`employee:${employee.id}`, employee);
    return c.json({ success: true, employee });
  } catch (error) {
    console.error("Error adding employee:", error);
    return c.json({ error: "Failed to add employee" }, 500);
  }
});

// --- Requests ---

// GET all requests
app.get(`${BASE_PATH}/requests`, async (c) => {
  try {
    const requests = await kv.getByPrefix("request:");
    // Sort by date descending (newest first)
    // Handle potential missing date fields if any legacy data
    requests.sort((a: any, b: any) => {
        const dateA = a.date ? new Date(a.date).getTime() : 0;
        const dateB = b.date ? new Date(b.date).getTime() : 0;
        return dateB - dateA;
    });
    return c.json(requests);
  } catch (error) {
    console.error("Error fetching requests:", error);
    return c.json({ error: "Failed to fetch requests" }, 500);
  }
});

// POST add request
app.post(`${BASE_PATH}/requests`, async (c) => {
  try {
    const reqData = await c.req.json();
    
    // If ID is not provided, generate it server-side to ensure uniqueness/sequence
    if (!reqData.id) {
        const requests = await kv.getByPrefix("request:");
        const lastId = requests.length > 0 
          ? Math.max(...requests.map((r: any) => parseInt(r.id) || 1085000)) 
          : 1085000;
        reqData.id = (lastId + 1).toString();
    }
    
    // Ensure default status fields if missing
    if (reqData.sent === undefined) reqData.sent = true;
    if (reqData.viewed === undefined) reqData.viewed = false;
    if (reqData.contacted === undefined) reqData.contacted = false;
    if (reqData.closed === undefined) reqData.closed = false;
    if (!reqData.date) reqData.date = new Date().toISOString();

    await kv.set(`request:${reqData.id}`, reqData);
    return c.json({ success: true, id: reqData.id, request: reqData });
  } catch (error) {
    console.error("Error adding request:", error);
    return c.json({ error: "Failed to add request" }, 500);
  }
});

// PUT update request status
app.put(`${BASE_PATH}/requests/:id/status`, async (c) => {
  const id = c.req.param("id");
  const body = await c.req.json();
  const { field, value } = body;
  
  try {
    const req = await kv.get(`request:${id}`);
    if (!req) {
      return c.json({ error: "Request not found" }, 404);
    }
    
    req[field] = value;
    await kv.set(`request:${id}`, req);
    
    return c.json({ success: true, request: req });
  } catch (error) {
    console.error("Error updating request:", error);
    return c.json({ error: "Failed to update request" }, 500);
  }
});

Deno.serve(app.fetch);