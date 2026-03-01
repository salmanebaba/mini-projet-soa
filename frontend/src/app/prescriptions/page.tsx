'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '@/lib/api';
import { Pill } from 'lucide-react';

export default function Prescriptions() {
  const [prescriptions, setPrescriptions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPrescriptions = async () => {
      try {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        if (user.id) {
          const data = await api.prescriptions.getByPatient(user.id);
          setPrescriptions(data);
        }
      } catch (err) {
        console.error('Error fetching prescriptions:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPrescriptions();
  }, []);

  const handleRefill = async (id: number) => {
    try {
      await api.prescriptions.refill(id);
      alert('Refill request submitted successfully');
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      if (user.id) {
        const data = await api.prescriptions.getByPatient(user.id);
        setPrescriptions(data);
      }
    } catch (err) {
      alert('Failed to refill prescription');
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
          <h2 className="text-3xl font-bold mb-2">Prescriptions</h2>
          <p className="text-gray-600">Manage your medications</p>
        </div>

        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : prescriptions.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <Pill size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600">No active prescriptions</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {prescriptions.map((presc) => (
              <div key={presc.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold">Prescription #{presc.id}</h3>
                    <p className="text-gray-600">{new Date(presc.prescriptionDate).toLocaleDateString()}</p>
                  </div>
                  <span className={`px-3 py-1 rounded text-sm font-semibold ${
                    presc.status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
                    presc.status === 'INACTIVE' ? 'bg-gray-100 text-gray-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {presc.status}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-gray-600 text-sm">Refills Remaining</p>
                    <p className="text-2xl font-bold">{presc.refillsRemaining}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Expires</p>
                    <p className="font-semibold">{new Date(presc.expirationDate).toLocaleDateString()}</p>
                  </div>
                </div>
                {presc.refillsRemaining > 0 && presc.status === 'ACTIVE' && (
                  <button onClick={() => handleRefill(presc.id)} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                    Request Refill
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
