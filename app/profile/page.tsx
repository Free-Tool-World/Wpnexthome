'use client';

import { AppLayout } from '@/components/AppLayout';
import { useAuth } from '@/lib/auth-context';
import { BadgeCheck, MapPin, Settings, Edit3, Image as ImageIcon } from 'lucide-react';
import { useState } from 'react';

export default function ProfilePage() {
  const { profile, user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);

  if (!profile) return null;

  return (
    <AppLayout>
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mb-6">
        <div className="h-32 bg-green-600 relative">
          <button className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 text-white p-2 rounded-full backdrop-blur transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
        <div className="px-6 pb-6 relative">
          <div className="flex justify-between items-end mb-4">
            <div className="relative -mt-16 border-4 border-white rounded-full bg-white">
              <img src={profile.photoURL} alt={profile.name} className="w-32 h-32 rounded-full object-cover" />
              <button className="absolute bottom-0 right-0 bg-slate-900 text-white p-2 rounded-full border-2 border-white hover:bg-slate-800 transition-colors">
                <ImageIcon className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="border border-slate-200 text-slate-700 px-4 py-2 rounded-lg font-medium text-sm hover:bg-slate-50 transition-colors flex items-center gap-2"
            >
              <Edit3 className="w-4 h-4" />
              Edit Profile
            </button>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-2xl font-bold text-slate-900">{profile.name}</h1>
              <span title="Verified Member">
                <BadgeCheck className="w-6 h-6 text-blue-500 fill-blue-50" />
              </span>
            </div>
            <p className="text-slate-500 mb-4">{profile.email}</p>
            
            <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100 mb-6">
              <MapPin className="w-4 h-4 text-green-600" />
              <span className="font-medium text-slate-900">Address Verified:</span>
              <span>123 Maple Street (Neighbour since Jan 2024)</span>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-2">About Me</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {profile.bio || "No bio added yet. Tell your neighbours a bit about yourself!"}
                </p>
              </div>
              
              <div>
                <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-2">Interests</h3>
                <div className="flex gap-2 flex-wrap">
                  {['Gardening', 'Community Events', 'Dog Walking'].map(interest => (
                    <span key={interest} className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-medium border border-green-100">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
