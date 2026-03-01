"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Register() {
    const router = useRouter();
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("PATIENT");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        try {
            const response = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, email, password, role }),
            });

            if (response.ok) {
                const data = await response.json();
                localStorage.setItem("token", data.token);
                localStorage.setItem("username", data.username);
                localStorage.setItem("role", data.role);
                router.push("/");
            } else {
                const errText = await response.text();
                setError(errText || "Registration failed. Username may already exist.");
            }
        } catch (err) {
            setError("An error occurred during registration. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="logo auth-logo pulse-anim text-blue-400 text-4xl mb-6">
                    <i className="fa-solid fa-user-plus"></i>
                </div>
                <h2 className="text-3xl font-bold text-white mb-2">Create Account</h2>
                <p className="auth-subtitle text-gray-400">Join the MyHeart System</p>

                {error && (
                    <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg mb-6 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleRegister} className="auth-form space-y-4">
                    <div className="form-group">
                        <label className="text-gray-300 text-sm font-medium mb-1.5 block">Username</label>
                        <div className="input-wrapper relative">
                            <i className="fa-solid fa-user absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 z-10"></i>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                className="w-full bg-black/20 border border-white/10 rounded-xl py-2.5 pl-11 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                                placeholder="Choose a username"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="text-gray-300 text-sm font-medium mb-1.5 block">Email</label>
                        <div className="input-wrapper relative">
                            <i className="fa-solid fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 z-10"></i>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full bg-black/20 border border-white/10 rounded-xl py-2.5 pl-11 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                                placeholder="Enter your email"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="text-gray-300 text-sm font-medium mb-1.5 block">Password</label>
                        <div className="input-wrapper relative">
                            <i className="fa-solid fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 z-10"></i>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full bg-black/20 border border-white/10 rounded-xl py-2.5 pl-11 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                                placeholder="Create a password"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="text-gray-300 text-sm font-medium mb-1.5 block">Role</label>
                        <div className="input-wrapper relative">
                            <i className="fa-solid fa-users absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 z-10"></i>
                            <select
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                className="w-full bg-black/20 border border-white/10 rounded-xl py-2.5 pl-11 pr-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all appearance-none"
                            >
                                <option value="PATIENT" className="bg-gray-900">Patient</option>
                                <option value="DOCTOR" className="bg-gray-900">Doctor</option>
                                <option value="ADMIN" className="bg-gray-900">Admin</option>
                            </select>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-3 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-70 mt-6"
                    >
                        {isLoading ? (
                            <><i className="fa-solid fa-spinner animate-spin"></i> Creating...</>
                        ) : (
                            <>Sign Up <i className="fa-solid fa-arrow-right"></i></>
                        )}
                    </button>
                </form>

                <p className="mt-6 text-sm text-gray-400">
                    Already have an account?{" "}
                    <Link href="/login" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
}
