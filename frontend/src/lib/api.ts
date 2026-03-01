'use client';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

const api = {
  // Auth Service
  auth: {
    login: async (username: string, password: string) => {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      if (!res.ok) throw new Error('Login failed');
      return res.json();
    },
    
    register: async (username: string, email: string, password: string, role: string) => {
      const res = await fetch(`${API_BASE}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password, role })
      });
      if (!res.ok) throw new Error('Registration failed');
      return res.json();
    }
  },

  // Patient Service
  patients: {
    create: async (data: any) => {
      const res = await fetch(`${API_BASE}/api/patients`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return res.json();
    },
    
    getById: async (id: number) => {
      const res = await fetch(`${API_BASE}/api/patients/${id}`);
      return res.json();
    },
    
    getAll: async () => {
      const res = await fetch(`${API_BASE}/api/patients`);
      return res.json();
    },
    
    update: async (id: number, data: any) => {
      const res = await fetch(`${API_BASE}/api/patients/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return res.json();
    }
  },

  // Appointment Service
  appointments: {
    create: async (data: any) => {
      const res = await fetch(`${API_BASE}/api/appointments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return res.json();
    },
    
    getById: async (id: number) => {
      const res = await fetch(`${API_BASE}/api/appointments/${id}`);
      return res.json();
    },
    
    getByPatient: async (patientId: number) => {
      const res = await fetch(`${API_BASE}/api/appointments/patient/${patientId}`);
      return res.json();
    },
    
    getAll: async () => {
      const res = await fetch(`${API_BASE}/api/appointments`);
      return res.json();
    },
    
    update: async (id: number, data: any) => {
      const res = await fetch(`${API_BASE}/api/appointments/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return res.json();
    },
    
    cancel: async (id: number, reason: string) => {
      const res = await fetch(`${API_BASE}/api/appointments/${id}/cancel`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cancellationReason: reason })
      });
      return res.json();
    }
  },

  // Medical Records Service
  medicalRecords: {
    create: async (data: any) => {
      const res = await fetch(`${API_BASE}/api/medical-records`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return res.json();
    },
    
    getById: async (id: number) => {
      const res = await fetch(`${API_BASE}/api/medical-records/${id}`);
      return res.json();
    },
    
    getByPatient: async (patientId: number) => {
      const res = await fetch(`${API_BASE}/api/medical-records/patient/${patientId}`);
      return res.json();
    },
    
    getAll: async () => {
      const res = await fetch(`${API_BASE}/api/medical-records`);
      return res.json();
    },
    
    update: async (id: number, data: any) => {
      const res = await fetch(`${API_BASE}/api/medical-records/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return res.json();
    }
  },

  // Prescription Service
  prescriptions: {
    create: async (data: any) => {
      const res = await fetch(`${API_BASE}/api/prescriptions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return res.json();
    },
    
    getById: async (id: number) => {
      const res = await fetch(`${API_BASE}/api/prescriptions/${id}`);
      return res.json();
    },
    
    getByPatient: async (patientId: number) => {
      const res = await fetch(`${API_BASE}/api/prescriptions/patient/${patientId}`);
      return res.json();
    },
    
    getAll: async () => {
      const res = await fetch(`${API_BASE}/api/prescriptions`);
      return res.json();
    },
    
    updateStatus: async (id: number, status: string) => {
      const res = await fetch(`${API_BASE}/api/prescriptions/${id}/status/${status}`, {
        method: 'PUT'
      });
      return res.json();
    },
    
    refill: async (id: number) => {
      const res = await fetch(`${API_BASE}/api/prescriptions/${id}/refill`, {
        method: 'POST'
      });
      return res.json();
    }
  },

  // Billing Service
  billing: {
    createInvoice: async (data: any) => {
      const res = await fetch(`${API_BASE}/api/billing/invoices`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return res.json();
    },
    
    getInvoiceById: async (id: number) => {
      const res = await fetch(`${API_BASE}/api/billing/invoices/${id}`);
      return res.json();
    },
    
    getInvoicesByPatient: async (patientId: number) => {
      const res = await fetch(`${API_BASE}/api/billing/invoices/patient/${patientId}`);
      return res.json();
    },
    
    getAllInvoices: async () => {
      const res = await fetch(`${API_BASE}/api/billing/invoices`);
      return res.json();
    },
    
    processPayment: async (data: any) => {
      const res = await fetch(`${API_BASE}/api/billing/payments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return res.json();
    },
    
    getPayments: async (invoiceId: number) => {
      const res = await fetch(`${API_BASE}/api/billing/payments/invoice/${invoiceId}`);
      return res.json();
    }
  },

  // Laboratory Service
  laboratory: {
    createTest: async (data: any) => {
      const res = await fetch(`${API_BASE}/api/laboratory/tests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return res.json();
    },
    
    getTestById: async (id: string) => {
      const res = await fetch(`${API_BASE}/api/laboratory/tests/${id}`);
      return res.json();
    },
    
    getByPatient: async (patientId: number) => {
      const res = await fetch(`${API_BASE}/api/laboratory/tests/patient/${patientId}`);
      return res.json();
    },
    
    getAll: async () => {
      const res = await fetch(`${API_BASE}/api/laboratory/tests`);
      return res.json();
    },
    
    addResults: async (testId: string, data: any) => {
      const res = await fetch(`${API_BASE}/api/laboratory/tests/${testId}/results`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return res.json();
    },
    
    getResults: async (testId: string) => {
      const res = await fetch(`${API_BASE}/api/laboratory/results/${testId}`);
      return res.json();
    }
  }
};

export default api;
