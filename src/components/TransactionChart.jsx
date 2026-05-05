import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { getTransactionsByDay } from '../data/seed.js'
import clsx from 'clsx'

const CustomTooltip = ({ active, payload, label, dark }) => {
  if (!active || !payload?.length) return null
  return (
    <div className={clsx('px-4 py-3 rounded-xl text-sm shadow-2xl border', dark ? 'bg-[#1a2235] border-white/10 text-white' : 'bg-white border-black/8')}>
      <p className={clsx('font-semibold mb-1', dark ? 'text-slate-300' : 'text-slate-700')}>{label}</p>
      <p className="text-blue-400 font-bold">{payload[0].value} txns</p>
    </div>
  )
}

export default function TransactionChart({ transactions, dark }) {
  const data = getTransactionsByDay(transactions)
  const maxVal = Math.max(...data.map(d => d.count))

  return (
    <div className={clsx('rounded-2xl p-5', dark ? 'card-dark' : 'card-light')}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-semibold text-sm">Daily Transactions</h3>
          <p className={clsx('text-xs mt-0.5', dark ? 'text-slate-500' : 'text-slate-400')}>Last 14 days</p>
        </div>
        <span className={clsx('text-xs px-3 py-1 rounded-full font-medium', dark ? 'bg-blue-500/15 text-blue-400' : 'bg-blue-50 text-blue-600')}>Volume</span>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={dark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.05)'} vertical={false} />
          <XAxis dataKey="day" tick={{ fontSize: 10, fill: dark ? '#64748b' : '#94a3b8' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: dark ? '#64748b' : '#94a3b8' }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip dark={dark} />} />
          <Bar dataKey="count" radius={[6, 6, 0, 0]}>
            {data.map((d, i) => (
              <Cell key={i} fill={d.count === maxVal ? '#3b82f6' : dark ? 'rgba(99,102,241,0.35)' : 'rgba(99,102,241,0.2)'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
