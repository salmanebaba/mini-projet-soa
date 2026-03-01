'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '@/lib/api';
import { Microscope } from 'lucide-react';

export default function LabTests() {
  const [tests, setTests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTests = async () => {
      try {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        if (user.id) {
          const data = await api.laboratory.getByPatient(user.id);
          setTests(data);
        }
      } catch (err) {
        console.error('Error fetching lab tests:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTests();
  }, []);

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
          <h2 className="text-3xl font-bold mb-2">Laboratory Tests</h2>
          <p className="text-gray-600">View your lab test requests and results</p>
        </div>

        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : tests.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <Microscope size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600">No lab tests found</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {tests.map((test: any) => (
              <div key={test._id || test.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{test.test_name}</h3>
                    <p className="text-gray-600">Code: {test.test_code}</p>
                    <p className="text-gray-600 text-sm">{new Date(test.created_at).toLocaleDateString()}</p>
                  </div>
                  <span className={`px-3 py-1 rounded text-sm font-semibold ${
                    test.status === 'COMPLETED' ? 'bg-green-100 text-green-800' :
                    test.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {test.status}
                  </span>
                </div>

                {test.notes && (
                  <div className="mb-4">
                    <p className="text-gray-600 text-sm font-semibold">Notes</p>
                    <p>{test.notes}</p>
                  </div>
                )}

                <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                  View Details
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
