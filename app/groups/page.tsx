'use client';

import { AppLayout } from '@/components/AppLayout';
import { Users, Search, Plus } from 'lucide-react';
import { useState } from 'react';

const MOCK_GROUPS = [
  {
    id: '1',
    name: 'Neighbourhood Watch',
    description: 'Keeping our streets safe together.',
    members: 145,
    image: 'https://picsum.photos/seed/watch/300/150'
  },
  {
    id: '2',
    name: 'Weekend Gardeners',
    description: 'Share tips, seeds, and gardening tools.',
    members: 89,
    image: 'https://picsum.photos/seed/garden/300/150'
  },
  {
    id: '3',
    name: 'Local Runners Club',
    description: 'Meetup every morning at 6 AM at the park.',
    members: 56,
    image: 'https://picsum.photos/seed/run/300/150'
  }
];

export default function GroupsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredGroups = MOCK_GROUPS.filter(g => g.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <AppLayout>
      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Community Groups</h1>
        <button className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-green-700 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto">
          <Plus className="w-4 h-4" />
          Create Group
        </button>
      </div>

      <div className="mb-6 relative">
        <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
        <input
          type="text"
          placeholder="Search for groups..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 shadow-sm"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredGroups.map(group => (
          <div key={group.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
            <div className="h-32 relative">
              <img src={group.image} alt={group.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <h3 className="absolute bottom-3 left-3 text-white font-bold text-lg">{group.name}</h3>
            </div>
            <div className="p-4 flex-1 flex flex-col">
              <p className="text-slate-600 text-sm mb-4 line-clamp-2">{group.description}</p>
              <div className="mt-auto flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-slate-500 text-sm">
                  <Users className="w-4 h-4" />
                  {group.members} members
                </div>
                <button className="bg-slate-100 text-slate-900 font-medium px-3 py-1.5 rounded-lg text-sm hover:bg-slate-200 transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AppLayout>
  );
}
