'use client';

import { AppLayout } from '@/components/AppLayout';
import { BarChart3, Users, ShieldAlert, DollarSign } from 'lucide-react';

export default function AdminDashboardPage() {
  return (
    <AppLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
        <p className="text-sm text-slate-500">Platform overview and management.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-medium text-slate-600">Total Users</h3>
          </div>
          <p className="text-2xl font-bold text-slate-900">1,248</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-green-50 text-green-600 rounded-lg">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h3 className="font-medium text-slate-600">Active Posts</h3>
          </div>
          <p className="text-2xl font-bold text-slate-900">8,432</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-red-50 text-red-600 rounded-lg">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h3 className="font-medium text-slate-600">Reports</h3>
          </div>
          <p className="text-2xl font-bold text-slate-900">12</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
              <DollarSign className="w-5 h-5" />
            </div>
            <h3 className="font-medium text-slate-600">Ad Revenue</h3>
          </div>
          <p className="text-2xl font-bold text-slate-900">$1,240</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50">
          <h3 className="font-semibold text-slate-900">Recent User Reports (AI Moderated)</h3>
        </div>
        <div className="p-4 text-center text-slate-500 py-12">
          No pending reports. The AI moderation system has resolved recent flags.
        </div>
      </div>
    </AppLayout>
  );
}
