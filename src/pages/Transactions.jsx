import { useState } from 'react'
import { Plus, Filter } from 'lucide-react'
import clsx from 'clsx'
import TransactionsTable from '../components/TransactionsTable.jsx'
import AddTransactionModal from '../components/AddTransactionModal.jsx'

export default function Transactions({ dark, txData }) {
  const { transactions, add, remove, stats } = txData
  const [modal, setModal] = useState(false)
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' ? transactions : transactions.filter(t => t.status === filter)

  return (
    <div className="space-y-6 animate-fadeslide">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold">Transactions</h1>
          <p className={clsx('text-sm mt-0.5', dark ? 'text-slate-500' : 'text-slate-400')}>{transactions.length} total records</p>
        </div>
        <button onClick={() => setModal(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:opacity-90 shadow-lg shadow-indigo-500/20 self-start">
          <Plus size={16} /> New Transaction
        </button>
      </div>

      {/* Status summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Success', val: stats.successCount, c: 'text-green-400', bg: dark ? 'bg-green-400/8 border-green-400/20' : 'bg-green-50 border-green-100' },
          { label: 'Pending', val: stats.pendingCount, c: 'text-yellow-400', bg: dark ? 'bg-yellow-400/8 border-yellow-400/20' : 'bg-yellow-50 border-yellow-100' },
          { label: 'Failed',  val: stats.failedCount,  c: 'text-red-400', bg: dark ? 'bg-red-400/8 border-red-400/20' : 'bg-red-50 border-red-100' },
        ].map(({ label, val, c, bg }) => (
          <div key={label} className={clsx('rounded-xl p-4 border text-center', bg)}>
            <p className={clsx('text-2xl font-bold', c)}>{val}</p>
            <p className={clsx('text-xs mt-0.5', dark ? 'text-slate-500' : 'text-slate-400')}>{label}</p>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className={clsx('flex items-center gap-1 p-1 rounded-xl w-fit', dark ? 'bg-white/5' : 'bg-slate-100')}>
        {['all','success','pending','failed'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={clsx(
              'px-4 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all',
              filter === f
                ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md'
                : dark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-700'
            )}
          >{f}</button>
        ))}
      </div>

      {/* Table */}
      <div className={clsx('rounded-2xl overflow-hidden', dark ? 'card-dark' : 'card-light')}>
        <TransactionsTable transactions={filtered} onDelete={remove} dark={dark} />
      </div>

      {modal && <AddTransactionModal onClose={() => setModal(false)} onAdd={add} dark={dark} />}
    </div>
  )
}
