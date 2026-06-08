import { Link, useLocation, Outlet } from 'react-router-dom'
import { LayoutDashboard, ClipboardCheck, AlertTriangle, Wrench, BarChart3, Kanban } from 'lucide-react'

const navItems = [
  { path: '/', label: '仪表盘', icon: LayoutDashboard },
  { path: '/inspections', label: '检验管理', icon: ClipboardCheck },
  { path: '/ncr', label: '不合格品 NCR', icon: AlertTriangle },
  { path: '/capa', label: '纠正预防 CAPA', icon: Wrench },
  { path: '/capa/board', label: '行动看板', icon: Kanban },
  { path: '/reports', label: '质量报表', icon: BarChart3 },
]

export default function Layout() {
  const location = useLocation()

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-lg font-bold">QMS 质量管理系统</h1>
          <p className="text-xs text-slate-400 mt-1">Quality Management System</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(item => {
            const active = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path) && item.path !== '/capa' && item.path !== '/capa/board') ||
              (item.path === '/capa' && (location.pathname === '/capa' || location.pathname === '/capa/new')) ||
              (item.path === '/capa/board' && location.pathname === '/capa/board')
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active ? 'bg-primary-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            )
          })}
        </nav>
        <div className="p-4 border-t border-slate-700 text-xs text-slate-500">
          QMS v1.0
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}
