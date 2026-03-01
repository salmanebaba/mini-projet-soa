'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '@/lib/api';
import { DollarSign } from 'lucide-react';

export default function Billing() {
  const [invoices, setInvoices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        if (user.id) {
          const data = await api.billing.getInvoicesByPatient(user.id);
          setInvoices(data);
        }
      } catch (err) {
        console.error('Error fetching invoices:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchInvoices();
  }, []);

  const handlePayment = async (invoiceId: number) => {
    try {
      const invoice = invoices.find(i => i.id === invoiceId);
      const payment = {
        invoiceId: invoiceId,
        paymentDate: new Date().toISOString().split('T')[0],
        amount: invoice.amount,
        paymentMethod: 'CREDIT_CARD',
        transactionId: `TXN-${Date.now()}`,
        status: 'COMPLETED'
      };
      await api.billing.processPayment(payment);
      alert('Payment processed successfully');
      setInvoices(invoices.map(i => i.id === invoiceId ? { ...i, status: 'PAID' } : i));
    } catch (err) {
      alert('Payment failed');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/dashboard" className="text-2xl font-bold text-blue-600">MyHeart Healthcare</Link>
          <Link href="/dashboard" className="text-gray-600 hover:text-gray-800">Back to Dashboard</Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-3xl font-bold mb-2">Billing & Payments</h2>
          <p className="text-gray-600">View your invoices and payment history</p>
        </div>

        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : invoices.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <DollarSign size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600">No invoices found</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {invoices.map((invoice) => (
              <div key={invoice.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold">Invoice #{invoice.id}</h3>
                    <p className="text-gray-600">{new Date(invoice.invoiceDate).toLocaleDateString()}</p>
                  </div>
                  <span className={`px-3 py-1 rounded text-sm font-semibold ${
                    invoice.status === 'PAID' ? 'bg-green-100 text-green-800' :
                    invoice.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {invoice.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-gray-600 text-sm">Amount</p>
                    <p className="text-2xl font-bold text-green-600">${parseFloat(invoice.amount).toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Due Date</p>
                    <p className="font-semibold">{new Date(invoice.dueDate).toLocaleDateString()}</p>
                  </div>
                </div>

                {invoice.notes && (
                  <div className="bg-gray-50 p-4 rounded mb-4">
                    <p className="text-gray-600 text-sm font-semibold">Notes</p>
                    <p>{invoice.notes}</p>
                  </div>
                )}

                {invoice.status === 'PENDING' && (
                  <button onClick={() => handlePayment(invoice.id)} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                    Pay Now
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
