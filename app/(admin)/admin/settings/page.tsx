'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';

export default function AdminSettingsPage() {
  const [contactInfo, setContactInfo] = useState({
    phone: '+92 371 474 4978',
    email: 'logitrixsolutions@gmail.com',
    whatsapp: '+923714744978',
    location: 'Pakistan',
    businessHours: 'Mon-Fri 9am-6pm PKT, Sat 10am-3pm',
  });

  const [social, setSocial] = useState({
    instagram: 'https://instagram.com/logitrixsolutions',
    linkedin: 'https://linkedin.com/company/logitrixsolutions',
    twitter: 'https://twitter.com/logitrixsol',
    youtube: '',
  });

  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 800));
    toast.success('Settings saved! ✅');
    setSaving(false);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-cinzel font-bold text-white text-3xl mb-1">Settings</h1>
        <p className="font-rajdhani text-accent-mid">Manage your agency contact info and configurations.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Contact Info */}
        <div className="glass rounded-xl p-6 space-y-4" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
          <h3 className="font-cinzel font-bold text-white text-lg">Contact Information</h3>
          {Object.entries(contactInfo).map(([key, val]) => (
            <div key={key}>
              <label className="font-rajdhani text-[10px] tracking-widest text-accent-dark uppercase block mb-1.5">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </label>
              <input
                className="input-gold text-sm"
                value={val}
                onChange={e => setContactInfo(p => ({ ...p, [key]: e.target.value }))}
              />
            </div>
          ))}
        </div>

        {/* Social Links */}
        <div className="glass rounded-xl p-6 space-y-4" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
          <h3 className="font-cinzel font-bold text-white text-lg">Social Media Links</h3>
          {Object.entries(social).map(([key, val]) => (
            <div key={key}>
              <label className="font-rajdhani text-[10px] tracking-widest text-accent-dark uppercase block mb-1.5 capitalize">{key}</label>
              <input
                className="input-gold text-sm"
                value={val}
                placeholder={`https://${key}.com/...`}
                onChange={e => setSocial(p => ({ ...p, [key]: e.target.value }))}
              />
            </div>
          ))}
        </div>

        {/* Admin Password */}
        <div className="glass rounded-xl p-6 space-y-4" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
          <h3 className="font-cinzel font-bold text-white text-lg">Change Password</h3>
          <div>
            <label className="font-rajdhani text-[10px] tracking-widest text-accent-dark uppercase block mb-1.5">Current Password</label>
            <input type="password" className="input-gold text-sm" placeholder="••••••••" />
          </div>
          <div>
            <label className="font-rajdhani text-[10px] tracking-widest text-accent-dark uppercase block mb-1.5">New Password</label>
            <input type="password" className="input-gold text-sm" placeholder="••••••••" />
          </div>
          <div>
            <label className="font-rajdhani text-[10px] tracking-widest text-accent-dark uppercase block mb-1.5">Confirm New Password</label>
            <input type="password" className="input-gold text-sm" placeholder="••••••••" />
          </div>
          <button className="btn-outline-gold text-sm w-full">Update Password</button>
        </div>

        {/* Notifications */}
        <div className="glass rounded-xl p-6 space-y-4" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
          <h3 className="font-cinzel font-bold text-white text-lg">Email Notifications</h3>
          {[
            { label: 'New Lead Notification', key: 'newLead', defaultOn: true },
            { label: 'Newsletter Subscription', key: 'newsletter', defaultOn: false },
            { label: 'Job Application Received', key: 'application', defaultOn: true },
            { label: 'Weekly Analytics Report', key: 'analytics', defaultOn: false },
          ].map(item => (
            <label key={item.key} className="flex items-center justify-between cursor-pointer">
              <span className="font-rajdhani text-sm text-accent-mid">{item.label}</span>
              <div className={`w-11 h-6 rounded-full relative transition-all duration-300 ${item.defaultOn ? '' : 'opacity-50'}`}
                style={{ background: item.defaultOn ? 'linear-gradient(135deg, #b8860b, #ffd700)' : 'rgba(255,255,255,0.1)' }}>
                <span className="absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-300"
                  style={{ left: item.defaultOn ? '24px' : '4px' }} />
              </div>
            </label>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <button onClick={save} disabled={saving} className="btn-gold text-sm px-10 py-3">
          {saving ? 'Saving...' : 'Save All Settings'}
        </button>
      </div>
    </div>
  );
}
