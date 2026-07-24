'use client';

import { useState } from 'react';
import Image from 'next/image';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });
      if (result?.ok) {
        toast.success('Welcome back! 🎉');
        router.push('/admin');
      } else {
        toast.error('Invalid email or password');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: '#0d0d0c' }}>
      {/* Background grid */}
      <div className="fixed inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 overflow-hidden"
            style={{ background: 'rgba(212,175,55,0.1)', border: '2px solid rgba(212,175,55,0.3)' }}>
            <img
              src="/logo.png"
              alt="Logitrix Logo"
              className="w-12 h-12 object-contain"
            />
          </div>
          <h1 className="font-cinzel font-bold text-white text-2xl">LOGITRIX ADMIN</h1>
          <p className="font-rajdhani text-accent-dark text-sm mt-1">Secure Admin Panel</p>
        </div>

        {/* Login form */}
        <div className="glass rounded-2xl p-8" style={{ border: '1px solid rgba(212,175,55,0.2)', boxShadow: '0 0 60px rgba(0,0,0,0.5)' }}>
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="font-rajdhani text-[10px] tracking-widest text-accent-dark uppercase block mb-2">Email Address</label>
              <input
                type="email"
                className="input-gold"
                placeholder="admin@logitrix.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="font-rajdhani text-[10px] tracking-widest text-accent-dark uppercase block mb-2">Password</label>
              <input
                type="password"
                className="input-gold"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" disabled={loading} className="btn-gold w-full py-4 text-sm">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  Signing in...
                </span>
              ) : 'Sign In to Admin Panel'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gold-dark/10 text-center">
            <p className="font-rajdhani text-accent-dark text-xs">
              Protected by NextAuth.js · Logitrix Solutions
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
