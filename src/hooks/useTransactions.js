import { useState, useEffect, useCallback } from 'react'
import { getTransactions, addTransaction, deleteTransaction } from '../data/seed.js'

export default function useTransactions() {
  const [transactions, setTransactions] = useState([])

  const load = useCallback(() => {
    setTransactions(getTransactions())
  }, [])

  useEffect(() => { load() }, [load])

  const add = useCallback((txn) => {
    addTransaction(txn)
    load()
  }, [load])

  const remove = useCallback((id) => {
    deleteTransaction(id)
    load()
  }, [load])

  const stats = {
    totalRevenue: transactions.filter(t => t.status === 'success').reduce((s,t) => s + t.amount, 0),
    totalTransactions: transactions.length,
    successCount: transactions.filter(t => t.status === 'success').length,
    pendingCount: transactions.filter(t => t.status === 'pending').length,
    failedCount: transactions.filter(t => t.status === 'failed').length,
    activeUsers: Math.floor(transactions.length * 3.7 + 128),
    growth: (() => {
      const now = new Date()
      const thisMonth = transactions.filter(t => {
        const d = new Date(t.date)
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear() && t.status === 'success'
      }).reduce((s,t) => s+t.amount, 0)
      const lastMonth = transactions.filter(t => {
        const d = new Date(t.date)
        const lm = new Date(now.getFullYear(), now.getMonth()-1, 1)
        return d.getMonth() === lm.getMonth() && d.getFullYear() === lm.getFullYear() && t.status === 'success'
      }).reduce((s,t) => s+t.amount, 0)
      if (!lastMonth) return 0
      return (((thisMonth - lastMonth) / lastMonth) * 100).toFixed(1)
    })(),
  }

  return { transactions, add, remove, stats }
}
