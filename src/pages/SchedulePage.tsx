import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, MapPin, User, Clock, X } from 'lucide-react'
import { clsx } from 'clsx'
import { Course, Weekday } from '../types'
import { allCourses, getCurrentWeek } from '../data/courses'

// 节次时间对照
const periodTimes: Record<number, string> = {
  1: '08:30', 2: '09:20', 3: '10:20', 4: '11:10',
  5: '14:00', 6: '14:50', 7: '15:50', 8: '16:40',
  9: '19:00', 10: '19:50',
}

const weekdayLabels = ['周一', '周二', '周三', '周四', '周五']
const TOTAL_PERIODS = 10
const PERIODS = Array.from({ length: TOTAL_PERIODS }, (_, i) => i + 1)

// ── Course Detail Sheet ────────────────────────────────────────
const CourseDetailSheet = ({
  course,
  onClose,
}: {
  course: Course | null
  onClose: () => void
}) => (
  <AnimatePresence>
    {course && (
      <>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          onClick={onClose}
        />
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          className="fixed bottom-0 left-0 right-0 z-50 max-w-[430px] mx-auto"
        >
          <div className="glass-surface-heavy rounded-t-3xl overflow-hidden">
            <div className="h-1" style={{ background: `linear-gradient(90deg, ${course.color}, ${course.color}40)` }} />

            <div className="px-5 pt-4 pb-10">
              <div className="flex items-center justify-between mb-5">
                <div className="w-10 h-1 bg-border-soft rounded-full" />
                <button
                  onClick={onClose}
                  className="w-7 h-7 rounded-full bg-glass-md flex items-center justify-center"
                >
                  <X className="w-3.5 h-3.5 text-text-dim" />
                </button>
              </div>

              <div
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-micro mb-3"
                style={{ background: `${course.color}18`, border: `1px solid ${course.color}30`, color: course.color }}
              >
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: course.color }} />
                {weekdayLabels[course.weekday]} 第{course.startPeriod}–{course.endPeriod}节
              </div>

              <h2 className="text-title text-text-primary font-light mb-4">{course.name}</h2>

              <div className="space-y-3 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-glass flex items-center justify-center shrink-0">
                    <User className="w-3.5 h-3.5 text-text-dim" />
                  </div>
                  <div>
                    <p className="text-micro text-text-ghost">授课教师</p>
                    <p className="text-body text-text-primary">{course.teacher}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-glass flex items-center justify-center shrink-0">
                    <MapPin className="w-3.5 h-3.5 text-text-dim" />
                  </div>
                  <div>
                    <p className="text-micro text-text-ghost">上课地点</p>
                    <p className="text-body text-text-primary">{course.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-glass flex items-center justify-center shrink-0">
                    <Clock className="w-3.5 h-3.5 text-text-dim" />
                  </div>
                  <div>
                    <p className="text-micro text-text-ghost">上课时间</p>
                    <p className="text-body text-text-primary">
                      {periodTimes[course.startPeriod]} – {(() => {
                        const [h, m] = periodTimes[course.endPeriod].split(':').map(Number)
                        const endM = m + 50
                        return `${String(h + Math.floor(endM / 60)).padStart(2,'0')}:${String(endM % 60).padStart(2,'0')}`
                      })()}
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-micro text-text-ghost uppercase tracking-widest mb-2">上课周次</p>
              <div className="flex flex-wrap gap-1.5">
                {Array.from({ length: 16 }, (_, i) => i + 1).map(w => (
                  <div
                    key={w}
                    className={clsx(
                      'w-7 h-7 rounded-lg flex items-center justify-center text-micro transition-all',
                      course.weeks.includes(w) ? 'text-white' : 'text-text-ghost bg-glass border border-border-dim'
                    )}
                    style={course.weeks.includes(w)
                      ? { background: `${course.color}CC`, border: `1px solid ${course.color}` }
                      : undefined
                    }
                  >
                    {w}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </>
    )}
  </AnimatePresence>
)

// ── Main Schedule Page ─────────────────────────────────────────
export const SchedulePage = () => {
  const [currentWeek, setCurrentWeek] = useState(getCurrentWeek)
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)

  const weekCourses = allCourses.filter(c => c.weeks.includes(currentWeek))
  const todayWd = new Date().getDay() - 1  // 0=Mon..4=Fri, -1/5=weekend

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="pt-safe px-5 pb-3 shrink-0">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-micro text-text-ghost uppercase tracking-widest mb-1"
        >
          视觉传达系 · 大三上
        </motion.p>
        <div className="flex items-center justify-between">
          <motion.h1
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-title text-text-primary font-light"
          >
            课程表
          </motion.h1>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentWeek(w => Math.max(1, w - 1))}
              className="w-8 h-8 rounded-xl glass-surface flex items-center justify-center active:opacity-60"
            >
              <ChevronLeft className="w-4 h-4 text-text-secondary" />
            </button>
            <div className="flex flex-col items-center min-w-[44px]">
              <span className="text-subheading text-text-primary font-medium">第{currentWeek}周</span>
              <span className="text-micro text-text-ghost">{currentWeek === getCurrentWeek() ? '本周' : ''}</span>
            </div>
            <button
              onClick={() => setCurrentWeek(w => Math.min(16, w + 1))}
              className="w-8 h-8 rounded-xl glass-surface flex items-center justify-center active:opacity-60"
            >
              <ChevronRight className="w-4 h-4 text-text-secondary" />
            </button>
          </div>
        </div>
      </div>

      {/* Week strip */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.06 }}
        className="px-5 mb-2 shrink-0"
      >
        <div className="grid grid-cols-5 gap-1">
          {weekdayLabels.map((label, wd) => {
            const isToday = wd === todayWd && currentWeek === getCurrentWeek()
            const count = weekCourses.filter(c => c.weekday === wd).length
            return (
              <div
                key={wd}
                className={clsx(
                  'flex flex-col items-center py-1.5 rounded-xl',
                  isToday ? 'bg-pulse-dim border border-pulse/25' : 'bg-glass border border-border-dim'
                )}
              >
                <span className={clsx('text-micro font-medium', isToday ? 'text-pulse' : 'text-text-dim')}>{label}</span>
                <span className={clsx('text-micro mt-0.5', isToday ? 'text-pulse/70' : 'text-text-ghost')}>
                  {count > 0 ? `${count}节` : '—'}
                </span>
              </div>
            )
          })}
        </div>
      </motion.div>

      <div className="h-px bg-border-dim mx-5 mb-0 shrink-0" />

      {/* Timetable grid */}
      <div className="flex-1 overflow-y-auto scrollbar-none pb-32">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex"
        >
          {/* Period labels */}
          <div className="w-9 shrink-0 pt-1">
            {PERIODS.map(p => (
              <div
                key={p}
                className="flex flex-col items-center justify-start border-b border-border-dim/40"
                style={{ height: '56px' }}
              >
                <span className="text-micro text-text-ghost mt-1 font-mono">{p}</span>
                <span className="text-text-ghost/50 leading-none" style={{ fontSize: '9px' }}>
                  {periodTimes[p]}
                </span>
              </div>
            ))}
          </div>

          {/* Day columns */}
          <div className="flex-1 grid grid-cols-5 border-l border-border-dim/40">
            {([0, 1, 2, 3, 4] as Weekday[]).map(wd => {
              const isToday = wd === todayWd && currentWeek === getCurrentWeek()
              return (
                <div
                  key={wd}
                  className={clsx('relative border-r border-border-dim/30', isToday && 'bg-pulse/[0.02]')}
                >
                  {PERIODS.map(p => (
                    <div key={p} className="border-b border-border-dim/30" style={{ height: '56px' }} />
                  ))}
                  {weekCourses
                    .filter(c => c.weekday === wd)
                    .map(course => {
                      const top = (course.startPeriod - 1) * 56 + 2
                      const height = (course.endPeriod - course.startPeriod + 1) * 56 - 4
                      return (
                        <motion.button
                          key={course.id}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: wd * 0.04 + course.startPeriod * 0.02 }}
                          onClick={() => setSelectedCourse(course)}
                          className="absolute inset-x-0.5 rounded-xl overflow-hidden flex flex-col p-1.5 text-left active:opacity-75 transition-opacity"
                          style={{
                            top, height,
                            background: `linear-gradient(160deg, ${course.color}22, ${course.color}10)`,
                            border: `1px solid ${course.color}35`,
                          }}
                        >
                          <div className="absolute left-0 top-1 bottom-1 w-0.5 rounded-full" style={{ background: course.color }} />
                          <div className="pl-1.5">
                            <p className="font-medium leading-snug line-clamp-2" style={{ color: course.color, fontSize: '10px' }}>
                              {course.name}
                            </p>
                            {height >= 80 && (
                              <p className="text-text-ghost mt-0.5 leading-tight" style={{ fontSize: '9px' }}>{course.location}</p>
                            )}
                            {height >= 100 && (
                              <p className="text-text-ghost leading-tight" style={{ fontSize: '9px' }}>{course.teacher}</p>
                            )}
                          </div>
                        </motion.button>
                      )
                    })}
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>

      <CourseDetailSheet course={selectedCourse} onClose={() => setSelectedCourse(null)} />
    </div>
  )
}
