// ────────────────────────────────────────────────
//  In GAFA — Time OS  |  Core Type System
// ────────────────────────────────────────────────

export type TimeBlockStatus = 'locked' | 'soft_hold' | 'conflict' | 'canceled' | 'past'

export type InterestLevel = 1 | 2 | 3  // 1=mild 2=medium 3=high

export interface Activity {
  id: string
  title: string
  description: string
  location: string
  startTime: Date
  endTime: Date
  tags: string[]
  source: string
  imageUrl?: string
  coverColor: string
  interestLevel?: InterestLevel
  aiReason?: string
  attendeeCount?: number
  maxAttendees?: number
  organizer: string
}

export interface TimeBlock {
  id: string
  activityId: string
  activity: Activity
  status: TimeBlockStatus
  createdAt: Date
  reminderSet: boolean
  conflictWith?: string[]
  userNote?: string
}

export interface InterestSignal {
  activityId: string
  type: 'click' | 'bookmark' | 'dwell' | 'share'
  timestamp: Date
  duration?: number
}

export interface ConflictInfo {
  timeBlockId: string
  conflictingEvent: string
  conflictType: 'class' | 'activity' | 'personal'
  timeRange: string
}

export interface AIInsight {
  type: 'prediction' | 'pattern' | 'suggestion' | 'recall'
  title: string
  body: string
  confidence: number
  relatedActivityIds?: string[]
  timestamp: Date
}

export interface UserProfile {
  id: string
  name: string
  avatar?: string
  school: string
  major: string
  interests: string[]
  weeklyCapacity: number // hours
  aiPersonality: 'explorer' | 'curator' | 'creator' | 'connector'
}

export interface WeekDay {
  date: Date
  label: string
  isToday: boolean
  isFuture: boolean
  timeBlocks: TimeBlock[]
}

export type NavTab = 'timeline' | 'discover' | 'schedule' | 'profile'

export type Weekday = 0 | 1 | 2 | 3 | 4  // 周一-周五

export interface Course {
  id: string
  name: string
  teacher: string
  location: string
  weekday: Weekday   // 0=周一 … 4=周五
  startPeriod: number  // 第几节课（1-based）
  endPeriod: number
  color: string
  weeks: number[]      // 哪些周有课，e.g. [1,2,3,...,16]
}
