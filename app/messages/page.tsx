'use client';

import { AppLayout } from '@/components/AppLayout';
import { MessageSquare, Search } from 'lucide-react';

const MOCK_CONVERSATIONS = [
  { id: '1', name: 'Alice Johnson', lastMessage: 'Thanks for the help yesterday!', time: '10:30 AM', unread: true, avatar: 'https://picsum.photos/seed/alice/100/100' },
  { id: '2', name: 'Neighbourhood Watch', lastMessage: 'Meeting tomorrow at 7pm.', time: 'Yesterday', unread: false, avatar: 'https://picsum.photos/seed/watch/100/100' },
  { id: '3', name: 'Bob Smith', lastMessage: 'I can come over and fix that sink.', time: 'Mon', unread: false, avatar: 'https://picsum.photos/seed/bob/100/100' }
];

export default function MessagesPage() {
  return (
    <AppLayout>
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden h-[calc(100vh-140px)] md:h-[calc(100vh-100px)] flex">
        {/* Sidebar */}
        <div className="w-full md:w-80 border-r border-slate-200 flex flex-col">
          <div className="p-4 border-b border-slate-200">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Messages</h2>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search messages..."
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {MOCK_CONVERSATIONS.map((conv) => (
              <div key={conv.id} className="p-3 border-b border-slate-100 flex items-center gap-3 cursor-pointer hover:bg-slate-50 transition-colors">
                <img src={conv.avatar} alt={conv.name} className="w-12 h-12 rounded-full" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className={`text-sm truncate ${conv.unread ? 'font-bold text-slate-900' : 'font-medium text-slate-700'}`}>
                      {conv.name}
                    </h4>
                    <span className="text-[10px] text-slate-400">{conv.time}</span>
                  </div>
                  <p className={`text-xs truncate ${conv.unread ? 'font-semibold text-slate-800' : 'text-slate-500'}`}>
                    {conv.lastMessage}
                  </p>
                </div>
                {conv.unread && (
                  <div className="w-2.5 h-2.5 bg-green-500 rounded-full flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area (Hidden on mobile by default) */}
        <div className="hidden md:flex flex-1 flex-col bg-slate-50 items-center justify-center text-slate-400">
          <MessageSquare className="w-12 h-12 mb-3 text-slate-300" />
          <p>Select a conversation to start messaging</p>
        </div>
      </div>
    </AppLayout>
  );
}
