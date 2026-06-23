'use client';

import { AppLayout } from '@/components/AppLayout';
import { db } from '@/lib/firebase';
import { collection, query, orderBy, where, onSnapshot } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { AlertTriangle, MapPin, Search } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface Alert {
  id: string;
  content: string;
  authorId: string;
  authorName: string;
  authorPhoto: string;
  type: string;
  createdAt: string;
}

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    const q = query(
      collection(db, 'posts'),
      where('type', '==', 'alert'),
      orderBy('createdAt', 'desc')
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetched = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Alert[];
      setAlerts(fetched);
    });

    return () => unsubscribe();
  }, []);

  return (
    <AppLayout>
      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-red-500" />
            Community Alerts
          </h1>
          <p className="text-sm text-slate-500 mt-1">Important updates and urgent notices from your neighbours.</p>
        </div>
        <button className="bg-red-600 text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-red-700 transition-colors w-full sm:w-auto">
          Post an Alert
        </button>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => (
          <div key={alert.id} className="bg-red-50 p-4 rounded-xl border border-red-200">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <span className="font-semibold text-red-900">Urgent Notice</span>
              </div>
              <span className="text-xs text-red-500 font-medium">
                {formatDistanceToNow(new Date(alert.createdAt), { addSuffix: true })}
              </span>
            </div>
            <p className="text-red-800 text-sm mb-4 leading-relaxed">{alert.content}</p>
            <div className="flex items-center gap-2 mt-auto pt-3 border-t border-red-100">
              <img src={alert.authorPhoto} alt={alert.authorName} className="w-6 h-6 rounded-full" />
              <span className="text-xs font-medium text-red-700">Posted by {alert.authorName}</span>
            </div>
          </div>
        ))}

        {alerts.length === 0 && (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
            <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-3">
              <AlertTriangle className="w-6 h-6 text-green-500" />
            </div>
            <h3 className="font-medium text-slate-900 mb-1">All clear</h3>
            <p className="text-sm text-slate-500">There are no active community alerts at this time.</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
