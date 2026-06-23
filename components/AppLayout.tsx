'use client';

import { useAuth } from '@/lib/auth-context';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { Home, ShoppingBag, Users, Bell, MessageSquare, Search, LogOut, Wrench, User } from 'lucide-react';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';

const NAV_ITEMS = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Marketplace', href: '/marketplace', icon: ShoppingBag },
  { name: 'Groups', href: '/groups', icon: Users },
  { name: 'Services', href: '/services', icon: Wrench },
  { name: 'Alerts', href: '/alerts', icon: Bell },
  { name: 'Messages', href: '/messages', icon: MessageSquare },
  { name: 'Profile', href: '/profile', icon: User },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, profile, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 bg-white border-r border-slate-200 flex-col fixed inset-y-0 z-10">
        <div className="p-4 border-b border-slate-200 flex items-center gap-2 text-green-600">
          <Home className="w-8 h-8 text-blue-400" />
          <span className="text-xl font-bold">NextHome</span>
        </div>
        
        <div className="p-4">
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg mb-6">
            <img src={profile?.photoURL} alt={profile?.name} className="w-10 h-10 rounded-full" />
            <div>
              <div className="font-medium text-sm text-slate-900">{profile?.name}</div>
              <div className="text-xs text-slate-500 truncate w-32">{profile?.email}</div>
            </div>
          </div>

          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <button
                  key={item.name}
                  onClick={() => router.push(item.href)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive ? 'bg-green-50 text-green-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-green-600' : 'text-slate-400'}`} />
                  {item.name}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto p-4 border-t border-slate-200">
          <button
            onClick={() => signOut(auth)}
            className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden bg-white border-b border-slate-200 sticky top-0 z-20 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-green-600">
          <Home className="w-6 h-6 text-blue-400" />
          <span className="text-lg font-bold">NextHome</span>
        </div>
        <div className="flex items-center gap-3">
          <Search className="w-5 h-5 text-slate-500" />
          <img src={profile?.photoURL} alt="Profile" className="w-8 h-8 rounded-full" />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 pb-20 md:pb-0">
        <div className="max-w-3xl mx-auto p-4 md:p-8">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden bg-white border-t border-slate-200 fixed bottom-0 inset-x-0 z-20 flex justify-around p-2 pb-safe">
        {NAV_ITEMS.slice(0, 5).map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <button
              key={item.name}
              onClick={() => router.push(item.href)}
              className={`flex flex-col items-center p-2 rounded-lg ${
                isActive ? 'text-green-600' : 'text-slate-500'
              }`}
            >
              <Icon className="w-6 h-6 mb-1" />
              <span className="text-[10px] font-medium">{item.name}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
