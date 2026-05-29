import { motion, AnimatePresence } from 'framer-motion'
import { format, differenceInDays, isToday, isTomorrow, addDays, startOfDay } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { Clock, MapPin, Zap, X, ChevronRight, AlertTriangle, BookOpen } from 'lucide-react'
import { useStore } from '../store'
import { StatusBadge, TimeLabel, PillButton } from './ui'
import { TimeBlock, Course } from '../types'
import { clsx } from 'clsx'
import { allCourses, getCurrentWeek, courseToDateRange, jsWeekdayToCourse } from '../data/courses'

// ── 课程块（只读，无操作）─────────────────────────────────────────
const CourseBlock = ({ course, date }: { course: Course; date: Date }) => {
  const { startTime, endTime } = courseToDateRange(course, date)
  return (
    <div
      className="rounded-2xl overflow-hidden border"
      style={{
        background: `linear-gradient(135deg, ${course.color}0D, transparent)`,
        borderColor: `${course.color}25`,
      }}
    >
      <div
        className="h-0.5 w-full"
        style={{ background: `linear-gradient(90deg, ${course.color}60, transparent)` }}
      />
      <div className="px-4 py-3 flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: `${course.color}15`, border: `1px solid ${course.color}30` }}
        >
          <BookOpen className="w-3.5 h-3.5" style={{ color: course.color }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5">
            <span
              className="text-micro px-1.5 py-0.5 rounded-full"
              style={{ background: `${course.color}18`, color: course.color }}
            >
              课程
            </span>
          </div>
          <p className="text-body text-text-primary font-medium truncate">{course.name}</p>
          <div className="flex items-center gap-1.5 mt-1">
            <Clock className="w-3 h-3 text-text-dim shrink-0" />
            <TimeLabel time={`${format(startTime, 'HH:mm')} – ${format(endTime, 'HH:mm')}`} />
            <span className="text-text-ghost">·</span>
            <MapPin className="w-3 h-3 text-text-dim shrink-0" />
            <span className="text-micro text-text-dim truncate">{course.location}</span>
          </div>
        </div>
        <span className="text-micro text-text-ghost shrink-0">{course.teacher}</span>
      </div>
    </div>
  )
}

// ── 活动时间块 ────────────────────────────────────────────────────
const TimeBlockCard = ({ block }: { block: TimeBlock }) => {
  const { updateTimeBlockStatus, removeTimeBlock, setActiveTimeBlockId, activeTimeBlockId } = useStore()
  const isActive = activeTimeBlockId === block.id

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 16, height: 0 }}
      transition={{ type: 'spring', damping: 28, stiffness: 300 }}
      className="relative"
    >
      <div
        className={clsx(
          'rounded-2xl overflow-hidden cursor-pointer transition-all duration-300',
          block.status === 'locked' && 'time-block-locked',
          block.status === 'soft_hold' && 'time-block-soft',
          block.status === 'conflict' && 'time-block-conflict',
          block.status === 'canceled' && 'border border-border-dim opacity-40',
        )}
        onClick={() => setActiveTimeBlockId(isActive ? null : block.id)}
      >
        <div
          className="h-0.5 w-full"
          style={{ background: `linear-gradient(90deg, ${block.activity.coverColor}, transparent)` }}
        />

        <div className="p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <StatusBadge status={block.status} />
              </div>
              <h3 className="text-subheading text-text-primary truncate">{block.activity.title}</h3>
              <div className="flex items-center gap-1.5 mt-1.5">
                <Clock className="w-3 h-3 text-text-dim shrink-0" />
                <TimeLabel time={`${format(block.activity.startTime, 'HH:mm')} – ${format(block.activity.endTime, 'HH:mm')}`} />
                <span className="text-text-ghost">·</span>
                <MapPin className="w-3 h-3 text-text-dim shrink-0" />
                <span className="text-micro text-text-dim truncate">{block.activity.location.split(' ')[0]}</span>
              </div>
            </div>
            <div
              className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center"
              style={{ background: `${block.activity.coverColor}22`, border: `1px solid ${block.activity.coverColor}44` }}
            >
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: block.activity.coverColor }} />
            </div>
          </div>

          {block.status === 'conflict' && block.conflictWith && block.conflictWith.length > 0 && (
            <div className="flex items-center gap-1.5 mt-2 px-2 py-1 rounded-lg bg-rose-dim">
              <AlertTriangle className="w-3 h-3 text-rose shrink-0" />
              <span className="text-micro text-rose truncate">冲突：{block.conflictWith[0]}</span>
            </div>
          )}

          {block.status === 'soft_hold' && (
            <div className="mt-2 px-2 py-1 rounded-lg bg-aurora-dim/50">
              <span className="text-micro text-aurora">未完全决定 · 系统已保留提醒权</span>
            </div>
          )}
        </div>

        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-border-dim"
            >
              <div className="p-3 flex items-center gap-2">
                {block.status === 'soft_hold' && (
                  <PillButton
                    size="sm"
                    onClick={() => { updateTimeBlockStatus(block.id, 'locked'); setActiveTimeBlockId(null) }}
                  >
                    <Zap className="w-3 h-3 mr-1 inline" /> 锁定
                  </PillButton>
                )}
                {block.status === 'conflict' && (
                  <PillButton
                    size="sm"
                    variant="soft"
                    onClick={() => { updateTimeBlockStatus(block.id, 'soft_hold'); setActiveTimeBlockId(null) }}
                  >
                    保留 Soft Hold
                  </PillButton>
                )}
                <PillButton
                  size="sm"
                  variant="ghost"
                  onClick={() => { removeTimeBlock(block.id); setActiveTimeBlockId(null) }}
                >
                  <X className="w-3 h-3 mr-1 inline" /> 移除
                </PillButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

// ── Day Header ────────────────────────────────────────────────────
const DayHeader = ({ date, totalCount }: { date: Date; totalCount: number }) => {
  const label = isToday(date) ? '今天' : isTomorrow(date) ? '明天' : format(date, 'M月d日 EEEE', { locale: zhCN })
  return (
    <div className="flex items-center justify-between px-5 mb-2">
      <div className="flex items-center gap-2">
        <span className={clsx('text-subheading font-medium', isToday(date) ? 'text-text-primary' : 'text-text-secondary')}>
          {label}
        </span>
        {isToday(date) && (
          <span className="text-micro text-pulse px-1.5 py-0.5 rounded-full bg-pulse-dim">NOW</span>
        )}
      </div>
      {totalCount > 0 && (
        <span className="text-micro text-text-ghost">{totalCount} 项安排</span>
      )}
    </div>
  )
}

// ── 获取某天的课程（基于当前教学周）────────────────────────────────
function getCoursesForDate(date: Date): Course[] {
  const week = getCurrentWeek()
  const jsDay = date.getDay()           // 0=Sun
  const wd = jsWeekdayToCourse(jsDay)   // 0=Mon..4=Fri
  if (wd < 0 || wd > 4) return []
  return allCourses.filter(c => c.weekday === wd && c.weeks.includes(week))
}

// ── 对一天内所有事项按开始时间排序 ───────────────────────────────
type DayItem =
  | { kind: 'course'; course: Course; startTime: Date }
  | { kind: 'block'; block: TimeBlock; startTime: Date }

function buildDayItems(date: Date, blocks: TimeBlock[]): DayItem[] {
  const courses = getCoursesForDate(date)
  const items: DayItem[] = []

  courses.forEach(course => {
    const { startTime } = courseToDateRange(course, date)
    items.push({ kind: 'course', course, startTime })
  })

  const dayStart = startOfDay(date)
  blocks
    .filter(tb => startOfDay(tb.activity.startTime).toDateString() === dayStart.toDateString())
    .forEach(block => {
      items.push({ kind: 'block', block, startTime: block.activity.startTime })
    })

  items.sort((a, b) => a.startTime.getTime() - b.startTime.getTime())
  return items
}

// ── Main Export ───────────────────────────────────────────────────
export const TimelineView = () => {
  const { timeBlocks } = useStore()

  const days = [0, 1, 2, 3, 4].map(offset => {
    const date = addDays(new Date(), offset)
    const items = buildDayItems(date, timeBlocks)
    return { date, items }
  })

  const hasFutureBlocks = timeBlocks.some(tb =>
    differenceInDays(tb.activity.startTime, new Date()) > 4
  )
  const softHolds = timeBlocks.filter(tb => tb.status === 'soft_hold')

  return (
    <div className="flex-1 overflow-y-auto scrollbar-none pb-32">
      {/* Soft Hold strip */}
      {softHolds.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-4 mb-4 p-3 rounded-2xl border border-aurora/20 bg-aurora-dim/40"
        >
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-aurora animate-pulse" />
            <span className="text-caption text-aurora font-medium">
              {softHolds.length} 个未来在 Soft Hold 中 — 系统为你保留中
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-aurora ml-auto" />
          </div>
        </motion.div>
      )}

      <div className="space-y-6">
        {days.map(({ date, items }) => (
          <div key={date.toDateString()}>
            <DayHeader date={date} totalCount={items.length} />
            {items.length === 0 ? (
              <div className="mx-5 rounded-2xl border border-border-dim border-dashed py-6 flex items-center justify-center">
                <span className="text-caption text-text-ghost">这天没有课程或安排</span>
              </div>
            ) : (
              <div className="px-4 space-y-2.5">
                <AnimatePresence mode="popLayout">
                  {items.map((item, idx) =>
                    item.kind === 'course' ? (
                      <motion.div
                        key={`course-${item.course.id}`}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.04 }}
                      >
                        <CourseBlock course={item.course} date={date} />
                      </motion.div>
                    ) : (
                      <TimeBlockCard key={`block-${item.block.id}`} block={item.block} />
                    )
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>
        ))}

        {/* Future hint */}
        <div className="px-5">
          <div className="rounded-2xl border border-border-dim p-4 flex items-center justify-between">
            <div>
              <p className="text-caption text-text-dim">更远的未来</p>
              <p className="text-body text-text-secondary">
                {hasFutureBlocks ? '还有活动在未来等你' : '未来还是一片空白'}
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-text-ghost" />
          </div>
        </div>
      </div>
    </div>
  )
}
