'use client';

import { AppLayout } from '@/components/AppLayout';
import { db } from '@/lib/firebase';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { Star, MessageCircle, MapPin, Search } from 'lucide-react';

interface Service {
  id: string;
  title: string;
  category: string;
  description: string;
  providerId: string;
  providerName: string;
  rating: number;
  reviews: number;
  createdAt: string;
}

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const q = query(collection(db, 'services'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetched = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Service[];
      setServices(fetched);
    });

    return () => unsubscribe();
  }, []);

  const filteredServices = services.filter(service => 
    service.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    service.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Local Services</h1>
        <button className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-green-700 transition-colors w-full sm:w-auto">
          List a Service
        </button>
      </div>

      <div className="mb-6 relative">
        <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
        <input
          type="text"
          placeholder="Search for plumbers, tutors, mechanics..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 shadow-sm"
        />
      </div>

      <div className="space-y-4">
        {filteredServices.map((service) => (
          <div key={service.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-lg text-slate-900">{service.title}</h3>
                  <p className="text-green-600 text-sm font-medium mb-2">{service.category}</p>
                </div>
                <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2 py-1 rounded-md text-sm font-bold">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                  {service.rating} <span className="text-amber-600 font-normal text-xs ml-1">({service.reviews})</span>
                </div>
              </div>
              <p className="text-slate-600 text-sm mb-4 line-clamp-2">{service.description}</p>
              <div className="flex flex-wrap gap-4 text-xs text-slate-500">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  Serves your neighbourhood
                </div>
                <div className="flex items-center gap-1">
                  Provider: <span className="font-medium text-slate-700">{service.providerName}</span>
                </div>
              </div>
            </div>
            <div className="sm:border-l sm:border-slate-100 sm:pl-4 flex sm:flex-col gap-2 justify-center">
              <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
                <MessageCircle className="w-4 h-4" />
                Contact
              </button>
            </div>
          </div>
        ))}
      </div>
    </AppLayout>
  );
}
