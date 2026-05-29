import { Course } from '../types'

// 节次 → 时间（小时/分钟）
export const periodToTime: Record<number, { h: number; m: number }> = {
  1: { h: 8, m: 30 },
  2: { h: 9, m: 20 },
  3: { h: 10, m: 20 },
  4: { h: 11, m: 10 },
  5: { h: 14, m: 0 },
  6: { h: 14, m: 50 },
  7: { h: 15, m: 50 },
  8: { h: 16, m: 40 },
  9: { h: 19, m: 0 },
  10: { h: 19, m: 50 },
}

// 节次结束时间 = 下一节开始前10分钟（最后一节+50min）
export const periodEndTime: Record<number, { h: number; m: number }> = {
  1: { h: 9, m: 10 },
  2: { h: 10, m: 0 },
  3: { h: 11, m: 0 },
  4: { h: 11, m: 50 },
  5: { h: 14, m: 40 },
  6: { h: 15, m: 30 },
  7: { h: 16, m: 30 },
  8: { h: 17, m: 20 },
  9: { h: 19, m: 40 },
  10: { h: 20, m: 30 },
}

export const periodTimeLabel = (p: number): string => {
  const t = periodToTime[p]
  return `${String(t.h).padStart(2, '0')}:${String(t.m).padStart(2, '0')}`
}

// 获取当前教学周（以2026-03-02为第1周起）
export function getCurrentWeek(): number {
  const semesterStart = new Date(2026, 2, 2)
  const now = new Date()
  const diff = Math.floor((now.getTime() - semesterStart.getTime()) / (1000 * 60 * 60 * 24 * 7))
  return Math.max(1, Math.min(16, diff + 1))
}

// JS getDay(): 0=Sunday,1=Monday...6=Saturday → Weekday(0=Mon..4=Fri)
export function jsWeekdayToCourse(jsDay: number): number {
  return jsDay - 1  // 1→0, 2→1 ... 5→4; 0(Sun)/6(Sat) → negative / 5 (ignored)
}

// 给定一个 Date，返回课程对应的真实 Date startTime / endTime
export function courseToDateRange(course: Course, onDate: Date): { startTime: Date; endTime: Date } {
  const s = periodToTime[course.startPeriod]
  const e = periodEndTime[course.endPeriod]
  const startTime = new Date(onDate)
  startTime.setHours(s.h, s.m, 0, 0)
  const endTime = new Date(onDate)
  endTime.setHours(e.h, e.m, 0, 0)
  return { startTime, endTime }
}

export const allCourses: Course[] = [
  {
    id: 'c1',
    name: '品牌视觉设计',
    teacher: '陈雅芳',
    location: 'D301',
    weekday: 0,
    startPeriod: 1,
    endPeriod: 2,
    color: '#6B7FFF',
    weeks: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
  },
  {
    id: 'c2',
    name: '插画与叙事',
    teacher: '林佳慧',
    location: 'D204',
    weekday: 0,
    startPeriod: 3,
    endPeriod: 4,
    color: '#A78BFA',
    weeks: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
  },
  {
    id: 'c3',
    name: '字体设计',
    teacher: '黄志远',
    location: 'D106',
    weekday: 1,
    startPeriod: 1,
    endPeriod: 3,
    color: '#34D399',
    weeks: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
  },
  {
    id: 'c4',
    name: '艺术史专题',
    teacher: '苏明哲',
    location: '红楼 301',
    weekday: 1,
    startPeriod: 5,
    endPeriod: 6,
    color: '#FBBF24',
    weeks: [1,3,5,7,9,11,13,15],
  },
  {
    id: 'c5',
    name: '动态影像设计',
    teacher: '王恺',
    location: '媒体实验室',
    weekday: 2,
    startPeriod: 1,
    endPeriod: 2,
    color: '#FB7185',
    weeks: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
  },
  {
    id: 'c6',
    name: '设计思维工作坊',
    teacher: '陈雅芳',
    location: 'D301',
    weekday: 2,
    startPeriod: 3,
    endPeriod: 5,
    color: '#6B7FFF',
    weeks: [2,4,6,8,10,12,14,16],
  },
  {
    id: 'c7',
    name: '编排设计',
    teacher: '黄志远',
    location: 'D106',
    weekday: 3,
    startPeriod: 1,
    endPeriod: 2,
    color: '#34D399',
    weeks: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
  },
  {
    id: 'c8',
    name: '摄影与图像语言',
    teacher: '谢雨婷',
    location: '摄影实验室',
    weekday: 3,
    startPeriod: 4,
    endPeriod: 6,
    color: '#D4A37A',
    weeks: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
  },
  {
    id: 'c9',
    name: '毕设前期研究',
    teacher: '导师组',
    location: '研究生楼 202',
    weekday: 4,
    startPeriod: 1,
    endPeriod: 2,
    color: '#A78BFA',
    weeks: [9,10,11,12,13,14,15,16],
  },
  {
    id: 'c10',
    name: '当代艺术批评',
    teacher: '苏明哲',
    location: '红楼 301',
    weekday: 4,
    startPeriod: 3,
    endPeriod: 4,
    color: '#FBBF24',
    weeks: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
  },
]

/**
 * 检测一个活动时间段 [actStart, actEnd) 是否与本周当天的课程冲突
 * 返回冲突的课程列表
 */
export function detectCourseConflicts(
  actStart: Date,
  actEnd: Date,
): Course[] {
  const week = getCurrentWeek()
  const jsDay = actStart.getDay()           // 0=Sun
  const courseWd = jsWeekdayToCourse(jsDay) // 0=Mon..4=Fri

  if (courseWd < 0 || courseWd > 4) return []

  const todayCourses = allCourses.filter(
    c => c.weekday === courseWd && c.weeks.includes(week)
  )

  return todayCourses.filter(course => {
    const { startTime, endTime } = courseToDateRange(course, actStart)
    // overlap check: actStart < endTime && actEnd > startTime
    return actStart < endTime && actEnd > startTime
  })
}

/**
 * 检测一个活动时间段是否与已有 timeBlocks 中的活动冲突
 */
export function detectActivityConflicts(
  actStart: Date,
  actEnd: Date,
  currentBlocks: { activityId: string; activity: { startTime: Date; endTime: Date; title: string } }[],
  excludeActivityId?: string,
): string[] {
  return currentBlocks
    .filter(tb => tb.activityId !== excludeActivityId)
    .filter(tb => actStart < tb.activity.endTime && actEnd > tb.activity.startTime)
    .map(tb => tb.activity.title)
}
