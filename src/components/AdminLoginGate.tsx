"use client";

import React, { useEffect, useState } from "react";
import { API_BASE_URL, getAccessToken, setAccessToken } from "@/lib/api";

export function AdminLoginGate({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const sync = () => {
      setAuthenticated(Boolean(getAccessToken()));
      setReady(true);
    };
    sync();
    window.addEventListener("w4w-auth-changed", sync);
    return () => window.removeEventListener("w4w-auth-changed", sync);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(json?.message || "Invalid credentials");
      }
      const token =
        json?.data?.accessToken || json?.accessToken || json?.data?.token;
      const role = json?.data?.user?.role || json?.user?.role;
      if (role && role.toLowerCase() !== "admin") {
        throw new Error("Admin access only.");
      }
      if (!token) {
        throw new Error("Access token missing in login response");
      }
      setAccessToken(token);
      setAuthenticated(true);
    } catch (err: any) {
      setError(err?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  if (!ready) return null;

  if (authenticated) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-sm bg-white border border-slate-200 rounded-xl shadow-sm p-6">
        <h1 className="text-lg font-semibold text-slate-900">Admin Login</h1>
        <p className="text-sm text-slate-500 mt-1">
          Sign in with your Agency OS admin account to manage invoices and
          quotations.
        </p>

        <form onSubmit={handleLogin} className="mt-5 space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
              placeholder="admin@words4web.com"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-md px-2.5 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-purple-700 hover:bg-purple-800 disabled:opacity-60 text-white text-sm font-medium py-2 transition-colors">
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
