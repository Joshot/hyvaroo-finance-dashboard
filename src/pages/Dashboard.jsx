import { useState } from 'react'
import { DollarSign, TrendingUp, Users, Zap, Plus } from 'lucide-react'
import clsx from 'clsx'
import StatCard from '../components/StatCard.jsx'
import RevenueChart from '../components/RevenueChart.jsx'
import TransactionChart from '../components/TransactionChart.jsx'
import TransactionsTable from '../components/TransactionsTable.jsx'
import AddTransactionModal from '../components/AddTransactionModal.jsx'

export default function Dashboard({ dark, txData }) {
  const { transactions, add, stats } = txData
  const [modal, setModal] = useState(false)

  const cards = [
    { label: 'Total Revenue', value: stats.totalRevenue, prefix: '$', change: stats.growth, changeLabel: 'vs last month', Icon: DollarSign, gradient: 'bg-gradient-to-br from-blue-500/10 to-indigo-500/5' },
    { label: 'Monthly Growth', value: Math.abs(parseFloat(stats.growth) || 0), suffix: '%', change: stats.growth, changeLabel: 'month over month', Icon: TrendingUp, gradient: 'bg-gradient-to-br from-purple-500/10 to-pink-500/5' },
    { label: 'Active Users', value: stats.activeUsers, change: 8.2, changeLabel: 'new this week', Icon: Users, gradient: 'bg-gradient-to-br from-green-500/10 to-emerald-500/5' },
    { label: 'Transactions', value: stats.totalTransactions, change: stats.successCount > 0 ? ((stats.successCount / stats.totalTransactions) * 100).toFixed(0) : 0, changeLabel: `${stats.successCount} success · ${stats.failedCount} failed`, Icon: Zap, gradient: 'bg-gradient-to-br from-orange-500/10 to-amber-500/5' },
  ]

  return (
    <div className="space-y-6 animate-fadeslide">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Dashboard</h1>
          <p className={clsx('text-sm mt-0.5', dark ? 'text-slate-500' : 'text-slate-400')}>Welcome back — here's your financial overview.</p>
        </div>
        <button
          onClick={() => setModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:opacity-90 transition-all shadow-lg shadow-indigo-500/25"
        >
          <Plus size={16} /> Add Transaction
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((c, i) => (
          <div key={c.label} style={{ animationDelay: `${i * 80}ms` }} className="animate-fadeslide">
            <StatCard {...c} dark={dark} />
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RevenueChart transactions={transactions} dark={dark} />
        <TransactionChart transactions={transactions} dark={dark} />
      </div>

      {/* Recent Transactions */}
      <div className={clsx('rounded-2xl overflow-hidden', dark ? 'card-dark' : 'card-light')}>
        <div className={clsx('flex items-center justify-between px-5 py-4 border-b', dark ? 'border-white/5' : 'border-black/5')}>
          <div>
            <h3 className="font-semibold text-sm">Recent Transactions</h3>
            <p className={clsx('text-xs mt-0.5', dark ? 'text-slate-500' : 'text-slate-400')}>Last 8 entries</p>
          </div>
        </div>
        <TransactionsTable transactions={transactions} onDelete={null} dark={dark} limit={8} />
      </div>

      {modal && <AddTransactionModal onClose={() => setModal(false)} onAdd={add} dark={dark} />}
    </div>
  )
}
