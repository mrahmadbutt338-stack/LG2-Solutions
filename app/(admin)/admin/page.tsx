import { prisma } from '../../../lib/prisma';
import Link from 'next/link';

async function getDashboardData() {
  try {
    const [totalLeads, newLeads, totalProjects, publishedPosts, recentLeads] = await Promise.all([
      prisma.lead.count(),
      prisma.lead.count({ where: { status: 'NEW' } }),
      prisma.project.count(),
      prisma.blogPost.count({ where: { published: true } }),
      prisma.lead.findMany({ orderBy: { createdAt: 'desc' }, take: 5 }),
    ]);
    return { totalLeads, newLeads, totalProjects, publishedPosts, recentLeads };
  } catch {
    return { totalLeads: 0, newLeads: 0, totalProjects: 0, publishedPosts: 0, recentLeads: [] };
  }
}

export default async function AdminDashboard() {
  const data = await getDashboardData();

  const stats = [
    { label: 'Total Leads', value: data.totalLeads, icon: '📋', color: '#4a9eff', href: '/admin/leads' },
    { label: 'New Leads', value: data.newLeads, icon: '🔥', color: '#ffd700', href: '/admin/leads?status=NEW' },
    { label: 'Projects', value: data.totalProjects, icon: '🚀', color: '#00c896', href: '/admin/projects' },
    { label: 'Blog Posts', value: data.publishedPosts, icon: '✍️', color: '#ff9f43', href: '/admin/blog' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-cinzel font-bold text-white text-3xl mb-1">Dashboard</h1>
        <p className="font-rajdhani text-accent-mid">Welcome back to Logitrix Solutions admin panel.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href}
            className="glass rounded-xl p-6 gold-glow-hover block" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl">{stat.icon}</span>
              <span className="font-cinzel font-black text-3xl" style={{ color: stat.color }}>{stat.value}</span>
            </div>
            <p className="font-rajdhani text-accent-mid text-sm">{stat.label}</p>
          </Link>
        ))}
      </div>

      {/* Recent Leads */}
      <div className="glass rounded-xl p-6" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-cinzel font-bold text-white text-lg">Recent Leads</h2>
          <Link href="/admin/leads" className="font-rajdhani text-xs text-gold-dark hover:text-gold-light transition-colors">
            View All →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gold-dark/10">
                {['Name', 'Email', 'Service', 'Status', 'Date'].map((h) => (
                  <th key={h} className="text-left py-3 px-4 font-rajdhani text-[10px] tracking-widest text-accent-dark uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.recentLeads.length === 0 ? (
                <tr><td colSpan={5} className="text-center py-8 font-rajdhani text-accent-dark">No leads yet</td></tr>
              ) : (
                data.recentLeads.map((lead: any) => (
                  <tr key={lead.id} className="border-b border-gold-dark/5 hover:bg-white/2 transition-colors">
                    <td className="py-3 px-4 font-rajdhani text-white text-sm">{lead.name}</td>
                    <td className="py-3 px-4 font-rajdhani text-accent-mid text-sm">{lead.email}</td>
                    <td className="py-3 px-4 font-rajdhani text-accent-mid text-sm">{lead.service}</td>
                    <td className="py-3 px-4">
                      <span className={`text-[10px] font-rajdhani px-2 py-1 rounded-full font-bold ${
                        lead.status === 'NEW' ? 'bg-yellow-500/20 text-yellow-400' :
                        lead.status === 'CLOSED_WON' ? 'bg-green-500/20 text-green-400' :
                        'bg-blue-500/20 text-blue-400'
                      }`}>{lead.status}</span>
                    </td>
                    <td className="py-3 px-4 font-rajdhani text-accent-dark text-xs">
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {[
          { href: '/admin/leads', label: 'Manage Leads', icon: '📋' },
          { href: '/admin/blog/new', label: 'New Blog Post', icon: '✍️' },
          { href: '/admin/projects', label: 'Add Project', icon: '🚀' },
          { href: '/admin/settings', label: 'Settings', icon: '⚙️' },
        ].map((action) => (
          <Link key={action.label} href={action.href}
            className="glass rounded-xl p-5 text-center gold-glow-hover" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
            <div className="text-2xl mb-2">{action.icon}</div>
            <p className="font-rajdhani text-accent-mid text-xs">{action.label}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
