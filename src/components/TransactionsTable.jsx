import { Trash2, CheckCircle, Clock, XCircle } from 'lucide-react'
import clsx from 'clsx'

const STATUS = {
  success: { label: 'Success', Icon: CheckCircle, cls: 'text-green-400 bg-green-400/10', dot: 'bg-green-400' },
  pending: { label: 'Pending', Icon: Clock, cls: 'text-yellow-400 bg-yellow-400/10', dot: 'bg-yellow-400' },
  failed: { label: 'Failed', Icon: XCircle, cls: 'text-red-400 bg-red-400/10', dot: 'bg-red-400' },
}

export default function TransactionsTable({ transactions, onDelete, dark, limit }) {
  const rows = limit ? transactions.slice(0, limit) : transactions

  return (
    <div className="overflow-x-auto rounded-2xl">
      <table className="w-full text-sm">
        <thead>
          <tr className={clsx(dark ? 'border-b border-white/5' : 'border-b border-black/5')}>
            {['Date','Name','Category','Amount','Status',''].map(h => (
              <th key={h} className={clsx('px-4 py-3 text-left font-semibold text-xs uppercase tracking-wider', dark ? 'text-slate-600' : 'text-slate-400')}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y">
          {rows.map((t, i) => {
            const s = STATUS[t.status] || STATUS.pending
            return (
              <tr
                key={t.id}
                className={clsx(
                  'transition-colors group',
                  dark ? 'divide-white/3 hover:bg-white/2' : 'divide-black/4 hover:bg-slate-50'
                )}
                style={{ animationDelay: `${i * 30}ms` }}
              >
                <td className={clsx('px-4 py-3 text-xs whitespace-nowrap', dark ? 'text-slate-500' : 'text-slate-400')}>
                  {new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: '2-digit' })}
                </td>
                <td className={clsx('px-4 py-3 font-medium whitespace-nowrap', dark ? 'text-slate-200' : 'text-slate-800')}>{t.name}</td>
                <td className="px-4 py-3">
                  <span className={clsx('text-xs px-2.5 py-1 rounded-full font-medium', dark ? 'bg-white/5 text-slate-400' : 'bg-slate-100 text-slate-500')}>{t.category}</span>
                </td>
                <td className={clsx('px-4 py-3 font-semibold whitespace-nowrap', t.status === 'failed' ? 'text-red-400' : t.status === 'pending' ? (dark ? 'text-yellow-400' : 'text-yellow-600') : (dark ? 'text-green-400' : 'text-green-600'))}>
                  ${t.amount.toLocaleString()}
                </td>
                <td className="px-4 py-3">
                  <span className={clsx('inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium', s.cls)}>
                    <span className={clsx('w-1.5 h-1.5 rounded-full', s.dot)} />
                    {s.label}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {onDelete && (
                    <button
                      onClick={() => onDelete(t.id)}
                      className={clsx('opacity-0 group-hover:opacity-100 p-1.5 rounded-lg transition-all', dark ? 'hover:bg-red-500/15 text-slate-600 hover:text-red-400' : 'hover:bg-red-50 text-slate-300 hover:text-red-500')}
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      {rows.length === 0 && (
        <div className={clsx('text-center py-16', dark ? 'text-slate-600' : 'text-slate-400')}>
          <p className="text-sm">No transactions yet.</p>
        </div>
      )}
    </div>
  )
}
