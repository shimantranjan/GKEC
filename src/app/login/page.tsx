'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, User, AlertCircle, BookOpen } from 'lucide-react';
import { api, getToken, setToken } from '@/lib/api';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // If already logged in, redirect to admin
  useEffect(() => {
    if (getToken()) {
      router.push('/admin');
    }
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    
    if (!username || !password) {
      setErrorMsg('Please enter both username and password.');
      return;
    }

    setLoading(true);
    try {
      const response = await api.login(username, password);
      setToken(response.access_token);
      router.push('/admin');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Incorrect username or password.';
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-surface min-h-full flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      
      {/* Brand logo header */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-4">
        <div className="bg-blue-50 p-3.5 rounded-2xl text-secondary border border-blue-100 inline-flex items-center justify-center shadow-sm">
          <BookOpen className="h-8 w-8" />
        </div>
        <h2 className="text-3xl font-bold font-heading text-brand-text">
          Gyan Kunj Admin Portal
        </h2>
        <p className="text-muted font-body text-sm">
          Please log in to manage registrations and institute notices.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-card py-8 px-4 shadow-xl rounded-2xl border border-border sm:px-10">
          
          {errorMsg && (
            <div className="mb-6 bg-rose-50 border border-rose-100 text-rose-800 p-4 rounded-xl flex items-start space-x-3 text-sm font-body animate-fadeIn">
              <AlertCircle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Username */}
            <div className="flex flex-col space-y-1.5">
              <label htmlFor="username" className="text-xs font-bold text-brand-text font-heading">
                Username
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-muted">
                  <User className="h-4 w-4" />
                </span>
                <input
                  id="username"
                  name="username"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-3.5 text-sm font-body text-brand-text focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col space-y-1.5">
              <label htmlFor="password" className="text-xs font-bold text-brand-text font-heading">
                Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-muted">
                  <Lock className="h-4 w-4" />
                </span>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-3.5 text-sm font-body text-brand-text focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-secondary hover:bg-secondary/90 disabled:bg-muted/30 disabled:text-muted/60 text-white font-bold font-body py-3.5 px-4 rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 min-h-[48px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary cursor-pointer"
            >
              <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
            </button>
          </form>

          {/* Helper details */}
          <div className="mt-6 border-t border-border pt-6 text-center text-xs text-muted font-body">
            <span>Authentication secured with industry standard JWT tokens.</span>
          </div>

        </div>
      </div>

    </div>
  );
}
