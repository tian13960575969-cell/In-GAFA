import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, BookOpen, Calendar, Zap, X, ShieldAlert } from 'lucide-react'
import { Activity, Course } from '../types'
import { PillButton } from './ui'
import { clsx } from 'clsx'

interface ConflictCheckModalProps {
  activity: Activity | null
  courseConflicts: Course[]
  activityConflicts: string[]
  onConfirm: () => void     // 强制添加（有冲突时）
  onSoftHold: () => void    // Soft Hold
  onCancel: () => void      // 取消
}

export const ConflictCheckModal = ({
  activity,
  courseConflicts,
  activityConflicts,
  onConfirm,
  onSoftHold,
  onCancel,
}: ConflictCheckModalProps) => {
  const hasConflict = courseConflicts.length > 0 || activityConflicts.length > 0
  const noConflict = !hasConflict

  return (
    <AnimatePresence>
      {activity && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50"
            onClick={onCancel}
          />

          {/* Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 max-w-[430px] mx-auto"
          >
            <div className="glass-surface-heavy rounded-t-3xl overflow-hidden">
              {/* Top stripe — color by conflict level */}
              <div
                className="h-1 w-full"
                style={{
                  background: hasConflict
                    ? 'linear-gradient(90deg, #FB7185, #FB718540)'
                    : 'linear-gradient(90deg, #34D399, #34D39940)',
                }}
              />

              <div className="px-5 pt-4 pb-10">
                {/* Handle + close */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-1 bg-border-soft rounded-full" />
                  <button
                    onClick={onCancel}
                    className="w-7 h-7 rounded-full bg-glass-md flex items-center justify-center"
                  >
                    <X className="w-3.5 h-3.5 text-text-dim" />
                  </button>
                </div>

                {/* Icon + title */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={clsx(
                      'w-10 h-10 rounded-2xl flex items-center justify-center shrink-0',
                      hasConflict ? 'bg-rose-dim' : 'bg-mint-dim'
                    )}
                    style={{ border: `1px solid ${hasConflict ? 'rgba(251,113,133,0.3)' : 'rgba(52,211,153,0.3)'}` }}
                  >
                    {hasConflict
                      ? <AlertTriangle className="w-5 h-5 text-rose" />
                      : <Zap className="w-5 h-5 text-mint" />
                    }
                  </div>
                  <div>
                    <h2 className="text-heading text-text-primary">
                      {hasConflict ? '时间冲突检测' : '时间检测通过'}
                    </h2>
                    <p className="text-caption text-text-dim">
                      {hasConflict ? '以下时段存在冲突' : '该时段无冲突，可直接加入'}
                    </p>
                  </div>
                </div>

                {/* Activity info */}
                <div
                  className="flex items-center gap-3 p-3 rounded-2xl mb-4"
                  style={{
                    background: `${activity.coverColor}10`,
                    border: `1px solid ${activity.coverColor}25`,
                  }}
                >
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: `${activity.coverColor}20` }}
                  >
                    <Calendar className="w-3.5 h-3.5" style={{ color: activity.coverColor }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-caption text-text-primary font-medium truncate">{activity.title}</p>
                    <p className="text-micro text-text-dim">
                      {activity.startTime.toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' })}
                      &nbsp;{String(activity.startTime.getHours()).padStart(2,'0')}:{String(activity.startTime.getMinutes()).padStart(2,'0')}
                      &nbsp;–&nbsp;
                      {String(activity.endTime.getHours()).padStart(2,'0')}:{String(activity.endTime.getMinutes()).padStart(2,'0')}
                    </p>
                  </div>
                </div>

                {/* Course conflicts */}
                {courseConflicts.length > 0 && (
                  <div className="mb-3">
                    <p className="text-micro text-text-ghost uppercase tracking-widest mb-2">课程冲突</p>
                    <div className="space-y-1.5">
                      {courseConflicts.map(c => (
                        <div
                          key={c.id}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-rose-dim"
                          style={{ border: '1px solid rgba(251,113,133,0.2)' }}
                        >
                          <BookOpen className="w-3.5 h-3.5 text-rose shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="text-caption text-rose font-medium truncate">{c.name}</p>
                            <p className="text-micro text-rose/70">{c.location} · {c.teacher}</p>
                          </div>
                          <AlertTriangle className="w-3 h-3 text-rose/60 shrink-0" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Activity conflicts */}
                {activityConflicts.length > 0 && (
                  <div className="mb-4">
                    <p className="text-micro text-text-ghost uppercase tracking-widest mb-2">活动冲突</p>
                    <div className="space-y-1.5">
                      {activityConflicts.map((title, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl"
                          style={{
                            background: 'rgba(251,191,36,0.08)',
                            border: '1px solid rgba(251,191,36,0.2)',
                          }}
                        >
                          <Calendar className="w-3.5 h-3.5 text-amber shrink-0" />
                          <p className="text-caption text-amber truncate flex-1">{title}</p>
                          <AlertTriangle className="w-3 h-3 text-amber/60 shrink-0" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Conflict warning text */}
                {hasConflict && (
                  <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-dim/50 mb-5">
                    <ShieldAlert className="w-3.5 h-3.5 text-rose shrink-0 mt-0.5" />
                    <p className="text-micro text-rose/80 leading-relaxed">
                      强制添加后，该活动将以「冲突」状态进入时间轴，系统不会阻止你，但会持续提醒该冲突。
                    </p>
                  </div>
                )}

                {/* CTAs */}
                <div className="space-y-2.5">
                  {noConflict && (
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      onClick={onConfirm}
                      className="w-full py-3.5 rounded-full flex items-center justify-center gap-2 text-subheading text-white font-medium"
                      style={{ background: `linear-gradient(135deg, ${activity.coverColor}CC, ${activity.coverColor}88)` }}
                    >
                      <Zap className="w-4 h-4" />
                      锁入时间轴
                    </motion.button>
                  )}

                  {hasConflict && (
                    <>
                      <PillButton
                        className="w-full justify-center flex items-center gap-2"
                        variant="soft"
                        size="lg"
                        onClick={onSoftHold}
                      >
                        <Calendar className="w-4 h-4" />
                        Soft Hold（保留未来选择权）
                      </PillButton>
                      <PillButton
                        className="w-full justify-center flex items-center gap-2"
                        variant="danger"
                        size="lg"
                        onClick={onConfirm}
                      >
                        <AlertTriangle className="w-4 h-4" />
                        强制加入（我知道有冲突）
                      </PillButton>
                    </>
                  )}

                  <PillButton
                    className="w-full justify-center"
                    variant="ghost"
                    size="lg"
                    onClick={onCancel}
                  >
                    取消
                  </PillButton>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
