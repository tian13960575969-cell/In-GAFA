import { motion } from 'framer-motion'
import { Settings, ChevronRight, Layers, Sparkles, Bell, Moon, Globe, HelpCircle } from 'lucide-react'
import { GlassCard } from '../components/ui'

const settingsGroups = [
  {
    title: 'AI 系统',
    items: [
      { icon: Sparkles, label: 'AI 兴趣模型', desc: '管理 AI 学习到的你的偏好', color: '#6B7FFF' },
      { icon: Layers, label: 'Soft Hold 规则', desc: '多久后系统自动提醒', color: '#A78BFA' },
      { icon: Bell, label: '召回提醒', desc: '活动前多久重新激活', color: '#34D399' },
    ]
  },
  {
    title: '时间轴',
    items: [
      { icon: Moon, label: '深色模式', desc: '始终深色', color: '#6B7FFF' },
      { icon: Globe, label: '时区', desc: 'Asia/Shanghai (UTC+8)', color: '#FBBF24' },
    ]
  },
  {
    title: '关于',
    items: [
      { icon: HelpCircle, label: '关于 In GAFA', desc: 'Time OS · Ver 0.1.0', color: '#FB7185' },
    ]
  }
]

export const ProfilePage = () => {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="pt-safe px-5 pb-4 shrink-0">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-micro text-text-ghost uppercase tracking-widest mb-1"
        >
          个人 · 设置
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-title text-text-primary font-light"
        >
          你
        </motion.h1>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-none pb-32">
        {/* Profile card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-4 mb-5 p-5 rounded-3xl glass-surface"
        >
          {/* Avatar */}
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-pulse-dim border border-pulse/30 flex items-center justify-center">
              <span className="text-heading text-pulse font-light">Z</span>
            </div>
            <div>
              <h2 className="text-heading text-text-primary">zhanghaitian</h2>
              <p className="text-caption text-text-dim">广州美术学院 · 视觉传达系</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: '已锁定', value: '2' },
              { label: 'Soft Hold', value: '1' },
              { label: '探索时长', value: '4h' },
            ].map(({ label, value }) => (
              <div key={label} className="rounded-xl bg-glass p-2.5 text-center">
                <p className="text-heading text-text-primary font-light">{value}</p>
                <p className="text-micro text-text-ghost">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Settings groups */}
        {settingsGroups.map((group, gi) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + gi * 0.06 }}
            className="mx-4 mb-4"
          >
            <p className="text-label text-text-ghost uppercase tracking-widest mb-2 px-1">{group.title}</p>
            <div className="rounded-2xl glass-surface overflow-hidden">
              {group.items.map(({ icon: Icon, label, desc, color }, i) => (
                <div key={label}>
                  <div className="flex items-center gap-3 px-4 py-3.5">
                    <div
                      className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: `${color}18`, border: `1px solid ${color}25` }}
                    >
                      <Icon className="w-4 h-4" style={{ color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-body text-text-primary">{label}</p>
                      <p className="text-micro text-text-dim">{desc}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-text-ghost shrink-0" />
                  </div>
                  {i < group.items.length - 1 && (
                    <div className="h-px bg-border-dim mx-4" />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ))}

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="px-5 py-4 text-center"
        >
          <p className="text-micro text-text-ghost">In GAFA · Time OS</p>
          <p className="text-micro text-text-ghost/50 mt-0.5">"看到，就已经安排好。"</p>
        </motion.div>
      </div>
    </div>
  )
}
