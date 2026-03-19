"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      
      if (data.success) {
        window.location.href = "/admin"; // Force full reload to update middleware state properly
      } else {
        setError(data.error || "Invalid credentials");
      }
    } catch {
      setError("An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1C1C1A] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#B8975A]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-10">
          <Link href="/" className="inline-block hover:opacity-80 transition-opacity">
            <h1 className="font-['Cormorant_Garamond'] text-4xl text-white tracking-widest uppercase mb-2">
              Aravela
            </h1>
          </Link>
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#B8975A]">
            Admin Portal
          </p>
        </div>

        <div className="bg-[#242422] border border-white/10 p-8 rounded-2xl shadow-2xl">
          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded text-center">
                {error}
              </div>
            )}
            
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-white/50 mb-2 font-medium">
                Username
              </label>
              <input
                required
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 bg-[#1C1C1A] border border-white/10 text-[13px] text-white focus:outline-none focus:border-[#B8975A] transition-colors duration-200 rounded"
                placeholder="admin"
              />
            </div>
            
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-white/50 mb-2 font-medium">
                Password
              </label>
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-[#1C1C1A] border border-white/10 text-[13px] text-white focus:outline-none focus:border-[#B8975A] transition-colors duration-200 rounded"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#B8975A] text-white text-[11px] tracking-[0.25em] uppercase py-4 hover:bg-[#9A7D4A] transition-colors duration-300 font-medium rounded mt-4 disabled:opacity-50"
            >
              {loading ? "Authenticating..." : "Sign In"}
            </button>
          </form>
        </div>

        <div className="text-center mt-8">
          <p className="text-[10px] text-white/30 tracking-widest uppercase">
            For demo purposes use: admin / admin123
          </p>
        </div>
      </div>
    </div>
  );
}
