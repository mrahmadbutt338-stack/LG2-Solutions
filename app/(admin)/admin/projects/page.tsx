'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Edit2, Trash2 } from 'lucide-react';

type Project = {
  id: string;
  title: string;
  category: string;
  featured: boolean;
  published: boolean;
  technologies: string[];
  createdAt: string;
};

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', slug: '', description: '', category: 'Web', technologies: '', liveUrl: '', featured: false });

  useEffect(() => {
    fetch('/api/projects').then(r => r.json()).then(d => { setProjects(d.projects || []); setLoading(false); });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        technologies: form.technologies.split(',').map(t => t.trim()),
        tags: form.technologies.split(',').map(t => t.trim()),
        images: [],
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setProjects(prev => [data, ...prev]);
      setShowForm(false);
      setForm({ title: '', slug: '', description: '', category: 'Web', technologies: '', liveUrl: '', featured: false });
    }
  };

  const deleteProject = async (id: string) => {
    if (!confirm('Delete this project?')) return;
    await fetch(`/api/projects/${id}`, { method: 'DELETE' });
    setProjects(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-cinzel font-bold text-white text-3xl mb-1">Projects</h1>
          <p className="font-rajdhani text-accent-mid">Manage your portfolio projects.</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-gold flex items-center gap-2 text-sm">
          <Plus size={14} /> Add Project
        </button>
      </div>

      {/* Add Form */}
      {showForm && (
        <div className="glass rounded-xl p-6 mb-6" style={{ border: '1px solid rgba(212,175,55,0.2)' }}>
          <h3 className="font-cinzel font-bold text-white mb-4">Add New Project</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input className="input-gold" placeholder="Title" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') }))} required />
            <input className="input-gold" placeholder="Slug" value={form.slug} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} required />
            <textarea className="input-gold md:col-span-2 resize-none" rows={3} placeholder="Description" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} required />
            <input className="input-gold" placeholder="Technologies (comma separated)" value={form.technologies} onChange={e => setForm(f => ({ ...f, technologies: e.target.value }))} />
            <input className="input-gold" placeholder="Live URL (optional)" value={form.liveUrl} onChange={e => setForm(f => ({ ...f, liveUrl: e.target.value }))} />
            <select className="input-gold" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} style={{ background: '#0d0d0c' }}>
              {['Web', 'Mobile', 'AI', 'SAAS', 'Social'].map(c => <option key={c} value={c} style={{ background: '#0d0d0c' }}>{c}</option>)}
            </select>
            <label className="flex items-center gap-2 font-rajdhani text-accent-mid text-sm cursor-pointer">
              <input type="checkbox" checked={form.featured} onChange={e => setForm(f => ({ ...f, featured: e.target.checked }))} />
              Mark as Featured
            </label>
            <div className="md:col-span-2 flex gap-3">
              <button type="submit" className="btn-gold text-sm">Save Project</button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-outline-gold text-sm">Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Projects list */}
      <div className="glass rounded-xl overflow-hidden" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gold-dark/10">
                {['Title', 'Category', 'Technologies', 'Featured', 'Actions'].map(h => (
                  <th key={h} className="text-left py-4 px-4 font-rajdhani text-[10px] tracking-widest text-accent-dark uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={5} className="py-12 text-center font-rajdhani text-accent-dark">Loading...</td></tr>
              ) : projects.length === 0 ? (
                <tr><td colSpan={5} className="py-12 text-center font-rajdhani text-accent-dark">No projects yet. Add your first one!</td></tr>
              ) : (
                projects.map(p => (
                  <tr key={p.id} className="border-b border-gold-dark/5 hover:bg-white/2 transition-colors">
                    <td className="py-3 px-4 font-cinzel text-white text-sm font-bold">{p.title}</td>
                    <td className="py-3 px-4"><span className="tag-gold text-[10px]">{p.category}</span></td>
                    <td className="py-3 px-4 font-rajdhani text-accent-dark text-xs">{(p.technologies || []).slice(0, 3).join(', ')}</td>
                    <td className="py-3 px-4">
                      <span className={`text-[10px] font-rajdhani px-2 py-1 rounded-full ${p.featured ? 'bg-yellow-500/20 text-yellow-400' : 'bg-gray-500/10 text-accent-dark'}`}>
                        {p.featured ? '⭐ Yes' : 'No'}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <button className="p-1.5 text-accent-mid hover:text-gold-light transition-colors"><Edit2 size={14} /></button>
                        <button onClick={() => deleteProject(p.id)} className="p-1.5 text-accent-mid hover:text-red-400 transition-colors"><Trash2 size={14} /></button>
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
