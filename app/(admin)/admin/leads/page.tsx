'use client';

import { useEffect, useState } from 'react';

type Lead = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  budget?: string;
  message: string;
  status: string;
  createdAt: string;
};

const statusColors: Record<string, string> = {
  NEW: 'bg-yellow-500/20 text-yellow-400',
  CONTACTED: 'bg-blue-500/20 text-blue-400',
  QUALIFIED: 'bg-purple-500/20 text-purple-400',
  PROPOSAL: 'bg-orange-500/20 text-orange-400',
  CLOSED_WON: 'bg-green-500/20 text-green-400',
  CLOSED_LOST: 'bg-red-500/20 text-red-400',
};

const statuses = ['ALL', 'NEW', 'CONTACTED', 'QUALIFIED', 'PROPOSAL', 'CLOSED_WON', 'CLOSED_LOST'];

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [activeStatus, setActiveStatus] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Lead | null>(null);

  useEffect(() => {
    const url = activeStatus === 'ALL' ? '/api/contact' : `/api/contact?status=${activeStatus}`;
    setLoading(true);
    fetch(url)
      .then(r => r.json())
      .then(d => { setLeads(d.leads || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, [activeStatus]);

  const updateStatus = async (id: string, status: string) => {
    await fetch(`/api/leads/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    setLeads(prev => prev.map(l => l.id === id ? { ...l, status } : l));
    if (selected?.id === id) setSelected(prev => prev ? { ...prev, status } : null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-cinzel font-bold text-white text-3xl mb-1">CRM — Leads</h1>
          <p className="font-rajdhani text-accent-mid">Manage and track all incoming leads.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-rajdhani text-accent-mid text-sm">{leads.length} leads</span>
        </div>
      </div>

      {/* Status Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {statuses.map(s => (
          <button key={s} onClick={() => setActiveStatus(s)}
            className={`px-4 py-1.5 rounded-full text-[10px] font-cinzel tracking-widest uppercase transition-all ${activeStatus === s ? 'text-black font-bold' : 'text-accent-mid border border-gold-dark/20'}`}
            style={activeStatus === s ? { background: 'linear-gradient(135deg, #b8860b, #ffd700)' } : {}}>
            {s}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="glass rounded-xl overflow-hidden" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gold-dark/10">
                {['Name', 'Email', 'Service', 'Budget', 'Status', 'Date', 'Actions'].map(h => (
                  <th key={h} className="text-left py-4 px-4 font-rajdhani text-[10px] tracking-widest text-accent-dark uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} className="py-12 text-center font-rajdhani text-accent-dark">Loading...</td></tr>
              ) : leads.length === 0 ? (
                <tr><td colSpan={7} className="py-12 text-center font-rajdhani text-accent-dark">No leads found</td></tr>
              ) : (
                leads.map(lead => (
                  <tr key={lead.id} className="border-b border-gold-dark/5 hover:bg-white/2 cursor-pointer transition-colors"
                    onClick={() => setSelected(lead)}>
                    <td className="py-3 px-4 font-rajdhani text-white text-sm">{lead.name}</td>
                    <td className="py-3 px-4 font-rajdhani text-accent-mid text-sm">{lead.email}</td>
                    <td className="py-3 px-4 font-rajdhani text-accent-mid text-sm">{lead.service}</td>
                    <td className="py-3 px-4 font-rajdhani text-accent-dark text-xs">{lead.budget || '—'}</td>
                    <td className="py-3 px-4">
                      <span className={`text-[10px] font-rajdhani px-2 py-1 rounded-full font-bold ${statusColors[lead.status] || 'bg-gray-500/20 text-gray-400'}`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-rajdhani text-accent-dark text-xs">
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2" onClick={e => e.stopPropagation()}>
                        <a href={`mailto:${lead.email}`}
                          className="text-[10px] font-rajdhani text-gold-dark hover:text-gold-light transition-colors">Reply</a>
                        <select
                          value={lead.status}
                          onChange={e => updateStatus(lead.id, e.target.value)}
                          className="text-[10px] bg-transparent border border-gold-dark/20 rounded px-1 text-accent-mid"
                          onClick={e => e.stopPropagation()}
                        >
                          {statuses.filter(s => s !== 'ALL').map(s => (
                            <option key={s} value={s} style={{ background: '#0d0d0c' }}>{s}</option>
                          ))}
                        </select>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Lead Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)' }}
          onClick={() => setSelected(null)}>
          <div className="glass rounded-2xl p-8 max-w-lg w-full" style={{ border: '1px solid rgba(212,175,55,0.3)' }}
            onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-6">
              <h3 className="font-cinzel font-bold text-white text-xl">{selected.name}</h3>
              <button onClick={() => setSelected(null)} className="text-accent-mid hover:text-white text-xl">×</button>
            </div>
            <div className="space-y-3">
              {[
                ['Email', selected.email],
                ['Phone', selected.phone || '—'],
                ['Company', selected.company || '—'],
                ['Service', selected.service],
                ['Budget', selected.budget || '—'],
                ['Status', selected.status],
                ['Date', new Date(selected.createdAt).toLocaleString()],
              ].map(([label, value]) => (
                <div key={label} className="flex gap-4">
                  <span className="font-rajdhani text-xs text-accent-dark uppercase tracking-widest w-20 flex-shrink-0">{label}</span>
                  <span className="font-rajdhani text-accent-mid text-sm">{value}</span>
                </div>
              ))}
              <div className="border-t border-gold-dark/10 pt-4">
                <p className="font-rajdhani text-xs text-accent-dark uppercase tracking-widest mb-2">Message</p>
                <p className="font-rajdhani text-accent-mid text-sm leading-relaxed">{selected.message}</p>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <a href={`mailto:${selected.email}`} className="btn-gold flex-1 text-center text-sm py-2.5">Reply</a>
              <a href={`https://wa.me/${selected.phone?.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer"
                className="btn-outline-gold flex-1 text-center text-sm py-2.5">WhatsApp</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
