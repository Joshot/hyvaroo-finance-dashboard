import { LayoutDashboard, ArrowLeftRight, BarChart3, Settings, X, TrendingUp } from 'lucide-react'
import clsx from 'clsx'

const nav = [
  { id: 'dashboard',     label: 'Dashboard',     Icon: LayoutDashboard },
  { id: 'transactions',  label: 'Transactions',  Icon: ArrowLeftRight },
  { id: 'analytics',     label: 'Analytics',     Icon: BarChart3 },
  { id: 'settings',      label: 'Settings',      Icon: Settings },
]

export default function Sidebar({ page, setPage, dark, open, setOpen }) {
  return (
    <aside className={clsx(
      'fixed lg:static inset-y-0 left-0 z-30 w-64 flex flex-col transition-transform duration-300',
      open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
      dark ? 'bg-[#111827] border-r border-white/5' : 'bg-white border-r border-black/5 shadow-lg'
    )}>
      {/* Logo */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <TrendingUp size={18} className="text-white" strokeWidth={2.5} />
          </div>
          <div>
            <p className="text-sm font-bold tracking-tight">Hyvaroo</p>
            <p className="text-xs text-indigo-400 font-medium">Finance</p>
          </div>
        </div>
        <button onClick={() => setOpen(false)} className="lg:hidden p-1 rounded-lg hover:bg-white/5">
          <X size={16} />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <p className={clsx('px-3 pb-2 text-[10px] font-semibold uppercase tracking-widest', dark ? 'text-slate-600' : 'text-slate-400')}>Main</p>
        {nav.map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => { setPage(id); setOpen(false) }}
            className={clsx(
              'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
              page === id
                ? 'bg-gradient-to-r from-blue-500/20 to-indigo-500/20 text-blue-400 border border-indigo-500/30'
                : dark
                  ? 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
            )}
          >
            <Icon size={18} className={page === id ? 'text-blue-400' : ''} />
            {label}
            {page === id && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-400" />}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className={clsx('mx-3 mb-4 p-4 rounded-xl', dark ? 'bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20' : 'bg-indigo-50 border border-indigo-100')}>
        <p className="text-xs font-semibold text-indigo-400 mb-1">Hyvaroo Labs</p>
        <p className={clsx('text-[11px]', dark ? 'text-slate-500' : 'text-slate-400')}>Premium Software House</p>
        <p className={clsx('text-[10px] mt-1', dark ? 'text-slate-600' : 'text-slate-300')}>v1.0.0 — Jakarta, ID</p>
      </div>
    </aside>
  )
}
