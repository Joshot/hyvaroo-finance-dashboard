import clsx from 'clsx'
import RevenueChart from '../components/RevenueChart.jsx'
import TransactionChart from '../components/TransactionChart.jsx'
import { getRevenueByMonth } from '../data/seed.js'

export default function Analytics({ dark, txData }) {
  const { transactions, stats } = txData
  const monthly = getRevenueByMonth(transactions)
  const peak = monthly.reduce((a,b) => b.revenue > a.revenue ? b : a, monthly[0] || { month: 'N/A', revenue: 0 })
  const successRate = stats.totalTransactions ? ((stats.successCount / stats.totalTransactions) * 100).toFixed(1) : 0

  const kpis = [
    { label: 'Peak Month', val: peak.month, sub: `$${peak.revenue?.toLocaleString()}`, c: 'text-blue-400' },
    { label: 'Success Rate', val: `${successRate}%`, sub: `${stats.successCount} successful`, c: 'text-green-400' },
    { label: 'Avg Transaction', val: `$${stats.totalTransactions ? Math.floor(stats.totalRevenue / stats.successCount || 0).toLocaleString() : 0}`, sub: 'per success', c: 'text-purple-400' },
    { label: 'Failed Rate', val: `${stats.totalTransactions ? ((stats.failedCount / stats.totalTransactions)*100).toFixed(1) : 0}%`, sub: `${stats.failedCount} failed`, c: 'text-red-400' },
  ]

  return (
    <div className="space-y-6 animate-fadeslide">
      <div>
        <h1 className="text-xl font-bold">Analytics</h1>
        <p className={clsx('text-sm mt-0.5', dark ? 'text-slate-500' : 'text-slate-400')}>In-depth performance breakdown.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map(({ label, val, sub, c }) => (
          <div key={label} className={clsx('rounded-2xl p-5', dark ? 'card-dark' : 'card-light')}>
            <p className={clsx('text-2xl font-bold', c)}>{val}</p>
            <p className={clsx('text-sm font-semibold mt-1', dark ? 'text-slate-300' : 'text-slate-700')}>{label}</p>
            <p className={clsx('text-xs mt-0.5', dark ? 'text-slate-600' : 'text-slate-400')}>{sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RevenueChart transactions={transactions} dark={dark} />
        <TransactionChart transactions={transactions} dark={dark} />
      </div>

      {/* Category breakdown */}
      <div className={clsx('rounded-2xl p-5', dark ? 'card-dark' : 'card-light')}>
        <h3 className="font-semibold text-sm mb-4">Category Breakdown</h3>
        <div className="space-y-3">
          {['SaaS','Infrastructure','Marketing','Tools'].map(cat => {
            const catTxns = transactions.filter(t => t.category === cat && t.status === 'success')
            const rev = catTxns.reduce((s,t) => s+t.amount, 0)
            const pct = stats.totalRevenue ? (rev / stats.totalRevenue * 100).toFixed(0) : 0
            return (
              <div key={cat}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className={clsx('font-medium', dark ? 'text-slate-300' : 'text-slate-700')}>{cat}</span>
                  <span className={dark ? 'text-slate-500' : 'text-slate-400'}>${rev.toLocaleString()} ({pct}%)</span>
                </div>
                <div className={clsx('h-1.5 rounded-full overflow-hidden', dark ? 'bg-white/5' : 'bg-slate-100')}>
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-700"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
