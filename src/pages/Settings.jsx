import { useState } from 'react'
import clsx from 'clsx'
import { Save, Trash2, RefreshCw } from 'lucide-react'
import { seedIfEmpty, saveTransactions } from '../data/seed.js'

export default function Settings({ dark, txData }) {
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState({ company: 'Hyvaroo Labs', currency: 'USD', email: 'hello@hyvaroolabs.com', timezone: 'Asia/Jakarta' })

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000) }
  const handleClear = () => { if (confirm('Clear all transaction data?')) { saveTransactions([]); txData.add && window.location.reload() } }
  const handleReseed = () => { saveTransactions([]); localStorage.removeItem('hf_transactions'); seedIfEmpty(); window.location.reload() }

  const inputCls = clsx(
    'w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-all border focus:border-indigo-500',
    dark ? 'bg-white/5 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
  )
  const labelCls = clsx('block text-xs font-semibold mb-1.5', dark ? 'text-slate-400' : 'text-slate-600')
  const sectionCls = clsx('rounded-2xl p-6 space-y-5', dark ? 'card-dark' : 'card-light')

  return (
    <div className="max-w-2xl space-y-6 animate-fadeslide">
      <div>
        <h1 className="text-xl font-bold">Settings</h1>
        <p className={clsx('text-sm mt-0.5', dark ? 'text-slate-500' : 'text-slate-400')}>Manage your dashboard preferences.</p>
      </div>

      <div className={sectionCls}>
        <h2 className="font-semibold text-sm">Company Profile</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[['company','Company Name'],['email','Email'],['currency','Currency'],['timezone','Timezone']].map(([k,l]) => (
            <div key={k}>
              <label className={labelCls}>{l}</label>
              <input className={inputCls} value={form[k]} onChange={e => setForm(f => ({...f,[k]:e.target.value}))} />
            </div>
          ))}
        </div>
        <button onClick={handleSave} className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:opacity-90 transition-all shadow-md shadow-indigo-500/20">
          <Save size={15} /> {saved ? 'Saved!' : 'Save Changes'}
        </button>
      </div>

      <div className={sectionCls}>
        <h2 className="font-semibold text-sm">About This Dashboard</h2>
        {[['Product','Hyvaroo Finance Dashboard'],['Version','1.0.0'],['Built by','Hyvaroo Labs'],['Stack','React + Vite + TailwindCSS'],['Data Storage','localStorage (browser)']].map(([k,v]) => (
          <div key={k} className={clsx('flex justify-between py-2 border-b text-sm', dark ? 'border-white/5' : 'border-black/5')}>
            <span className={dark ? 'text-slate-500' : 'text-slate-400'}>{k}</span>
            <span className="font-medium">{v}</span>
          </div>
        ))}
      </div>

      <div className={clsx('rounded-2xl p-6 space-y-4 border', dark ? 'border-red-500/20 bg-red-500/5' : 'border-red-100 bg-red-50')}>
        <h2 className="font-semibold text-sm text-red-400">Danger Zone</h2>
        <div className="flex flex-wrap gap-3">
          <button onClick={handleReseed} className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border border-indigo-500/40 text-indigo-400 hover:bg-indigo-500/10 transition-colors">
            <RefreshCw size={13} /> Reset Demo Data
          </button>
          <button onClick={handleClear} className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border border-red-500/40 text-red-400 hover:bg-red-500/10 transition-colors">
            <Trash2 size={13} /> Clear All Data
          </button>
        </div>
      </div>
    </div>
  )
}
