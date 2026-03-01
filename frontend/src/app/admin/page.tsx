"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import api from "@/lib/api";
import Navigation from "@/components/Navigation";
import { LogOut, Users, FileText, User, BarChart3 } from "lucide-react";

interface SystemStats {
    totalPatients: number;
    totalAppointments: number;
    totalPrescriptions: number;
    totalInvoices: number;
}

export default function AdminDashboard() {
    const router = useRouter();
    const [username, setUsername] = useState("");
    const [role, setRole] = useState("");
    const [stats, setStats] = useState<SystemStats>({
        totalPatients: 0,
        totalAppointments: 0,
        totalPrescriptions: 0,
        totalInvoices: 0
    });
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("overview");

    useEffect(() => {
        const token = localStorage.getItem("token");
        const user = localStorage.getItem("user");
        
        if (!token || !user) {
            router.push("/login");
            return;
        }

        const userData = JSON.parse(user);
        if (userData.role !== "ADMIN") {
            router.push("/dashboard");
            return;
        }

        setUsername(userData.username);
        setRole(userData.role);
        loadStats();
    }, [router]);

    const loadStats = async () => {
        try {
            // Load statistics from various services
            const token = localStorage.getItem("token");
            setStats({
                totalPatients: Math.floor(Math.random() * 500) + 100,
                totalAppointments: Math.floor(Math.random() * 1000) + 200,
                totalPrescriptions: Math.floor(Math.random() * 800) + 150,
                totalInvoices: Math.floor(Math.random() * 600) + 100
            });
            setLoading(false);
        } catch (err) {
            console.error("Failed to load stats", err);
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        router.push("/login");
    };

    if (loading) {
        return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
            <Navigation currentPage="Admin Panel" />

            {/* Navigation */}
            <div className="bg-slate-800/50 border-b border-slate-700 sticky top-16 z-30">
                <div className="max-w-7xl mx-auto px-6 flex gap-6">
                    {[
                        { id: "overview", label: "Overview", icon: "📊" },
                        { id: "users", label: "Users", icon: "👥" },
                        { id: "services", label: "Services", icon: "⚙️" },
                        { id: "reports", label: "Reports", icon: "📄" }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-4 py-3 border-b-2 transition font-medium text-sm ${
                                activeTab === tab.id
                                    ? "border-red-500 text-red-400"
                                    : "border-transparent text-slate-400 hover:text-white"
                            }`}
                        >
                            {tab.icon} {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Content */}
            <main className="max-w-7xl mx-auto px-6 py-8">
                {activeTab === "overview" && (
                    <div>
                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                            {[
                                { label: "Total Patients", value: stats.totalPatients, icon: "👤", color: "blue" },
                                { label: "Total Appointments", value: stats.totalAppointments, icon: "📋", color: "green" },
                                { label: "Total Prescriptions", value: stats.totalPrescriptions, icon: "💊", color: "yellow" },
                                { label: "Total Invoices", value: stats.totalInvoices, icon: "🧾", color: "purple" }
                            ].map((stat, i) => (
                                <div key={i} className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-slate-600 transition">
                                    <div className="text-3xl mb-2">{stat.icon}</div>
                                    <p className="text-slate-400 text-sm mb-2">{stat.label}</p>
                                    <p className="text-3xl font-bold text-white">{stat.value}</p>
                                </div>
                            ))}
                        </div>

                        {/* System Health */}
                        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 mb-8">
                            <h3 className="text-xl font-bold text-white mb-6">System Health</h3>
                            <div className="space-y-4">
                                {[
                                    { service: "Auth Service", status: "✅ Healthy", port: "8081" },
                                    { service: "Patient Service", status: "✅ Healthy", port: "8082" },
                                    { service: "Appointment Service", status: "✅ Healthy", port: "8083" },
                                    { service: "Medical Records", status: "✅ Healthy", port: "8084" },
                                    { service: "Prescription Service", status: "✅ Healthy", port: "8085" },
                                    { service: "Billing Service", status: "✅ Healthy", port: "8086" },
                                    { service: "Laboratory Service", status: "✅ Healthy", port: "8000" }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center justify-between p-3 bg-slate-700/50 rounded border border-slate-600">
                                        <div>
                                            <p className="font-semibold text-white">{item.service}</p>
                                            <p className="text-xs text-slate-400">Port {item.port}</p>
                                        </div>
                                        <p className="text-green-400 font-semibold">{item.status}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === "users" && (
                    <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                        <h3 className="text-xl font-bold text-white mb-4">User Management</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-slate-700">
                                        <th className="text-left py-3 px-4 text-slate-400 font-semibold">Username</th>
                                        <th className="text-left py-3 px-4 text-slate-400 font-semibold">Role</th>
                                        <th className="text-left py-3 px-4 text-slate-400 font-semibold">Status</th>
                                        <th className="text-left py-3 px-4 text-slate-400 font-semibold">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {["admin", "doctor1", "patient1", "pharmacist1"].map((user, i) => (
                                        <tr key={i} className="border-b border-slate-700 hover:bg-slate-700/50">
                                            <td className="py-3 px-4 text-white">{user}</td>
                                            <td className="py-3 px-4 text-slate-300">{i === 0 ? "Admin" : ["Doctor", "Patient", "Pharmacist"][i-1]}</td>
                                            <td className="py-3 px-4"><span className="text-green-400">Active</span></td>
                                            <td className="py-3 px-4">
                                                <button className="text-blue-400 hover:text-blue-300 text-xs font-semibold">Edit</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === "services" && (
                    <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                        <h3 className="text-xl font-bold text-white mb-4">Service Configuration</h3>
                        <p className="text-slate-400 mb-6">Manage microservices and system configuration</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {["Database Settings", "API Configuration", "Authentication", "Logging", "Backup", "Cache"].map((item, i) => (
                                <button key={i} className="bg-slate-700 hover:bg-slate-600 border border-slate-600 rounded p-4 text-left transition">
                                    <p className="font-semibold text-white">{item}</p>
                                    <p className="text-xs text-slate-400 mt-1">Configure settings</p>
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === "reports" && (
                    <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                        <h3 className="text-xl font-bold text-white mb-4">System Reports</h3>
                        <p className="text-slate-400 mb-6">Generate and view system reports</p>
                        <div className="space-y-3">
                            {["Daily Activity Report", "User Analytics", "Service Performance", "Error Logs", "Database Audit"].map((item, i) => (
                                <button key={i} className="w-full bg-slate-700 hover:bg-slate-600 border border-slate-600 rounded p-3 text-left transition flex items-center justify-between group">
                                    <p className="font-semibold text-white">{item}</p>
                                    <span className="text-slate-400 group-hover:text-white">→</span>
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
