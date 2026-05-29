import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { Sparkles, Bell } from 'lucide-react'
import { TimelineView } from '../components/TimelineView'
import { useStore } from '../store'

export const TimeOSPage = () => {
  const { aiInsights, timeBlocks } = useStore()
  const now = new Date()
  const topInsight = aiInsights.find(i => i.type === 'recall') || aiInsights[0]

  const lockedCount = timeBlocks.filter(tb => tb.status === 'locked').length
  const softCount = timeBlocks.filter(tb => tb.status === 'soft_hold').length

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="pt-safe px-5 pb-4 shrink-0">
        <div className="flex items-start justify-between mb-4">
          <div>
            <motion.p
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-micro text-text-ghost uppercase tracking-widest mb-1"
            >
              {format(now, 'yyyy · M月d日 EEEE', { locale: zhCN })}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="text-title text-text-primary font-light"
            >
              你的未来时间轴
            </motion.h1>
          </div>
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="w-9 h-9 rounded-xl glass-surface flex items-center justify-center relative"
          >
            <Bell className="w-4 h-4 text-text-secondary" />
            {aiInsights.filter(i => i.type === 'recall').length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-pulse" />
            )}
          </motion.button>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="flex items-center gap-2 mb-4"
        >
          <div className="flex-1 rounded-xl glass-surface px-3 py-2 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-pulse" />
            <span className="text-caption text-text-secondary">{lockedCount} 已锁定</span>
          </div>
          <div className="flex-1 rounded-xl glass-surface px-3 py-2 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-aurora animate-pulse" />
            <span className="text-caption text-text-secondary">{softCount} Soft Hold</span>
          </div>
          <div className="flex-1 rounded-xl glass-surface px-3 py-2 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-mint" />
            <span className="text-caption text-text-secondary">{timeBlocks.length} 总计</span>
          </div>
        </motion.div>

        {/* AI Recall Banner */}
        {topInsight && topInsight.type === 'recall' && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="p-3.5 rounded-2xl border border-pulse/20 bg-pulse-dim flex items-start gap-3"
          >
            <div className="w-7 h-7 rounded-lg bg-pulse/20 flex items-center justify-center shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-pulse" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-caption text-pulse font-medium mb-0.5">{topInsight.title}</p>
              <p className="text-micro text-pulse/70">{topInsight.body}</p>
            </div>
          </motion.div>
        )}
      </div>

      {/* Divider */}
      <div className="h-px bg-border-dim mx-5 mb-4 shrink-0" />

      {/* Timeline */}
      <TimelineView />
    </div>
  )
}
