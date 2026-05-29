import { create } from 'zustand'
import { Activity, TimeBlock, TimeBlockStatus, NavTab, AIInsight, InterestSignal } from '../types'
import { addDays, setHours, setMinutes } from 'date-fns'

// ── Seed Data ──────────────────────────────────

const now = new Date()

const seedActivities: Activity[] = [
  {
    id: 'act-1',
    title: '生成式 AI 与视觉创作',
    description: '探讨 Stable Diffusion、Midjourney 在艺术创作中的边界。从工具到协作者，AI 如何改变创作者的身份认知？',
    location: '美院红楼 3F 报告厅',
    startTime: setMinutes(setHours(addDays(now, 1), 14), 0),
    endTime: setMinutes(setHours(addDays(now, 1), 16), 30),
    tags: ['AI', '视觉', '讲座', '创作'],
    source: '视觉传达系',
    coverColor: '#6B7FFF',
    organizer: '视觉传达系学生会',
    aiReason: '与你上周浏览的「AI 艺术」内容高度相关',
    attendeeCount: 67,
    maxAttendees: 120,
    interestLevel: 3,
  },
  {
    id: 'act-2',
    title: '陶瓷工坊开放日',
    description: '手工拉坯、釉料实验、窑烧观摩。用双手触摸时间的质感，让身体记住一种慢速存在的方式。',
    location: '工艺美术楼 B1 陶瓷室',
    startTime: setMinutes(setHours(addDays(now, 2), 10), 0),
    endTime: setMinutes(setHours(addDays(now, 2), 17), 0),
    tags: ['陶瓷', '手作', '工坊', '体验'],
    source: '工艺美术系',
    coverColor: '#D4A37A',
    organizer: '陶艺社',
    aiReason: '你的兴趣图谱显示「手作」类活动参与率高',
    attendeeCount: 18,
    maxAttendees: 24,
    interestLevel: 2,
  },
  {
    id: 'act-3',
    title: 'WEST BUND ART FAIR 参访',
    description: '集体参观西岸艺博会，与策展人对话，了解当代艺术市场的运作逻辑。',
    location: '上海西岸艺术中心（集合地点：美院正门）',
    startTime: setMinutes(setHours(addDays(now, 3), 8), 30),
    endTime: setMinutes(setHours(addDays(now, 3), 20), 0),
    tags: ['艺博', '当代艺术', '参访', '策展'],
    source: '学生处',
    coverColor: '#A78BFA',
    organizer: '学生处国际交流部',
    aiReason: '即将截止报名，符合你的「当代艺术」兴趣标签',
    attendeeCount: 34,
    maxAttendees: 40,
    interestLevel: 3,
  },
  {
    id: 'act-4',
    title: '字体设计工作坊 Vol.3',
    description: '从汉字结构到数字字型，三天沉浸式字体设计课程，讲师来自方正字库。',
    location: '设计学院 D204 教室',
    startTime: setMinutes(setHours(addDays(now, 4), 9), 0),
    endTime: setMinutes(setHours(addDays(now, 4), 18), 0),
    tags: ['字体', '设计', '工作坊', '排版'],
    source: '设计学院',
    coverColor: '#34D399',
    organizer: '字体研究小组',
    aiReason: '与你的专业方向高度匹配',
    attendeeCount: 22,
    maxAttendees: 30,
    interestLevel: 2,
  },
  {
    id: 'act-5',
    title: '深夜读书会 #12：《论摄影》',
    description: '苏珊·桑塔格的时代已结束？或者才刚刚开始？围绕《论摄影》展开，谈图像权力与凝视伦理。',
    location: '图书馆 5F 多功能厅',
    startTime: setMinutes(setHours(addDays(now, 0), 21), 0),
    endTime: setMinutes(setHours(addDays(now, 0), 23), 30),
    tags: ['读书', '摄影', '理论', '沙龙'],
    source: '图书馆',
    coverColor: '#FB7185',
    organizer: '图书馆读书社',
    aiReason: '今晚，你有 3h 空档，这场正好',
    attendeeCount: 12,
    maxAttendees: 20,
    interestLevel: 2,
  },
  {
    id: 'act-6',
    title: '品牌策略与视觉识别系统',
    description: '从 0 搭建一套品牌视觉体系：定义品牌人格、建立视觉语言、输出完整 VI。',
    location: '设计学院 D301',
    startTime: setMinutes(setHours(addDays(now, 5), 14), 0),
    endTime: setMinutes(setHours(addDays(now, 5), 17), 0),
    tags: ['品牌', 'VI', '设计', '讲座'],
    source: '设计学院',
    coverColor: '#FBBF24',
    organizer: '品牌设计研究室',
    aiReason: '近期你浏览了 3 次品牌类内容',
    attendeeCount: 45,
    maxAttendees: 80,
    interestLevel: 1,
  },
]

const seedTimeBlocks: TimeBlock[] = [
  {
    id: 'tb-1',
    activityId: 'act-3',
    activity: seedActivities[2],
    status: 'locked',
    createdAt: new Date(),
    reminderSet: true,
    conflictWith: [],
  },
  {
    id: 'tb-2',
    activityId: 'act-1',
    activity: seedActivities[0],
    status: 'soft_hold',
    createdAt: new Date(),
    reminderSet: true,
    conflictWith: [],
  },
]

const seedInsights: AIInsight[] = [
  {
    type: 'prediction',
    title: '本周创作密度偏低',
    body: '你已连续 6 天没有参与创作类活动，陶瓷工坊可能正是你需要的。',
    confidence: 0.82,
    relatedActivityIds: ['act-2'],
    timestamp: new Date(),
  },
  {
    type: 'recall',
    title: '你对 AI 讲座感兴趣',
    body: '明天下午 2 点，距离活动开始还有 18 小时，是否确认时间块？',
    confidence: 0.91,
    relatedActivityIds: ['act-1'],
    timestamp: new Date(),
  },
  {
    type: 'pattern',
    title: '你的黄金创作时段',
    body: '每周三、周五下午 3-6 点，你的专注状态最好。两个时段当前均为空档。',
    confidence: 0.76,
    timestamp: new Date(),
  },
]

// ── Store ──────────────────────────────────────

interface AppState {
  activeTab: NavTab
  setActiveTab: (tab: NavTab) => void

  activities: Activity[]

  timeBlocks: TimeBlock[]
  /** 直接加入时间轴（冲突信息从外部传入） */
  commitTimeBlock: (activity: Activity, status: TimeBlockStatus, conflictWith: string[]) => void
  updateTimeBlockStatus: (id: string, status: TimeBlockStatus) => void
  removeTimeBlock: (id: string) => void

  aiInsights: AIInsight[]
  interestSignals: InterestSignal[]
  recordInterest: (signal: InterestSignal) => void

  selectedActivityId: string | null
  setSelectedActivityId: (id: string | null) => void

  /** 冲突预检弹窗状态 */
  conflictCheckActivity: Activity | null
  setConflictCheckActivity: (a: Activity | null) => void

  showConflictModal: boolean
  setShowConflictModal: (v: boolean) => void
  conflictContext: { activityId: string; conflictLabel: string } | null
  setConflictContext: (ctx: { activityId: string; conflictLabel: string } | null) => void

  showSoftHoldSheet: boolean
  setShowSoftHoldSheet: (v: boolean) => void

  activeTimeBlockId: string | null
  setActiveTimeBlockId: (id: string | null) => void
}

export const useStore = create<AppState>((set, get) => ({
  activeTab: 'timeline',
  setActiveTab: (tab) => set({ activeTab: tab }),

  activities: seedActivities,

  timeBlocks: seedTimeBlocks,

  commitTimeBlock: (activity, status, conflictWith) => {
    const existing = get().timeBlocks.find(tb => tb.activityId === activity.id)
    if (existing) return
    const newBlock: TimeBlock = {
      id: `tb-${Date.now()}`,
      activityId: activity.id,
      activity,
      status,
      createdAt: new Date(),
      reminderSet: true,
      conflictWith,
    }
    set(s => ({ timeBlocks: [...s.timeBlocks, newBlock] }))
  },

  updateTimeBlockStatus: (id, status) => {
    set(s => ({
      timeBlocks: s.timeBlocks.map(tb => tb.id === id ? { ...tb, status } : tb)
    }))
  },

  removeTimeBlock: (id) => {
    set(s => ({ timeBlocks: s.timeBlocks.filter(tb => tb.id !== id) }))
  },

  aiInsights: seedInsights,

  interestSignals: [],
  recordInterest: (signal) => {
    set(s => ({ interestSignals: [...s.interestSignals, signal] }))
  },

  selectedActivityId: null,
  setSelectedActivityId: (id) => set({ selectedActivityId: id }),

  conflictCheckActivity: null,
  setConflictCheckActivity: (a) => set({ conflictCheckActivity: a }),

  showConflictModal: false,
  setShowConflictModal: (v) => set({ showConflictModal: v }),
  conflictContext: null,
  setConflictContext: (ctx) => set({ conflictContext: ctx }),

  showSoftHoldSheet: false,
  setShowSoftHoldSheet: (v) => set({ showSoftHoldSheet: v }),

  activeTimeBlockId: null,
  setActiveTimeBlockId: (id) => set({ activeTimeBlockId: id }),
}))
