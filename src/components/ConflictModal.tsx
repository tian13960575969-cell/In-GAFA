import { motion, AnimatePresence } from 'framer-motion'
import { X, AlertTriangle, Clock, Zap } from 'lucide-react'
import { useStore } from '../store'
import { PillButton } from './ui'

export const ConflictModal = () => {
  const { showConflictModal, setShowConflictModal, conflictContext, timeBlocks, updateTimeBlockStatus } = useStore()

  const block = timeBlocks.find(tb => tb.activityId === conflictContext?.activityId)

  const handleSoftHold = () => {
    if (block) updateTimeBlockStatus(block.id, 'soft_hold')
    setShowConflictModal(false)
  }

  const handleCancel = () => {
    if (block) updateTimeBlockStatus(block.id, 'canceled')
    setShowConflictModal(false)
  }

  return (
    <AnimatePresence>
      {showConflictModal && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            onClick={() => setShowConflictModal(false)}
          />
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 max-w-[430px] mx-auto"
          >
            <div className="glass-surface-heavy rounded-t-3xl p-6 pb-10">
              {/* Handle */}
              <div className="w-10 h-1 bg-border-soft rounded-full mx-auto mb-6" />

              {/* Icon */}
              <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-rose-dim border border-rose/30 mb-4">
                <AlertTriangle className="w-5 h-5 text-rose" />
              </div>

              <h2 className="text-heading text-text-primary mb-2">时间冲突检测</h2>
              <p className="text-body text-text-secondary mb-1">
                系统发现该活动与你的课程冲突：
              </p>
              <div className="mt-3 mb-5 p-3 rounded-xl bg-glass border border-border-dim">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-rose shrink-0" />
                  <span className="text-caption text-rose">{conflictContext?.conflictLabel}</span>
                </div>
              </div>

              <p className="text-caption text-text-dim mb-6">
                系统不会阻止你。你可以继续保留这个未来选项，时间块将以「Soft Hold」状态保留，待你之后决定。
              </p>

              <div className="space-y-2.5">
                <PillButton
                  className="w-full justify-center flex items-center gap-2"
                  variant="soft"
                  size="lg"
                  onClick={handleSoftHold}
                >
                  <Zap className="w-4 h-4" />
                  继续 Soft Hold（保留未来选择权）
                </PillButton>
                <PillButton
                  className="w-full justify-center"
                  variant="ghost"
                  size="lg"
                  onClick={handleCancel}
                >
                  放弃这个活动
                </PillButton>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
