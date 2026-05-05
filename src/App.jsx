import { useState, useEffect } from 'react'
import { seedIfEmpty } from './data/seed.js'
import Sidebar from './components/Sidebar.jsx'
import TopBar from './components/TopBar.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Transactions from './pages/Transactions.jsx'
import Analytics from './pages/Analytics.jsx'
import Settings from './pages/Settings.jsx'
import useTransactions from './hooks/useTransactions.js'

export default function App() {
  const [page, setPage] = useState('dashboard')
  const [dark, setDark] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const txData = useTransactions()

  useEffect(() => { seedIfEmpty() }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    document.body.classList.toggle('light', !dark)
  }, [dark])

  const pages = { dashboard: Dashboard, transactions: Transactions, analytics: Analytics, settings: Settings }
  const PageComponent = pages[page] || Dashboard

  return (
    <div className={`flex h-screen overflow-hidden ${dark ? 'bg-[#0B0F1A] text-slate-100' : 'bg-[#F8FAFC] text-slate-900'}`}>
      <Sidebar page={page} setPage={setPage} dark={dark} open={sidebarOpen} setOpen={setSidebarOpen} />
      {sidebarOpen && (
        <div className="fixed inset-0 z-20 bg-black/60 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar dark={dark} setDark={setDark} setSidebarOpen={setSidebarOpen} page={page} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <PageComponent dark={dark} txData={txData} />
        </main>
      </div>
    </div>
  )
}
