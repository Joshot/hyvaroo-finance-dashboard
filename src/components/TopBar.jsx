import { useState } from 'react'
import { Moon, Sun, Bell, Search, Menu, X } from 'lucide-react'
import clsx from 'clsx'

const notifications = [
  { id:1, title:'New transaction', desc:'Stripe Inc. — $4,200', time:'2m ago', dot:'bg-green-400' },
  { id:2, title:'Payment pending', desc:'AWS Services — $890', time:'18m ago', dot:'bg-yellow-400' },
  { id:3, title:'Failed transaction', desc:'Twilio API — $120', time:'1h ago', dot:'bg-red-400' },
  { id:4, title:'Monthly report', desc:'Revenue up 12.4% this month', time:'3h ago', dot:'bg-blue-400' },
]

const pageLabels = { dashboard:'Dashboard', transactions:'Transactions', analytics:'Analytics', settings:'Settings' }

export default function TopBar({ dark, setDark, setSidebarOpen, page }) {
  const [notifOpen, setNotifOpen] = useState(false)

  return (
    <header className={clsx(
      'flex items-center gap-3 px-4 md:px-6 lg:px-8 h-16 flex-shrink-0 border-b',
      dark ? 'bg-[#111827] border-white/5' : 'bg-white border-black/5 shadow-sm'
    )}>
      <button onClick={() => setSidebarOpen(true)} className={clsx('lg:hidden p-2 rounded-xl', dark ? 'hover:bg-white/5' : 'hover:bg-slate-100')}>
        <Menu size={20} />
      </button>

      <div className="flex-1 flex items-center gap-3">
        <div className={clsx('hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-sm flex-1 max-w-sm', dark ? 'bg-white/5 border border-white/5' : 'bg-slate-100 border border-slate-200')}>
          <Search size={15} className={dark ? 'text-slate-500' : 'text-slate-400'} />
          <span className={dark ? 'text-slate-500' : 'text-slate-400'}>Search transactions...</span>
        </div>
        <div className="sm:hidden">
          <h1 className="text-base font-semibold">{pageLabels[page]}</h1>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Dark/light toggle */}
        <button
          onClick={() => setDark(d => !d)}
          className={clsx('p-2.5 rounded-xl transition-all', dark ? 'hover:bg-white/5 text-slate-400' : 'hover:bg-slate-100 text-slate-600')}
        >
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(n => !n)}
            className={clsx('relative p-2.5 rounded-xl transition-all', dark ? 'hover:bg-white/5 text-slate-400' : 'hover:bg-slate-100 text-slate-600')}
          >
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>
          {notifOpen && (
            <div className={clsx(
              'absolute right-0 top-full mt-2 w-80 rounded-2xl shadow-2xl z-50 overflow-hidden',
              dark ? 'bg-[#1a2235] border border-white/10' : 'bg-white border border-black/8 shadow-xl'
            )}>
              <div className={clsx('flex items-center justify-between px-4 py-3 border-b', dark ? 'border-white/5' : 'border-black/5')}>
                <p className="text-sm font-semibold">Notifications</p>
                <button onClick={() => setNotifOpen(false)}><X size={14} className="text-slate-400" /></button>
              </div>
              {notifications.map(n => (
                <div key={n.id} className={clsx('flex gap-3 px-4 py-3 transition-colors cursor-pointer', dark ? 'hover:bg-white/3' : 'hover:bg-slate-50')}>
                  <span className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${n.dot}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{n.title}</p>
                    <p className={clsx('text-xs mt-0.5 truncate', dark ? 'text-slate-500' : 'text-slate-400')}>{n.desc}</p>
                    <p className={clsx('text-[10px] mt-1', dark ? 'text-slate-600' : 'text-slate-300')}>{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white ml-1">
          JH
        </div>
      </div>
    </header>
  )
}
