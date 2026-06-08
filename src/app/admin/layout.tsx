'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { 
  BookOpen, 
  LayoutDashboard, 
  HelpCircle, 
  FileText, 
  Bell, 
  Award, 
  FileCheck, 
  Image as ImageIcon,
  LogOut,
  User,
  Menu,
  X
} from 'lucide-react';
import { api, removeToken, getToken } from '@/lib/api';

const menuItems = [
  { name: 'Overview', href: '/admin', icon: LayoutDashboard },
  { name: 'Admissions', href: '/admin/admissions', icon: FileCheck },
  { name: 'Enquiries', href: '/admin/enquiries', icon: HelpCircle },
  { name: 'Announcements', href: '/admin/notices', icon: Bell },
  { name: 'Results Upload', href: '/admin/results', icon: Award },
  { name: 'Study Notes', href: '/admin/notes', icon: FileText },
  { name: 'Gallery Upload', href: '/admin/gallery', icon: ImageIcon },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);
  const [adminUser, setAdminUser] = useState<string>('Admin');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    async function checkAuth() {
      const token = getToken();
      if (!token) {
        router.push('/login');
        return;
      }
      try {
        const user = await api.getProfile();
        setAdminUser(user.username);
        setAuthorized(true);
      } catch (err) {
        console.error('Session validation failed:', err);
        removeToken();
        router.push('/login');
      }
    }
    checkAuth();
  }, [router]);

  const handleLogout = () => {
    removeToken();
    router.push('/login');
  };

  if (!authorized) {
    return (
      <div className="min-h-full flex items-center justify-center bg-slate-50 font-body text-slate-500">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-secondary"></div>
          <span>Verifying secure admin session...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-slate-100 flex flex-col md:flex-row">
      
      {/* Mobile Top Header */}
      <div className="bg-primary text-white p-4 flex md:hidden justify-between items-center shadow-md">
        <Link href="/admin" className="flex items-center space-x-2">
          <BookOpen className="h-5 w-5 text-secondary" />
          <span className="font-bold font-heading text-sm">Gyan Kunj Admin</span>
        </Link>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-1 rounded bg-slate-800 text-white"
          aria-label="Toggle navigation menu"
        >
          {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`bg-primary text-slate-300 w-full md:w-64 shrink-0 shadow-xl flex flex-col justify-between transition-all duration-300 ${
        sidebarOpen ? 'block' : 'hidden md:flex'
      }`}>
        <div className="p-6">
          {/* Logo */}
          <Link href="/admin" className="hidden md:flex items-center space-x-3 text-white mb-10">
            <div className="bg-secondary p-2 rounded-lg text-white">
              <BookOpen className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold font-heading leading-none">
                Gyan Kunj
              </span>
              <span className="text-xxs text-secondary font-medium tracking-wider uppercase mt-0.5">
                Admin Dashboard
              </span>
            </div>
          </Link>

          {/* Links */}
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-semibold font-body transition-colors ${
                    isActive
                      ? 'text-white bg-secondary shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Profile / Logout */}
        <div className="p-6 border-t border-slate-800 space-y-4">
          <div className="flex items-center space-x-3">
            <div className="bg-slate-800 p-2 rounded-full text-slate-300">
              <User className="h-5 w-5" />
            </div>
            <div className="flex flex-col truncate">
              <span className="text-xs font-semibold text-white truncate leading-none capitalize">
                {adminUser}
              </span>
              <span className="text-xxs text-slate-500 font-body mt-0.5">Administrator</span>
            </div>
          </div>
          
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 bg-slate-800 hover:bg-rose-950/30 hover:text-rose-400 text-slate-400 font-semibold font-body text-xs py-2.5 rounded-lg border border-slate-700/50 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto max-w-7xl mx-auto w-full">
        {children}
      </main>

    </div>
  );
}
