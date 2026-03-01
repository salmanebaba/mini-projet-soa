"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import api from "@/lib/api";
import { ArrowLeft, Plus, Upload, FileText, Trash2 } from "lucide-react";

interface MedicalRecord {
    id: number;
    chiefComplaint: string;
    diagnosis: string;
    treatmentPlan: string;
    medications: string;
    createdAt: string;
    doctorId: number;
    confidential: boolean;
}

interface FileUpload {
    name: string;
    size: string;
    date: string;
    type: string;
}

export default function MedicalRecords() {
    const router = useRouter();
    const [records, setRecords] = useState<MedicalRecord[]>([]);
    const [files, setFiles] = useState<FileUpload[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("records");
    const [showNewRecord, setShowNewRecord] = useState(false);
    const [newRecord, setNewRecord] = useState({
        chiefComplaint: "",
        diagnosis: "",
        treatmentPlan: "",
        medications: "",
        doctorId: 1,
        confidential: false
    });

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            router.push("/login");
            return;
        }
        loadRecords();
    }, [router]);

    const loadRecords = async () => {
        try {
            const token = localStorage.getItem("token");
            const user = JSON.parse(localStorage.getItem("user") || "{}");
            
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8084'}/api/medical-records/patient/${user.id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (response.ok) {
                const data = await response.json();
                setRecords(Array.isArray(data) ? data : []);
            }

            // Load sample files
            setFiles([
                { name: "Blood-Test-Results.pdf", size: "2.5 MB", date: "2026-02-20", type: "Lab Results" },
                { name: "MRI-Scan-Report.pdf", size: "8.3 MB", date: "2026-02-15", type: "Imaging" },
                { name: "Vaccination-Record.pdf", size: "0.8 MB", date: "2026-02-10", type: "Vaccination" }
            ]);
        } catch (err) {
            console.error("Failed to load records:", err);
            setRecords([]);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateRecord = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const user = JSON.parse(localStorage.getItem("user") || "{}");
            
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8084'}/api/medical-records`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    ...newRecord,
                    patientId: user.id
                })
            });

            if (response.ok) {
                setShowNewRecord(false);
                setNewRecord({
                    chiefComplaint: "",
                    diagnosis: "",
                    treatmentPlan: "",
                    medications: "",
                    doctorId: 1,
                    confidential: false
                });
                loadRecords();
            }
        } catch (err) {
            console.error("Failed to create record:", err);
        }
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const newFile: FileUpload = {
            name: file.name,
            size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
            date: new Date().toISOString().split('T')[0],
            type: file.type.includes('pdf') ? 'Document' : 'File'
        };
        
        setFiles(prev => [newFile, ...prev]);
    };

    if (loading) {
        return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
            {/* Header */}
            <header className="bg-slate-900/80 backdrop-blur border-b border-slate-700 sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-4">
                    <Link href="/dashboard" className="text-slate-400 hover:text-white">
                        <ArrowLeft size={24} />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-white">Medical Records</h1>
                        <p className="text-sm text-slate-400">Your complete medical history</p>
                    </div>
                </div>
            </header>

            {/* Tabs */}
            <div className="border-b border-slate-700 bg-slate-800/50">
                <div className="max-w-7xl mx-auto px-6 flex gap-6">
                    {[
                        { id: "records", label: "📋 Records", count: records.length },
                        { id: "files", label: "📁 Documents", count: files.length }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-4 py-3 border-b-2 transition font-medium text-sm ${
                                activeTab === tab.id
                                    ? "border-blue-500 text-blue-400"
                                    : "border-transparent text-slate-400 hover:text-white"
                            }`}
                        >
                            {tab.label} {tab.count > 0 && <span className="ml-2 bg-blue-500/20 px-2 py-0.5 rounded text-xs">{tab.count}</span>}
                        </button>
                    ))}
                </div>
            </div>

            {/* Content */}
            <main className="max-w-7xl mx-auto px-6 py-8">
                {activeTab === "records" && (
                    <div>
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-white">Medical Records</h2>
                            <button
                                onClick={() => setShowNewRecord(!showNewRecord)}
                                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center gap-2 transition"
                            >
                                <Plus size={20} /> New Record
                            </button>
                        </div>

                        {showNewRecord && (
                            <form onSubmit={handleCreateRecord} className="bg-slate-800 border border-slate-700 rounded-lg p-6 mb-6">
                                <h3 className="text-lg font-bold text-white mb-4">Create Medical Record</h3>
                                
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-slate-300 text-sm font-semibold mb-2">Chief Complaint</label>
                                        <input
                                            type="text"
                                            value={newRecord.chiefComplaint}
                                            onChange={(e) => setNewRecord(prev => ({ ...prev, chiefComplaint: e.target.value }))}
                                            className="w-full bg-slate-700 border border-slate-600 rounded px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                                            placeholder="What brings you in today?"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-slate-300 text-sm font-semibold mb-2">Diagnosis</label>
                                        <textarea
                                            value={newRecord.diagnosis}
                                            onChange={(e) => setNewRecord(prev => ({ ...prev, diagnosis: e.target.value }))}
                                            className="w-full bg-slate-700 border border-slate-600 rounded px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                                            placeholder="Doctor's diagnosis"
                                            rows={3}
                                            required
                                        ></textarea>
                                    </div>

                                    <div>
                                        <label className="block text-slate-300 text-sm font-semibold mb-2">Treatment Plan</label>
                                        <textarea
                                            value={newRecord.treatmentPlan}
                                            onChange={(e) => setNewRecord(prev => ({ ...prev, treatmentPlan: e.target.value }))}
                                            className="w-full bg-slate-700 border border-slate-600 rounded px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                                            placeholder="Recommended treatment plan"
                                            rows={3}
                                            required
                                        ></textarea>
                                    </div>

                                    <div>
                                        <label className="block text-slate-300 text-sm font-semibold mb-2">Medications</label>
                                        <textarea
                                            value={newRecord.medications}
                                            onChange={(e) => setNewRecord(prev => ({ ...prev, medications: e.target.value }))}
                                            className="w-full bg-slate-700 border border-slate-600 rounded px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                                            placeholder="Prescribed medications"
                                            rows={2}
                                            required
                                        ></textarea>
                                    </div>

                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={newRecord.confidential}
                                            onChange={(e) => setNewRecord(prev => ({ ...prev, confidential: e.target.checked }))}
                                            className="w-4 h-4"
                                        />
                                        <span className="text-slate-300 text-sm">Mark as confidential</span>
                                    </label>

                                    <div className="flex gap-2 pt-4">
                                        <button
                                            type="submit"
                                            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition"
                                        >
                                            Save Record
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setShowNewRecord(false)}
                                            className="bg-slate-700 hover:bg-slate-600 text-white font-semibold py-2 px-6 rounded-lg transition"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            </form>
                        )}

                        {records.length > 0 ? (
                            <div className="space-y-4">
                                {records.map((record) => (
                                    <div key={record.id} className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-slate-600 transition">
                                        <div className="flex items-start justify-between mb-3">
                                            <div>
                                                <h3 className="text-lg font-bold text-white">{record.chiefComplaint}</h3>
                                                <p className="text-xs text-slate-400">{new Date(record.createdAt).toLocaleDateString()}</p>
                                            </div>
                                            {record.confidential && <span className="bg-red-500/20 text-red-300 text-xs px-2 py-1 rounded">Confidential</span>}
                                        </div>
                                        <div className="space-y-2 text-slate-300 text-sm">
                                            <div>
                                                <p className="text-slate-400 font-semibold">Diagnosis:</p>
                                                <p>{record.diagnosis}</p>
                                            </div>
                                            <div>
                                                <p className="text-slate-400 font-semibold">Treatment:</p>
                                                <p>{record.treatmentPlan}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-slate-800 border border-slate-700 rounded-lg p-12 text-center">
                                <FileText className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                                <p className="text-slate-400">No medical records found</p>
                                <p className="text-slate-500 text-sm mt-1">Create your first record by clicking the button above</p>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === "files" && (
                    <div>
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-white">Medical Documents</h2>
                            <label className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center gap-2 transition cursor-pointer">
                                <Upload size={20} /> Upload File
                                <input type="file" onChange={handleFileUpload} className="hidden" accept=".pdf,.doc,.docx,.jpg,.png" />
                            </label>
                        </div>

                        {files.length > 0 ? (
                            <div className="space-y-3">
                                {files.map((file, idx) => (
                                    <div key={idx} className="bg-slate-800 border border-slate-700 rounded-lg p-4 flex items-center justify-between hover:border-slate-600 transition">
                                        <div className="flex items-center gap-4 flex-1">
                                            <div className="w-12 h-12 bg-blue-500/20 rounded flex items-center justify-center">
                                                <FileText className="text-blue-400" size={24} />
                                            </div>
                                            <div className="flex-1">
                                                <p className="font-semibold text-white">{file.name}</p>
                                                <p className="text-xs text-slate-400">{file.type} • {file.size} • {file.date}</p>
                                            </div>
                                        </div>
                                        <button className="text-slate-400 hover:text-red-400 transition">
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-slate-800 border border-slate-700 rounded-lg p-12 text-center">
                                <Upload className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                                <p className="text-slate-400">No documents uploaded</p>
                                <p className="text-slate-500 text-sm mt-1">Upload medical documents like lab results, scans, and test reports</p>
                            </div>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
}
