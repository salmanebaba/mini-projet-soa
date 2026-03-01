'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import Navigation from '@/components/Navigation';
import { Calendar, FileText, Pill, DollarSign, Microscope, User, ArrowRight } from 'lucide-react';

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [patient, setPatient] = useState<any>(null);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [prescriptions, setPrescriptions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    const fetchData = async () => {
      try {
        const userData = JSON.parse(localStorage.getItem('user') || '{}');
        setUser(userData);

        if (userData.id) {
          const patientData = await api.patients.getById(userData.id);
          setPatient(patientData);

          const apptsData = await api.appointments.getByPatient(userData.id);
          setAppointments(apptsData.slice(0, 5)); // Show last 5

          const prescData = await api.prescriptions.getByPatient(userData.id);
          setPrescriptions(prescData.slice(0, 5)); // Show last 5
        }
      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router]);

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <Navigation currentPage="Dashboard" />

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Welcome back, {patient?.firstName || 'Patient'}!
          </h1>
          <p className="text-slate-400">Here's an overview of your health information</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-slate-600 transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-2">Upcoming Appointments</p>
                <p className="text-3xl font-bold text-white">{appointments.length}</p>
              </div>
              <Calendar className="text-blue-400" size={32} />
            </div>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-slate-600 transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-2">Active Prescriptions</p>
                <p className="text-3xl font-bold text-white">{prescriptions.length}</p>
              </div>
              <Pill className="text-green-400" size={32} />
            </div>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-slate-600 transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-2">Medical Records</p>
                <p className="text-3xl font-bold text-white">View</p>
              </div>
              <FileText className="text-purple-400" size={32} />
            </div>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-slate-600 transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-2">Lab Tests</p>
                <p className="text-3xl font-bold text-white">Check</p>
              </div>
              <Microscope className="text-red-400" size={32} />
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - 2/3 width */}
          <div className="lg:col-span-2 space-y-8">
            {/* Upcoming Appointments */}
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-white">Upcoming Appointments</h2>
                  <p className="text-sm text-slate-400 mt-1">Your scheduled appointments</p>
                </div>
                <Link
                  href="/appointments"
                  className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition font-semibold text-sm"
                >
                  View All <ArrowRight size={16} />
                </Link>
              </div>

              {appointments.length > 0 ? (
                <div className="space-y-4">
                  {appointments.map((apt: any) => (
                    <div
                      key={apt.id}
                      className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg border border-slate-600 hover:border-blue-500 transition"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                          <Calendar className="text-blue-400" size={24} />
                        </div>
                        <div>
                          <p className="font-semibold text-white">Doctor Appointment</p>
                          <p className="text-sm text-slate-400">{new Date(apt.appointmentDate).toLocaleString()}</p>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-500/20 text-green-400">
                        {apt.status}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-slate-400 mb-4">No appointments scheduled</p>
                  <Link
                    href="/appointments"
                    className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition"
                  >
                    Book an Appointment
                  </Link>
                </div>
              )}
            </div>

            {/* Active Prescriptions */}
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-white">Active Prescriptions</h2>
                  <p className="text-sm text-slate-400 mt-1">Your current medications</p>
                </div>
                <Link
                  href="/prescriptions"
                  className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition font-semibold text-sm"
                >
                  View All <ArrowRight size={16} />
                </Link>
              </div>

              {prescriptions.length > 0 ? (
                <div className="space-y-4">
                  {prescriptions.map((presc: any) => (
                    <div
                      key={presc.id}
                      className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg border border-slate-600 hover:border-green-500 transition"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                          <Pill className="text-green-400" size={24} />
                        </div>
                        <div>
                          <p className="font-semibold text-white">Prescription #{presc.id}</p>
                          <p className="text-sm text-slate-400">Refills left: {presc.refillsRemaining || 0}</p>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-500/20 text-green-400">
                        {presc.status}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-slate-400 py-8">No active prescriptions</p>
              )}
            </div>
          </div>

          {/* Right Column - 1/3 width */}
          <div className="space-y-8">
            {/* Patient Information Card */}
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <User className="text-blue-400" size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Patient Info</h2>
                  <p className="text-xs text-slate-400">Your profile</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-slate-400 text-xs uppercase tracking-wider">Full Name</p>
                  <p className="text-white font-semibold">
                    {patient?.firstName} {patient?.lastName}
                  </p>
                </div>
                <div>
                  <p className="text-slate-400 text-xs uppercase tracking-wider">Blood Type</p>
                  <p className="text-white font-semibold">{patient?.bloodType || 'Not specified'}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-xs uppercase tracking-wider">Phone</p>
                  <p className="text-white font-semibold">{patient?.phone || 'Not provided'}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-xs uppercase tracking-wider">City</p>
                  <p className="text-white font-semibold">{patient?.city || 'Not provided'}</p>
                </div>
              </div>

              <Link
                href="/profile"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition text-center block"
              >
                Edit Profile
              </Link>
            </div>

            {/* Quick Links Card */}
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <h2 className="text-xl font-bold text-white mb-4">Quick Links</h2>
              <div className="space-y-3">
                <Link
                  href="/medical-records"
                  className="flex items-center justify-between p-3 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-white transition"
                >
                  <span className="font-medium">Medical Records</span>
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/lab-tests"
                  className="flex items-center justify-between p-3 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-white transition"
                >
                  <span className="font-medium">Lab Tests</span>
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/billing"
                  className="flex items-center justify-between p-3 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-white transition"
                >
                  <span className="font-medium">Billing</span>
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/appointments"
                  className="flex items-center justify-between p-3 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 transition font-semibold"
                >
                  <span>Book Appointment</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
