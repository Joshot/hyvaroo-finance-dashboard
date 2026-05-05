const STORAGE_KEY = 'hf_transactions'

const names = ['Stripe Inc.','Shopify Merchant','AWS Services','Vercel Pro','Digital Ocean','Twilio API','SendGrid','Figma Team','GitHub Copilot','Linear App','Notion Workspace','Slack Business']
const statuses = ['success','success','success','success','pending','failed']

function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min }

export function seedIfEmpty() {
  const existing = localStorage.getItem(STORAGE_KEY)
  if (existing) return
  const now = Date.now()
  const txns = []
  for (let i = 0; i < 48; i++) {
    const daysAgo = rand(0, 179)
    txns.push({
      id: `txn_${i}_${Date.now()}`,
      name: names[rand(0, names.length - 1)],
      amount: rand(120, 9800),
      status: statuses[rand(0, statuses.length - 1)],
      date: new Date(now - daysAgo * 86400000).toISOString(),
      category: ['SaaS','Infrastructure','Marketing','Tools'][rand(0,3)],
    })
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(txns))
}

export function getTransactions() {
  seedIfEmpty()
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [] }
  catch { return [] }
}

export function saveTransactions(txns) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(txns))
}

export function addTransaction(txn) {
  const txns = getTransactions()
  const newTxn = { ...txn, id: `txn_${Date.now()}`, date: new Date().toISOString() }
  txns.unshift(newTxn)
  saveTransactions(txns)
  return newTxn
}

export function deleteTransaction(id) {
  const txns = getTransactions().filter(t => t.id !== id)
  saveTransactions(txns)
}

export function getRevenueByMonth(txns) {
  const months = {}
  txns.filter(t => t.status === 'success').forEach(t => {
    const d = new Date(t.date)
    const key = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`
    months[key] = (months[key] || 0) + t.amount
  })
  return Object.entries(months)
    .sort(([a],[b]) => a.localeCompare(b))
    .slice(-7)
    .map(([k,v]) => ({
      month: new Date(k+'-01').toLocaleString('default',{month:'short'}),
      revenue: v,
    }))
}

export function getTransactionsByDay(txns) {
  const days = {}
  txns.forEach(t => {
    const d = new Date(t.date)
    const key = `${d.getMonth()+1}/${d.getDate()}`
    days[key] = (days[key] || 0) + 1
  })
  return Object.entries(days).slice(-14).map(([k,v]) => ({ day: k, count: v }))
}
