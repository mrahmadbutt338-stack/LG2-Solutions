'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { cn } from '../../lib/utils';

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: '📊', exact: true },
  { href: '/admin/leads', label: 'CRM Leads', icon: '📋' },
  { href: '/admin/projects', label: 'Projects', icon: '🚀' },
  { href: '/admin/blog', label: 'Blog CMS', icon: '✍️' },
  { href: '/admin/services', label: 'Services', icon: '🛠' },
  { href: '/admin/testimonials', label: 'Testimonials', icon: '⭐' },
  { href: '/admin/careers', label: 'Careers', icon: '💼' },
  { href: '/admin/analytics', label: 'Analytics', icon: '📈' },
  { href: '/admin/invoices', label: 'Invoices', icon: '🧾' },
  { href: '/admin/settings', label: 'Settings', icon: '⚙️' },
];

interface SidebarProps {
  user?: { name?: string; email?: string; role?: string };
}

export default function AdminSidebar({ user }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 flex flex-col"
      style={{ background: '#0a0a09', borderRight: '1px solid rgba(212,175,55,0.1)' }}>
      {/* Logo */}
      <div className="p-6 border-b border-gold-dark/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full flex items-center justify-center overflow-hidden"
            style={{ background: 'rgba(212,175,55,0.15)', border: '1px solid rgba(212,175,55,0.3)' }}>
            <img
              src="/logo.png"
              alt="Logitrix Logo"
              className="w-6 h-6 object-contain"
            />
          </div>
          <div>
            <p className="font-cinzel font-bold text-white text-sm">LOGITRIX</p>
            <p className="font-rajdhani text-[10px] text-accent-dark tracking-widest">ADMIN PANEL</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 overflow-y-auto space-y-1">
        {navItems.map((item) => {
          const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg font-rajdhani text-sm transition-all duration-200',
                isActive
                  ? 'text-black font-bold'
                  : 'text-accent-mid hover:text-white hover:bg-white/5'
              )}
              style={isActive ? { background: 'linear-gradient(135deg, #b8860b, #ffd700)' } : {}}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* User Info + Logout */}
      <div className="p-4 border-t border-gold-dark/10">
        <div className="glass rounded-lg p-3 mb-3" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
          <p className="font-cinzel text-white text-xs font-bold">{user?.name || 'Admin'}</p>
          <p className="font-rajdhani text-accent-dark text-xs">{user?.email}</p>
          <span className="tag-gold text-[10px] mt-1 inline-block">{user?.role || 'ADMIN'}</span>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: '/admin/login' })}
          className="w-full text-center text-xs font-rajdhani text-accent-dark hover:text-red-400 transition-colors py-2"
        >
          Sign Out
        </button>
        <Link href="/" className="block text-center text-xs font-rajdhani text-accent-dark hover:text-gold-light transition-colors mt-1">
          ← View Website
        </Link>
      </div>
    </aside>
  );
}
