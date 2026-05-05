import { useEffect, useState } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import clsx from 'clsx'

function useCountUp(target, duration = 1200) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1)
      const ease = 1 - Math.pow(1 - p, 4)
      setVal(Math.floor(ease * target))
      if (p < 1) requestAnimationFrame(tick)
      else setVal(target)
    }
    requestAnimationFrame(tick)
  }, [target, duration])
  return val
}

export default function StatCard({ label, value, prefix='', suffix='', change, changeLabel, Icon, gradient, dark }) {
  const numVal = typeof value === 'number' ? value : parseFloat(value) || 0
  const animated = useCountUp(numVal)
  const positive = parseFloat(change) >= 0

  return (
    <div className={clsx(
      'relative rounded-2xl p-5 overflow-hidden group cursor-default transition-all duration-300',
      dark ? 'card-dark' : 'card-light'
    )}>
      {/* Gradient glow bg */}
      <div className={clsx('absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl', gradient)} />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-3">
          <div className={clsx('p-2.5 rounded-xl', dark ? 'bg-white/5' : 'bg-slate-100')}>
            <Icon size={20} className="text-indigo-400" />
          </div>
          {change !== undefined && (
            <div className={clsx(
              'flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold',
              positive
                ? dark ? 'bg-green-500/15 text-green-400' : 'bg-green-50 text-green-600'
                : dark ? 'bg-red-500/15 text-red-400' : 'bg-red-50 text-red-600'
            )}>
              {positive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
              {positive ? '+' : ''}{change}%
            </div>
          )}
        </div>

        <p className={clsx('text-2xl font-bold tracking-tight animate-count', dark ? 'text-white' : 'text-slate-900')}>
          {prefix}{typeof value === 'number' ? animated.toLocaleString() : value}{suffix}
        </p>
        <p className={clsx('text-xs mt-1 font-medium', dark ? 'text-slate-500' : 'text-slate-400')}>{label}</p>
        {changeLabel && <p className={clsx('text-[11px] mt-1', dark ? 'text-slate-600' : 'text-slate-300')}>{changeLabel}</p>}
      </div>
    </div>
  )
}
