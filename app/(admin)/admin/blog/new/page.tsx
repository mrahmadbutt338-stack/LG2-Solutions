'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export default function NewBlogPostPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    category: '',
    tags: '',
    metaTitle: '',
    metaDescription: '',
    published: false,
  });

  const handleSubmit = async (e: React.FormEvent, publish: boolean) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          published: publish,
          tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
        }),
      });
      if (res.ok) {
        toast.success(publish ? 'Post published! 🎉' : 'Draft saved!');
        router.push('/admin/blog');
      } else {
        toast.error('Failed to save post');
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-cinzel font-bold text-white text-3xl mb-1">New Blog Post</h1>
          <p className="font-rajdhani text-accent-mid">Create and publish a new article.</p>
        </div>
      </div>

      <form className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-5">
          <div className="glass rounded-xl p-6" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
            <input
              className="input-gold text-xl font-cinzel font-bold mb-4"
              placeholder="Post Title"
              value={form.title}
              onChange={e => setForm(f => ({ ...f, title: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') }))}
            />
            <input
              className="input-gold mb-4 text-sm text-accent-dark"
              placeholder="slug-auto-generated"
              value={form.slug}
              onChange={e => setForm(f => ({ ...f, slug: e.target.value }))}
            />
            <textarea
              className="input-gold resize-none mb-4"
              rows={3}
              placeholder="Excerpt (short description for listing pages)"
              value={form.excerpt}
              onChange={e => setForm(f => ({ ...f, excerpt: e.target.value }))}
            />
            <textarea
              className="input-gold resize-none"
              rows={16}
              placeholder="Write your blog post content here (Markdown supported)..."
              value={form.content}
              onChange={e => setForm(f => ({ ...f, content: e.target.value }))}
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          <div className="glass rounded-xl p-6" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
            <h3 className="font-cinzel text-white text-sm font-bold mb-4">Publish</h3>
            <div className="space-y-3">
              <button type="button" onClick={e => handleSubmit(e as any, false)} disabled={saving}
                className="btn-outline-gold w-full text-center text-sm py-2.5">
                Save Draft
              </button>
              <button type="button" onClick={e => handleSubmit(e as any, true)} disabled={saving}
                className="btn-gold w-full text-center text-sm py-2.5">
                {saving ? 'Saving...' : 'Publish Post'}
              </button>
            </div>
          </div>

          <div className="glass rounded-xl p-6 space-y-4" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
            <h3 className="font-cinzel text-white text-sm font-bold">Post Details</h3>
            <div>
              <label className="font-rajdhani text-[10px] tracking-widest text-accent-dark uppercase block mb-2">Category</label>
              <select className="input-gold text-sm" style={{ background: '#0d0d0c' }} value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                <option value="" style={{ background: '#0d0d0c' }}>Select...</option>
                {['Web Dev', 'AI', 'SAAS', 'Marketing', 'Mobile', 'SEO', 'Case Studies'].map(c => (
                  <option key={c} value={c} style={{ background: '#0d0d0c' }}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-rajdhani text-[10px] tracking-widest text-accent-dark uppercase block mb-2">Tags (comma separated)</label>
              <input className="input-gold text-sm" placeholder="react, nextjs, webdev" value={form.tags} onChange={e => setForm(f => ({ ...f, tags: e.target.value }))} />
            </div>
          </div>

          <div className="glass rounded-xl p-6 space-y-4" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
            <h3 className="font-cinzel text-white text-sm font-bold">SEO Settings</h3>
            <div>
              <label className="font-rajdhani text-[10px] tracking-widest text-accent-dark uppercase block mb-2">Meta Title</label>
              <input className="input-gold text-sm" placeholder="SEO title (60 chars max)" value={form.metaTitle} onChange={e => setForm(f => ({ ...f, metaTitle: e.target.value }))} />
              <p className="text-[10px] text-accent-dark mt-1">{form.metaTitle.length}/60</p>
            </div>
            <div>
              <label className="font-rajdhani text-[10px] tracking-widest text-accent-dark uppercase block mb-2">Meta Description</label>
              <textarea className="input-gold text-sm resize-none" rows={3} placeholder="SEO description (160 chars max)" value={form.metaDescription} onChange={e => setForm(f => ({ ...f, metaDescription: e.target.value }))} />
              <p className="text-[10px] text-accent-dark mt-1">{form.metaDescription.length}/160</p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
