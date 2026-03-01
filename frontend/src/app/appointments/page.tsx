'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';
import { Calendar, Plus, Clock, User, X, Check } from 'lucide-react';

interface Appointment {
    id: number;
    appointmentDate: string;
    durationMinutes: number;
    reasonForVisit: string;
    status: string;
    practitionerId: number;
}

export default function Appointments() {
  const router = useRouter();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [showBooking, setShowBooking] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedTime, setSelectedTime] = useState('10:00');
  const [reason, setReason] = useState('');
  const [duration, setDuration] = useState('30');
  const [doctor, setDoctor] = useState('1');
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }
    fetchAppointments();
  }, [router]);

  const fetchAppointments = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      if (user.id) {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8083'}/api/appointments/patient/${user.id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        if (response.ok) {
          const data = await response.json();
          setAppointments(Array.isArray(data) ? data : []);
        }
      }
    } catch (err) {
      console.error('Error fetching appointments:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleBookAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingLoading(true);

    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      const appointmentDateTime = `${selectedDate}T${selectedTime}:00`;

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8083'}/api/appointments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          patientId: user.id,
          practitionerId: parseInt(doctor),
          appointmentDate: appointmentDateTime,
          durationMinutes: parseInt(duration),
          reasonForVisit: reason,
          status: 'SCHEDULED'
        })
      });

      if (response.ok) {
        setShowBooking(false);
        setReason('');
        fetchAppointments();
        alert('Appointment booked successfully!');
      } else {
        alert('Failed to book appointment. Please try again.');
      }
    } catch (err) {
      console.error('Error booking appointment:', err);
      alert('Error booking appointment');
    } finally {
      setBookingLoading(false);
    }
  };

  const handleCancel = async (id: number) => {
    if (confirm('Are you sure you want to cancel this appointment?')) {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8083'}/api/appointments/${id}/cancel`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({ cancellationReason: 'Cancelled by patient' })
          }
        );

        if (response.ok) {
          fetchAppointments();
          alert('Appointment cancelled successfully');
        }
      } catch (err) {
        console.error('Error cancelling appointment:', err);
        alert('Failed to cancel appointment');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Header */}
      <header className="bg-slate-900/80 backdrop-blur border-b border-slate-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Calendar className="text-blue-400" size={28} />
            <div>
              <h1 className="text-2xl font-bold text-white">Appointments</h1>
              <p className="text-sm text-slate-400">Schedule and manage your appointments</p>
            </div>
          </div>
          <button
            onClick={() => setShowBooking(!showBooking)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center gap-2 transition"
          >
            <Plus size={20} /> Book Appointment
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Booking Form */}
        {showBooking && (
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-white">Book New Appointment</h2>
              <button onClick={() => setShowBooking(false)} className="text-slate-400 hover:text-white">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleBookAppointment} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 text-sm font-semibold mb-2">Date</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full bg-slate-700 border border-slate-600 rounded px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-slate-300 text-sm font-semibold mb-2">Time</label>
                  <input
                    type="time"
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full bg-slate-700 border border-slate-600 rounded px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-slate-300 text-sm font-semibold mb-2">Doctor</label>
                  <select
                    value={doctor}
                    onChange={(e) => setDoctor(e.target.value)}
                    className="w-full bg-slate-700 border border-slate-600 rounded px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                    required
                  >
                    <option value="1">Dr. Smith (General)</option>
                    <option value="2">Dr. Johnson (Cardiology)</option>
                    <option value="3">Dr. Williams (Pediatrics)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 text-sm font-semibold mb-2">Duration</label>
                  <select
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full bg-slate-700 border border-slate-600 rounded px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                    required
                  >
                    <option value="15">15 minutes</option>
                    <option value="30">30 minutes</option>
                    <option value="45">45 minutes</option>
                    <option value="60">1 hour</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 text-sm font-semibold mb-2">Reason for Visit</label>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full bg-slate-700 border border-slate-600 rounded px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  placeholder="Describe your symptoms or reason for the visit"
                  rows={3}
                  required
                ></textarea>
              </div>

              <div className="flex gap-2 pt-4">
                <button
                  type="submit"
                  disabled={bookingLoading}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition disabled:opacity-50 flex items-center gap-2"
                >
                  <Check size={20} /> {bookingLoading ? 'Booking...' : 'Confirm Booking'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowBooking(false)}
                  className="bg-slate-700 hover:bg-slate-600 text-white font-semibold py-2 px-6 rounded-lg transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Appointments List */}
        <div>
          <h2 className="text-xl font-bold text-white mb-6">Your Appointments</h2>

          {loading ? (
            <div className="text-center py-12 text-slate-400">Loading appointments...</div>
          ) : appointments.length === 0 ? (
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-12 text-center">
              <Calendar className="w-12 h-12 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400 text-lg">No appointments scheduled yet</p>
              <p className="text-slate-500 text-sm mt-2">Click the button above to book your first appointment</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {appointments.map((apt) => (
                <div key={apt.id} className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden hover:border-slate-600 transition">
                  <div className="flex items-center">
                    <div className="bg-blue-600/20 border-r border-slate-700 px-6 py-6 flex flex-col items-center justify-center w-24">
                      <Clock className="text-blue-400 mb-2" size={24} />
                      <p className="text-xs text-slate-400">Booked</p>
                    </div>
                    <div className="flex-1 px-6 py-6">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-lg font-bold text-white">{apt.reasonForVisit || 'Doctor Appointment'}</h3>
                          <p className="text-slate-400 text-sm">{new Date(apt.appointmentDate).toLocaleString()}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
                          apt.status === 'SCHEDULED' ? 'bg-green-500/20 text-green-300' :
                          apt.status === 'CANCELLED' ? 'bg-red-500/20 text-red-300' :
                          apt.status === 'COMPLETED' ? 'bg-blue-500/20 text-blue-300' :
                          'bg-yellow-500/20 text-yellow-300'
                        }`}>
                          {apt.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-6 text-slate-400 text-sm">
                        <span>⏱️ {apt.durationMinutes} min</span>
                        <span>👨‍⚕️ Doctor #{apt.practitionerId}</span>
                      </div>
                    </div>
                    {apt.status === 'SCHEDULED' && (
                      <div className="px-6 py-6 flex gap-2">
                        <button
                          onClick={() => handleCancel(apt.id)}
                          className="bg-red-600/20 hover:bg-red-600 text-red-300 px-4 py-2 rounded-lg transition"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
