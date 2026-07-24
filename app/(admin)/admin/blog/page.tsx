'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Edit2, Trash2, Eye } from 'lucide-react';

type BlogPost = {
  id: string;
  title: string;
  slug: string;
  category?: string;
  published: boolean;
  views: number;
  createdAt: string;
};

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/blog').then(r => r.json()).then(d => { setPosts(d.posts || []); setLoading(false); });
  }, []);

  const togglePublish = async (id: string, published: boolean) => {
    await fetch(`/api/blog/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ published: !published }),
    });
    setPosts(prev => prev.map(p => p.id === id ? { ...p, published: !published } : p));
  };

  const deletePost = async (id: string) => {
    if (!confirm('Delete this post?')) return;
    await fetch(`/api/blog/${id}`, { method: 'DELETE' });
    setPosts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-cinzel font-bold text-white text-3xl mb-1">Blog CMS</h1>
          <p className="font-rajdhani text-accent-mid">Create and manage blog posts.</p>
        </div>
        <Link href="/admin/blog/new" className="btn-gold flex items-center gap-2 text-sm">
          <Plus size={14} /> New Post
        </Link>
      </div>

      <div className="glass rounded-xl overflow-hidden" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gold-dark/10">
                {['Title', 'Category', 'Views', 'Status', 'Date', 'Actions'].map(h => (
                  <th key={h} className="text-left py-4 px-4 font-rajdhani text-[10px] tracking-widest text-accent-dark uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} className="py-12 text-center font-rajdhani text-accent-dark">Loading...</td></tr>
              ) : posts.length === 0 ? (
                <tr><td colSpan={6} className="py-12 text-center font-rajdhani text-accent-dark">
                  No posts yet. <Link href="/admin/blog/new" className="text-gold-dark hover:text-gold-light">Create your first post →</Link>
                </td></tr>
              ) : (
                posts.map(post => (
                  <tr key={post.id} className="border-b border-gold-dark/5 hover:bg-white/2 transition-colors">
                    <td className="py-3 px-4 font-cinzel text-white text-sm font-bold max-w-xs truncate">{post.title}</td>
                    <td className="py-3 px-4"><span className="tag-gold text-[10px]">{post.category || 'General'}</span></td>
                    <td className="py-3 px-4 font-rajdhani text-accent-mid text-sm">{post.views}</td>
                    <td className="py-3 px-4">
                      <button onClick={() => togglePublish(post.id, post.published)}
                        className={`text-[10px] font-rajdhani px-2 py-1 rounded-full cursor-pointer ${post.published ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
                        {post.published ? '✅ Published' : '📝 Draft'}
                      </button>
                    </td>
                    <td className="py-3 px-4 font-rajdhani text-accent-dark text-xs">
                      {new Date(post.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <Link href={`/blog/${post.slug}`} target="_blank" className="p-1.5 text-accent-mid hover:text-gold-light transition-colors"><Eye size={14} /></Link>
                        <Link href={`/admin/blog/${post.id}/edit`} className="p-1.5 text-accent-mid hover:text-gold-light transition-colors"><Edit2 size={14} /></Link>
                        <button onClick={() => deletePost(post.id)} className="p-1.5 text-accent-mid hover:text-red-400 transition-colors"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
