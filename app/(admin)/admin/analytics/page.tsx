export default function AdminAnalyticsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-cinzel font-bold text-white text-3xl mb-1">Analytics</h1>
        <p className="font-rajdhani text-accent-mid">Track your website performance and lead sources.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Page Views (30d)', value: '1,247', icon: '👁️', color: '#4a9eff', change: '+12%' },
          { label: 'Unique Visitors', value: '843', icon: '👥', color: '#00c896', change: '+8%' },
          { label: 'Lead Conversion', value: '4.2%', icon: '📈', color: '#ffd700', change: '+0.5%' },
          { label: 'Avg. Session', value: '2m 43s', icon: '⏱️', color: '#ff9f43', change: '+15%' },
        ].map((stat) => (
          <div key={stat.label} className="glass rounded-xl p-6" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
            <div className="flex justify-between items-start mb-3">
              <span className="text-2xl">{stat.icon}</span>
              <span className="text-[10px] font-rajdhani text-green-400">{stat.change}</span>
            </div>
            <div className="font-cinzel font-black text-2xl mb-1" style={{ color: stat.color }}>{stat.value}</div>
            <div className="font-rajdhani text-accent-dark text-xs">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass rounded-xl p-6" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
          <h3 className="font-cinzel font-bold text-white mb-4">Lead Sources</h3>
          <div className="space-y-3">
            {[
              { source: 'Website Form', count: 24, pct: 60 },
              { source: 'WhatsApp', count: 10, pct: 25 },
              { source: 'Google Search', count: 4, pct: 10 },
              { source: 'Referral', count: 2, pct: 5 },
            ].map(item => (
              <div key={item.source}>
                <div className="flex justify-between font-rajdhani text-sm mb-1">
                  <span className="text-accent-mid">{item.source}</span>
                  <span className="text-white">{item.count}</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
                  <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${item.pct}%`, background: 'linear-gradient(90deg, #b8860b, #ffd700)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-xl p-6" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
          <h3 className="font-cinzel font-bold text-white mb-4">Top Pages</h3>
          <div className="space-y-3">
            {[
              { page: '/', views: 482 },
              { page: '/services', views: 243 },
              { page: '/contact', views: 198 },
              { page: '/portfolio', views: 156 },
            ].map(p => (
              <div key={p.page} className="flex justify-between font-rajdhani text-sm py-2 border-b border-gold-dark/5">
                <span className="text-accent-mid font-mono text-xs">{p.page}</span>
                <span className="text-white">{p.views} views</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
