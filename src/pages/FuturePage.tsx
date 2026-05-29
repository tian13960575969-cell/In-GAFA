import { motion } from 'framer-motion'
import { Sparkles, TrendingUp, Layers, Zap, Brain, Target } from 'lucide-react'
import { useStore } from '../store'
import { GlassCard } from '../components/ui'
import { clsx } from 'clsx'

const traitConfig = {
  explorer: { label: '探索者', color: '#6B7FFF', desc: '高兴趣多样性，倾向跨领域涉猎' },
  curator: { label: '策展人', color: '#A78BFA', desc: '审美感知强，偏好深度体验' },
  creator: { label: '创作者', color: '#34D399', desc: '产出导向，偏好动手类活动' },
  connector: { label: '连接者', color: '#FBBF24', desc: '社交活跃，倾向人与人的链接' },
}

const weekDays = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
const densityData = [2, 1, 3, 0, 2, 4, 1] // activity load per day
const focusData = [60, 40, 80, 20, 70, 90, 30] // focus score

const interestClusters = [
  { label: 'AI & 数字创作', weight: 0.85, color: '#6B7FFF', activities: 3 },
  { label: '当代艺术', weight: 0.72, color: '#A78BFA', activities: 2 },
  { label: '手作 & 工艺', weight: 0.58, color: '#D4A37A', activities: 1 },
  { label: '字体设计', weight: 0.46, color: '#34D399', activities: 1 },
  { label: '阅读 & 理论', weight: 0.39, color: '#FB7185', activities: 1 },
]

export const FuturePage = () => {
  const { timeBlocks, aiInsights } = useStore()
  const personality = 'explorer'
  const trait = traitConfig[personality]

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="pt-safe px-5 pb-4 shrink-0">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-micro text-text-ghost uppercase tracking-widest mb-1"
        >
          Future Layer · AI 人生策展
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-title text-text-primary font-light"
        >
          你的未来正在成形
        </motion.h1>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-none pb-32 px-4 space-y-4">

        {/* AI Personality Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="rounded-3xl overflow-hidden relative"
          style={{
            background: `linear-gradient(135deg, ${trait.color}18, rgba(13,13,26,0.95))`,
            border: `1px solid ${trait.color}30`,
          }}
        >
          {/* Ambient glow */}
          <div
            className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-20 pointer-events-none"
            style={{ background: trait.color }}
          />

          <div className="p-5 relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <Brain className="w-4 h-4" style={{ color: trait.color }} />
              <span className="text-label uppercase tracking-widest text-text-dim">AI 人格分析</span>
            </div>

            <div className="flex items-baseline gap-2 mb-2">
              <h2 className="text-heading text-text-primary">{trait.label}</h2>
              <span className="text-caption text-text-dim">Type</span>
            </div>
            <p className="text-caption text-text-secondary mb-4">{trait.desc}</p>

            {/* Trait bars */}
            <div className="space-y-2">
              {[
                { label: '创造力', value: 88 },
                { label: '探索欲', value: 92 },
                { label: '执行力', value: 41 },
                { label: '社交性', value: 63 },
              ].map(({ label, value }) => (
                <div key={label}>
                  <div className="flex justify-between mb-1">
                    <span className="text-micro text-text-dim">{label}</span>
                    <span className="text-micro font-mono" style={{ color: trait.color }}>{value}</span>
                  </div>
                  <div className="h-0.5 rounded-full bg-glass-md overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${value}%` }}
                      transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${trait.color}, ${trait.color}60)` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Weekly density chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-3xl p-5 glass-surface"
        >
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-mint" />
            <span className="text-label uppercase tracking-widest text-text-dim">本周时间密度</span>
          </div>

          <div className="flex items-end justify-between gap-1 h-20">
            {densityData.map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="relative flex-1 w-full flex items-end">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(val / 4) * 100}%` }}
                    transition={{ delay: 0.2 + i * 0.06, duration: 0.6, ease: 'easeOut' }}
                    className="w-full rounded-t-sm min-h-0.5"
                    style={{
                      background: val > 2
                        ? 'linear-gradient(180deg, #6B7FFF, #6B7FFF60)'
                        : val > 0
                        ? 'linear-gradient(180deg, #A78BFA60, #A78BFA30)'
                        : 'transparent',
                      border: val === 0 ? '1px dashed rgba(255,255,255,0.08)' : 'none',
                    }}
                  />
                </div>
                <span className="text-micro text-text-ghost">{weekDays[i]}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Interest Clusters */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="rounded-3xl p-5 glass-surface"
        >
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-4 h-4 text-aurora" />
            <span className="text-label uppercase tracking-widest text-text-dim">兴趣图谱</span>
          </div>

          <div className="space-y-3">
            {interestClusters.map((cluster, i) => (
              <motion.div
                key={cluster.label}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + i * 0.06 }}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-caption text-text-secondary">{cluster.label}</span>
                  <span className="text-micro text-text-dim">{cluster.activities} 个活动</span>
                </div>
                <div className="h-1 rounded-full bg-glass-md overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${cluster.weight * 100}%` }}
                    transition={{ delay: 0.35 + i * 0.06, duration: 0.7, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${cluster.color}, ${cluster.color}40)` }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* AI Insights */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-3xl p-5 glass-surface"
        >
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-pulse" />
            <span className="text-label uppercase tracking-widest text-text-dim">AI 洞察</span>
          </div>

          <div className="space-y-3">
            {useStore.getState().aiInsights.map((insight, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.08 }}
                className="p-3 rounded-2xl"
                style={{
                  background: insight.type === 'recall'
                    ? 'rgba(107,127,255,0.08)'
                    : insight.type === 'pattern'
                    ? 'rgba(52,211,153,0.08)'
                    : 'rgba(167,139,250,0.08)',
                  border: `1px solid ${
                    insight.type === 'recall' ? 'rgba(107,127,255,0.2)' :
                    insight.type === 'pattern' ? 'rgba(52,211,153,0.2)' :
                    'rgba(167,139,250,0.2)'
                  }`,
                }}
              >
                <div className="flex items-start gap-2">
                  <Zap className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{
                    color: insight.type === 'recall' ? '#6B7FFF' :
                           insight.type === 'pattern' ? '#34D399' : '#A78BFA'
                  }} />
                  <div>
                    <p className="text-caption font-medium text-text-primary mb-0.5">{insight.title}</p>
                    <p className="text-micro text-text-secondary">{insight.body}</p>
                    <p className="text-micro text-text-ghost mt-1">置信度 {Math.round(insight.confidence * 100)}%</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Trajectory quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="px-2 py-4 text-center"
        >
          <p className="text-caption text-text-ghost italic leading-relaxed">
            "看到，就已经安排好。"
          </p>
          <p className="text-micro text-text-ghost/50 mt-1">— In GAFA · Time OS</p>
        </motion.div>
      </div>
    </div>
  )
}
