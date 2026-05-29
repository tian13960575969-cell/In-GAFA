import { useState } from 'react'
import { motion } from 'framer-motion'
import { format, differenceInDays } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { Sparkles, Clock, MapPin, Users, Zap, Heart } from 'lucide-react'
import { useStore } from '../store'
import { Activity, Course } from '../types'
import { Tag, InterestDots, StatusBadge } from '../components/ui'
import { ConflictCheckModal } from '../components/ConflictCheckModal'
import { detectCourseConflicts, detectActivityConflicts } from '../data/courses'
import { clsx } from 'clsx'

// ── 冲突预检 hook ─────────────────────────────────────────────────
function useConflictCheck() {
  const { timeBlocks, commitTimeBlock } = useStore()
  const [pendingActivity, setPendingActivity] = useState<Activity | null>(null)
  const [courseConflicts, setCourseConflicts] = useState<Course[]>([])
  const [activityConflicts, setActivityConflicts] = useState<string[]>([])

  const triggerCheck = (activity: Activity) => {
    const cc = detectCourseConflicts(activity.startTime, activity.endTime)
    const ac = detectActivityConflicts(
      activity.startTime,
      activity.endTime,
      timeBlocks,
      activity.id,
    )
    setCourseConflicts(cc)
    setActivityConflicts(ac)
    setPendingActivity(activity)
  }

  const handleConfirm = () => {
    if (!pendingActivity) return
    const allConflictLabels = [
      ...courseConflicts.map(c => c.name),
      ...activityConflicts,
    ]
    const hasConflict = allConflictLabels.length > 0
    commitTimeBlock(pendingActivity, hasConflict ? 'conflict' : 'locked', allConflictLabels)
    setPendingActivity(null)
  }

  const handleSoftHold = () => {
    if (!pendingActivity) return
    const allConflictLabels = [
      ...courseConflicts.map(c => c.name),
      ...activityConflicts,
    ]
    commitTimeBlock(pendingActivity, 'soft_hold', allConflictLabels)
    setPendingActivity(null)
  }

  const handleCancel = () => {
    setPendingActivity(null)
  }

  return {
    pendingActivity,
    courseConflicts,
    activityConflicts,
    triggerCheck,
    handleConfirm,
    handleSoftHold,
    handleCancel,
  }
}

// ── Activity Card ─────────────────────────────────────────────────
const ActivityCard = ({
  activity,
  index,
  onInterest,
}: {
  activity: Activity
  index: number
  onInterest: (a: Activity) => void
}) => {
  const { setSelectedActivityId, timeBlocks } = useStore()
  const existingBlock = timeBlocks.find(tb => tb.activityId === activity.id)
  const daysUntil = differenceInDays(activity.startTime, new Date())

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, type: 'spring', damping: 28 }}
      className="mx-4 mb-3"
    >
      <div
        className="rounded-3xl overflow-hidden border border-border-dim cursor-pointer active:scale-[0.98] transition-transform"
        style={{ background: `linear-gradient(135deg, ${activity.coverColor}10, rgba(13,13,26,0.95))` }}
        onClick={() => setSelectedActivityId(activity.id)}
      >
        <div className="h-px" style={{ background: `linear-gradient(90deg, ${activity.coverColor}80, transparent)` }} />

        <div className="p-4">
          {/* Header */}
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                {activity.tags.slice(0, 2).map(t => <Tag key={t} label={t} />)}
                {activity.interestLevel && <InterestDots level={activity.interestLevel} />}
              </div>
              <h3 className="text-heading text-text-primary leading-snug">{activity.title}</h3>
            </div>
            <div
              className="shrink-0 w-14 h-14 rounded-2xl flex flex-col items-center justify-center text-center"
              style={{ background: `${activity.coverColor}18`, border: `1px solid ${activity.coverColor}30` }}
            >
              <span className="text-micro font-mono text-text-dim">
                {daysUntil === 0 ? '今' : daysUntil === 1 ? '明' : `+${daysUntil}d`}
              </span>
              <span className="text-subheading font-light" style={{ color: activity.coverColor }}>
                {format(activity.startTime, 'HH')}
              </span>
              <span className="text-micro text-text-ghost">:{format(activity.startTime, 'mm')}</span>
            </div>
          </div>

          <p className="text-caption text-text-dim leading-relaxed line-clamp-2 mb-3">
            {activity.description}
          </p>

          {/* Meta */}
          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3 h-3 text-text-ghost" />
              <span className="text-micro text-text-dim">
                {format(activity.startTime, 'M/d HH:mm', { locale: zhCN })}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3 h-3 text-text-ghost" />
              <span className="text-micro text-text-dim truncate">{activity.location.split(' ')[0]}</span>
            </div>
            <div className="flex items-center gap-1.5 ml-auto">
              <Users className="w-3 h-3 text-text-ghost" />
              <span className="text-micro text-text-dim">{activity.attendeeCount}</span>
            </div>
          </div>

          {/* AI reason */}
          {activity.aiReason && (
            <div className="flex items-center gap-1.5 mb-3 px-2 py-1.5 rounded-xl bg-pulse-dim/60">
              <Sparkles className="w-3 h-3 text-pulse shrink-0" />
              <span className="text-micro text-pulse/80 truncate">{activity.aiReason}</span>
            </div>
          )}

          {/* CTA */}
          <div className="flex items-center gap-2">
            {existingBlock ? (
              <StatusBadge status={existingBlock.status} />
            ) : (
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.stopPropagation()
                  onInterest(activity)
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-caption font-medium"
                style={{
                  background: `linear-gradient(135deg, ${activity.coverColor}CC, ${activity.coverColor}88)`,
                  color: 'white',
                }}
              >
                <Zap className="w-3 h-3" />
                我感兴趣
              </motion.button>
            )}
            <button
              onClick={(e) => { e.stopPropagation(); setSelectedActivityId(activity.id) }}
              className="ml-auto text-micro text-text-ghost px-3 py-1.5 rounded-full bg-glass"
            >
              详情
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ── Main Page ─────────────────────────────────────────────────────
export const DiscoverPage = () => {
  const { activities, timeBlocks } = useStore()
  const {
    pendingActivity,
    courseConflicts,
    activityConflicts,
    triggerCheck,
    handleConfirm,
    handleSoftHold,
    handleCancel,
  } = useConflictCheck()

  const capturedIds = new Set(timeBlocks.map(tb => tb.activityId))
  const sorted = [...activities].sort((a, b) => {
    const aCaptured = capturedIds.has(a.id) ? 1 : 0
    const bCaptured = capturedIds.has(b.id) ? 1 : 0
    if (aCaptured !== bCaptured) return aCaptured - bCaptured
    return (b.interestLevel || 0) - (a.interestLevel || 0)
  })

  const tags = ['全部', 'AI', '手作', '当代艺术', '字体', '讲座', '工作坊']

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="pt-safe px-5 pb-3 shrink-0">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-micro text-text-ghost uppercase tracking-widest mb-1"
        >
          Activity Layer
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-title text-text-primary font-light mb-3"
        >
          未来可以进入的时间
        </motion.h1>

        {/* Filter chips */}
        <div className="flex gap-2 overflow-x-auto scrollbar-none pb-1">
          {tags.map((tag, i) => (
            <motion.button
              key={tag}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className={clsx(
                'shrink-0 px-3 py-1.5 rounded-full text-caption transition-all',
                i === 0 ? 'bg-pulse text-white' : 'bg-glass border border-border-dim text-text-dim'
              )}
            >
              {tag}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="h-px bg-border-dim mx-5 mb-3 shrink-0" />

      {/* Activity list */}
      <div className="flex-1 overflow-y-auto scrollbar-none pb-32">
        {sorted.map((activity, i) => (
          <ActivityCard
            key={activity.id}
            activity={activity}
            index={i}
            onInterest={triggerCheck}
          />
        ))}
      </div>

      {/* Conflict Check Modal */}
      <ConflictCheckModal
        activity={pendingActivity}
        courseConflicts={courseConflicts}
        activityConflicts={activityConflicts}
        onConfirm={handleConfirm}
        onSoftHold={handleSoftHold}
        onCancel={handleCancel}
      />
    </div>
  )
}
