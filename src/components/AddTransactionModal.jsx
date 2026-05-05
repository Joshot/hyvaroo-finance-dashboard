import { useState } from 'react'
import { X, Plus } from 'lucide-react'
import clsx from 'clsx'

const categories = ['SaaS', 'Infrastructure', 'Marketing', 'Tools']
const statuses = ['success', 'pending', 'failed']
const names = ['Stripe Inc.','Shopify Merchant','AWS Services','Vercel Pro','Digital Ocean','Twilio API','SendGrid','Figma Team','Custom Client']

export default function AddTransactionModal({ onClose, onAdd, dark }) {
  const [form, setForm] = useState({ name: names[0], amount: '', status: 'success', category: 'SaaS' })
  const [error, setError] = useState('')

  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) {
      setError('Please enter a valid amount.'); return
    }
    onAdd({ ...form, amount: Number(form.amount) })
    onClose()
  }

  const inputCls = clsx(
    'w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-all border focus:border-indigo-500',
    dark
      ? 'bg-white/5 border-white/10 text-white placeholder-slate-600 focus:bg-white/8'
      : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white'
  )
  const labelCls = clsx('block text-xs font-semibold mb-1.5', dark ? 'text-slate-400' : 'text-slate-600')

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className={clsx(
        'relative w-full max-w-md rounded-2xl p-6 shadow-2xl z-10 animate-fadeslide',
        dark ? 'bg-[#1a2235] border border-white/10' : 'bg-white border border-black/8'
      )}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-semibold text-base">Add Transaction</h2>
            <p className={clsx('text-xs mt-0.5', dark ? 'text-slate-500' : 'text-slate-400')}>Record a new transaction</p>
          </div>
          <button onClick={onClose} className={clsx('p-2 rounded-xl transition-colors', dark ? 'hover:bg-white/5' : 'hover:bg-slate-100')}>
            <X size={16} />
          </button>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className={labelCls}>Merchant / Name</label>
            <select name="name" value={form.name} onChange={handle} className={inputCls}>
              {names.map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          <div>
            <label className={labelCls}>Amount (USD)</label>
            <input name="amount" value={form.amount} onChange={handle} placeholder="e.g. 1200" className={inputCls} />
            {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Status</label>
              <select name="status" value={form.status} onChange={handle} className={inputCls}>
                {statuses.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase()+s.slice(1)}</option>)}
              </select>
            </div>
            <div>
              <label className={labelCls}>Category</label>
              <select name="category" value={form.category} onChange={handle} className={inputCls}>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className={clsx('flex-1 py-2.5 rounded-xl text-sm font-medium border transition-colors', dark ? 'border-white/10 hover:bg-white/5' : 'border-slate-200 hover:bg-slate-50')}>
              Cancel
            </button>
            <button type="submit" className="flex-1 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25">
              <Plus size={15} /> Add Transaction
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
