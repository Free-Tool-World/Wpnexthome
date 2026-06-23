'use client';

import { AppLayout } from '@/components/AppLayout';
import { useAuth } from '@/lib/auth-context';
import { db } from '@/lib/firebase';
import { collection, query, orderBy, onSnapshot, addDoc } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { Heart, MessageCircle, Share2, MoreHorizontal, Image as ImageIcon, MapPin } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface Post {
  id: string;
  content: string;
  authorId: string;
  authorName: string;
  authorPhoto: string;
  type: string;
  likes: number;
  createdAt: string;
}

export default function HomeFeed() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPost, setNewPost] = useState('');
  const { profile, user } = useAuth();
  const [isPosting, setIsPosting] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedPosts = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Post[];
      setPosts(fetchedPosts);
    });

    return () => unsubscribe();
  }, []);

  const handlePost = async () => {
    if (!newPost.trim() || !user || !profile) return;
    setIsPosting(true);
    try {
      await addDoc(collection(db, 'posts'), {
        content: newPost,
        authorId: user.uid,
        authorName: profile.name,
        authorPhoto: profile.photoURL,
        type: 'general',
        likes: 0,
        createdAt: new Date().toISOString()
      });
      setNewPost('');
    } catch (error) {
      console.error('Error adding post:', error);
    } finally {
      setIsPosting(false);
    }
  };

  return (
    <AppLayout>
      {/* Mock Sponsored Ad */}
      <div className="mb-6 bg-gradient-to-r from-emerald-50 to-teal-50 p-4 rounded-xl border border-emerald-100 shadow-sm flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-emerald-600 mb-1 uppercase tracking-wider">Sponsored</p>
          <h4 className="font-semibold text-slate-900 text-sm">Local Organic Farmers Market</h4>
          <p className="text-xs text-slate-600">Fresh produce every Sunday at the town square. Get 10% off with NextHome.</p>
        </div>
        <button className="bg-emerald-600 text-white px-4 py-1.5 rounded text-xs font-medium hover:bg-emerald-700 transition-colors">
          Learn More
        </button>
      </div>

      <div className="mb-6 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex gap-3">
          <img src={profile?.photoURL} alt="Profile" className="w-10 h-10 rounded-full" />
          <div className="flex-1">
            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="What's happening in your neighbourhood?"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 min-h-[100px] resize-none"
            />
            <div className="mt-3 flex items-center justify-between">
              <div className="flex gap-2">
                <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
                  <ImageIcon className="w-5 h-5" />
                </button>
                <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
                  <MapPin className="w-5 h-5" />
                </button>
              </div>
              <button
                onClick={handlePost}
                disabled={!newPost.trim() || isPosting}
                className="bg-green-600 text-white px-5 py-2 rounded-full font-medium text-sm hover:bg-green-700 transition-colors disabled:opacity-50"
              >
                Post
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {posts.map((post) => (
          <article key={post.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <img src={post.authorPhoto} alt={post.authorName} className="w-10 h-10 rounded-full" />
                <div>
                  <h3 className="font-semibold text-slate-900 text-sm">{post.authorName}</h3>
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <span>{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</span>
                    {post.type === 'alert' && (
                      <>
                        <span>•</span>
                        <span className="text-red-600 font-medium bg-red-50 px-1.5 py-0.5 rounded">Alert</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
              <button className="p-1 text-slate-400 hover:bg-slate-50 rounded-full">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
            
            <p className="text-slate-800 text-sm whitespace-pre-wrap mb-4">
              {post.content}
            </p>

            <div className="pt-3 border-t border-slate-100 flex items-center gap-6">
              <button className="flex items-center gap-1.5 text-slate-500 hover:text-green-600 transition-colors text-sm font-medium">
                <Heart className="w-5 h-5" />
                {post.likes > 0 && <span>{post.likes}</span>}
              </button>
              <button className="flex items-center gap-1.5 text-slate-500 hover:text-green-600 transition-colors text-sm font-medium">
                <MessageCircle className="w-5 h-5" />
                <span>Comment</span>
              </button>
              <button className="flex items-center gap-1.5 text-slate-500 hover:text-green-600 transition-colors text-sm font-medium ml-auto">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </article>
        ))}
        {posts.length === 0 && (
          <div className="text-center py-12 text-slate-500">
            <p>No posts yet. Be the first to share something!</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
