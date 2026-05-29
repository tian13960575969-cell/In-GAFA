import { motion } from 'framer-motion'
import { clsx } from 'clsx'
import { Clock, LayoutGrid, Compass, User } from 'lucide-react'
import { NavTab } from '../types'
import { useStore } from '../store'

const tabs: { id: NavTab; icon: typeof Clock; label: string }[] = [
  { id: 'timeline', icon: Clock, label: 'Time OS' },
  { id: 'discover', icon: Compass, label: '发现' },
  { id: 'schedule', icon: LayoutGrid, label: '课程表' },
  { id: 'profile', icon: User, label: '我' },
]

export const BottomNav = () => {
  const { activeTab, setActiveTab } = useStore()

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 max-w-[430px] mx-auto">
      {/* Gradient fade */}
      <div className="absolute inset-x-0 bottom-0 h-24 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, rgba(8,8,16,0.95) 40%, transparent)',
        }}
      />

      {/* Nav bar */}
      <nav className="relative glass-surface-heavy border-t border-border-dim px-6 pt-2 pb-safe flex items-center justify-around">
        {tabs.map(({ id, icon: Icon, label }) => {
          const active = activeTab === id
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={clsx(
                'flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-200 tap-highlight-none no-select',
                active ? 'text-pulse' : 'text-text-ghost'
              )}
            >
              <div className="relative">
                {active && (
                  <motion.div
                    layoutId="nav-glow"
                    className="absolute inset-0 -m-1.5 rounded-xl bg-pulse-dim"
                    transition={{ type: 'spring', damping: 30, stiffness: 400 }}
                  />
                )}
                <Icon className={clsx('w-5 h-5 relative z-10', active && 'drop-shadow-[0_0_6px_rgba(107,127,255,0.6)]')} />
              </div>
              <span className={clsx('text-micro', active ? 'text-pulse' : 'text-text-ghost')}>{label}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}
