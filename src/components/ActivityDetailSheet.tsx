import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { X, MapPin, Users, Sparkles, Clock, Heart, Zap } from 'lucide-react'
import { useStore } from '../store'
import { StatusBadge, Tag, PillButton, InterestDots } from './ui'
import { ConflictCheckModal } from './ConflictCheckModal'
import { detectCourseConflicts, detectActivityConflicts } from '../data/courses'
import { Activity, Course } from '../types'

export const ActivityDetailSheet = () => {
  const { activities, selectedActivityId, setSelectedActivityId, commitTimeBlock, timeBlocks } = useStore()
  const [pendingActivity, setPendingActivity] = useState<Activity | null>(null)
  const [courseConflicts, setCourseConflicts] = useState<Course[]>([])
  const [activityConflicts, setActivityConflicts] = useState<string[]>([])

  const activity = activities.find(a => a.id === selectedActivityId)
  const existingBlock = timeBlocks.find(tb => tb.activityId === selectedActivityId)

  if (!activity) return null

  const handleCapture = () => {
    const cc = detectCourseConflicts(activity.startTime, activity.endTime)
    const ac = detectActivityConflicts(activity.startTime, activity.endTime, timeBlocks, activity.id)
    setCourseConflicts(cc)
    setActivityConflicts(ac)
    setPendingActivity(activity)
    setSelectedActivityId(null)
  }

  const handleConfirm = () => {
    if (!pendingActivity) return
    const labels = [...courseConflicts.map(c => c.name), ...activityConflicts]
    commitTimeBlock(pendingActivity, labels.length > 0 ? 'conflict' : 'locked', labels)
    setPendingActivity(null)
  }

  const handleSoftHold = () => {
    if (!pendingActivity) return
    const labels = [...courseConflicts.map(c => c.name), ...activityConflicts]
    commitTimeBlock(pendingActivity, 'soft_hold', labels)
    setPendingActivity(null)
  }

  return (
    <AnimatePresence>
      {selectedActivityId && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/75 backdrop-blur-md z-40"
            onClick={() => setSelectedActivityId(null)}
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-40 max-w-[430px] mx-auto overflow-y-auto max-h-[90vh] scrollbar-none"
          >
            <div className="glass-surface-heavy rounded-t-3xl">
              {/* Color banner */}
              <div
                className="h-1.5 rounded-t-3xl"
                style={{ background: `linear-gradient(90deg, ${activity.coverColor}80, ${activity.coverColor}30)` }}
              />

              {/* Handle + close */}
              <div className="flex items-center justify-between px-5 pt-4 pb-2">
                <div className="w-10 h-1 bg-border-soft rounded-full mx-auto" />
              </div>
              <button
                onClick={() => setSelectedActivityId(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-glass-md flex items-center justify-center"
              >
                <X className="w-4 h-4 text-text-dim" />
              </button>

              <div className="px-5 pb-10">
                {/* Tags */}
                <div className="flex items-center gap-1.5 flex-wrap mb-3">
                  {activity.tags.slice(0, 3).map(t => <Tag key={t} label={t} />)}
                  {activity.interestLevel && <InterestDots level={activity.interestLevel} />}
                </div>

                {/* Title */}
                <h2 className="text-title text-text-primary mb-2 font-light">{activity.title}</h2>

                {/* Time + location */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-text-dim shrink-0" />
                    <span className="text-body text-text-secondary">
                      {format(activity.startTime, 'M月d日 EEEE HH:mm', { locale: zhCN })} – {format(activity.endTime, 'HH:mm')}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-text-dim shrink-0" />
                    <span className="text-body text-text-secondary">{activity.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-3.5 h-3.5 text-text-dim shrink-0" />
                    <span className="text-body text-text-secondary">
                      {activity.attendeeCount}/{activity.maxAttendees} 人已感兴趣
                    </span>
                    <div className="flex-1 h-0.5 rounded-full bg-glass-md overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          background: activity.coverColor,
                          width: `${((activity.attendeeCount || 0) / (activity.maxAttendees || 1)) * 100}%`,
                          opacity: 0.6
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-body text-text-secondary leading-relaxed mb-5">{activity.description}</p>

                {/* AI Reason */}
                {activity.aiReason && (
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-pulse-dim border border-pulse/20 mb-5">
                    <Sparkles className="w-3.5 h-3.5 text-pulse shrink-0 mt-0.5" />
                    <p className="text-caption text-pulse leading-relaxed">{activity.aiReason}</p>
                  </div>
                )}

                {/* Status if already in timeline */}
                {existingBlock && (
                  <div className="flex items-center gap-2 mb-4">
                    <StatusBadge status={existingBlock.status} />
                    <span className="text-caption text-text-dim">已在你的时间轴中</span>
                  </div>
                )}

                {/* CTA */}
                {!existingBlock ? (
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={handleCapture}
                    className="w-full py-3.5 rounded-2xl flex items-center justify-center gap-2.5 text-subheading text-white font-medium"
                    style={{
                      background: `linear-gradient(135deg, ${activity.coverColor}CC, ${activity.coverColor}88)`,
                      boxShadow: `0 0 30px ${activity.coverColor}40`,
                    }}
                  >
                    <Zap className="w-4.5 h-4.5" />
                    我感兴趣 — 锁入时间轴
                  </motion.button>
                ) : (
                  <div className="w-full py-3.5 rounded-2xl flex items-center justify-center gap-2.5 text-subheading text-text-dim bg-glass border border-border-dim">
                    <Heart className="w-4.5 h-4.5" fill="currentColor" />
                    已进入你的未来时间
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}

      {/* Conflict Check Modal (triggered from this sheet) */}
      <ConflictCheckModal
        activity={pendingActivity}
        courseConflicts={courseConflicts}
        activityConflicts={activityConflicts}
        onConfirm={handleConfirm}
        onSoftHold={handleSoftHold}
        onCancel={() => setPendingActivity(null)}
      />
    </AnimatePresence>
  )
}
