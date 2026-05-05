import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { getRevenueByMonth } from '../data/seed.js'
import clsx from 'clsx'

const CustomTooltip = ({ active, payload, label, dark }) => {
  if (!active || !payload?.length) return null
  return (
    <div className={clsx('px-4 py-3 rounded-xl text-sm shadow-2xl border', dark ? 'bg-[#1a2235] border-white/10 text-white' : 'bg-white border-black/8')}>
      <p className={clsx('font-semibold mb-1', dark ? 'text-slate-300' : 'text-slate-700')}>{label}</p>
      <p className="text-indigo-400 font-bold">${payload[0].value.toLocaleString()}</p>
    </div>
  )
}

export default function RevenueChart({ transactions, dark }) {
  const data = getRevenueByMonth(transactions)

  return (
    <div className={clsx('rounded-2xl p-5', dark ? 'card-dark' : 'card-light')}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-semibold text-sm">Revenue Overview</h3>
          <p className={clsx('text-xs mt-0.5', dark ? 'text-slate-500' : 'text-slate-400')}>Last 7 months</p>
        </div>
        <span className={clsx('text-xs px-3 py-1 rounded-full font-medium', dark ? 'bg-indigo-500/15 text-indigo-400' : 'bg-indigo-50 text-indigo-600')}>Revenue</span>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="rg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={dark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.05)'} />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: dark ? '#64748b' : '#94a3b8' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: dark ? '#64748b' : '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
          <Tooltip content={<CustomTooltip dark={dark} />} />
          <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2.5} fill="url(#rg)" dot={{ fill: '#6366f1', r: 3, strokeWidth: 0 }} activeDot={{ r: 5, fill: '#818cf8' }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
