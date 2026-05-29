import { motion } from 'framer-motion'
import { clsx } from 'clsx'
import { TimeBlockStatus } from '../types'

interface StatusBadgeProps {
  status: TimeBlockStatus
  className?: string
}

const statusConfig = {
  locked: { label: '已锁定', color: 'text-pulse', bg: 'bg-pulse-dim', dot: 'bg-pulse' },
  soft_hold: { label: 'Soft Hold', color: 'text-aurora', bg: 'bg-aurora-dim', dot: 'bg-aurora' },
  conflict: { label: '时间冲突', color: 'text-rose', bg: 'bg-rose-dim', dot: 'bg-rose' },
  canceled: { label: '已取消', color: 'text-text-dim', bg: 'bg-glass', dot: 'bg-text-dim' },
  past: { label: '已过去', color: 'text-text-ghost', bg: 'bg-glass', dot: 'bg-text-ghost' },
}

export const StatusBadge = ({ status, className }: StatusBadgeProps) => {
  const cfg = statusConfig[status]
  return (
    <span className={clsx('inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-label', cfg.bg, cfg.color, className)}>
      <span className={clsx('w-1.5 h-1.5 rounded-full', cfg.dot, status === 'soft_hold' && 'animate-pulse')} />
      {cfg.label}
    </span>
  )
}

interface InterestDotProps {
  level: 1 | 2 | 3
}

export const InterestDots = ({ level }: InterestDotProps) => (
  <span className="flex items-center gap-0.5">
    {[1, 2, 3].map(i => (
      <span
        key={i}
        className={clsx(
          'w-1.5 h-1.5 rounded-full transition-all',
          i <= level ? 'bg-pulse' : 'bg-text-ghost'
        )}
      />
    ))}
  </span>
)

interface TagProps {
  label: string
  className?: string
}

export const Tag = ({ label, className }: TagProps) => (
  <span className={clsx('px-2 py-0.5 rounded-full text-micro text-text-dim bg-glass border border-border-dim uppercase tracking-wider', className)}>
    {label}
  </span>
)

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  variant?: 'default' | 'elevated' | 'inset'
}

export const GlassCard = ({ children, className, onClick, variant = 'default' }: GlassCardProps) => (
  <motion.div
    onClick={onClick}
    whileTap={onClick ? { scale: 0.98 } : undefined}
    className={clsx(
      'rounded-2xl transition-all duration-200',
      variant === 'default' && 'glass-surface',
      variant === 'elevated' && 'glass-surface-md shadow-card',
      variant === 'inset' && 'bg-glass border border-border-dim',
      onClick && 'cursor-pointer active:opacity-80',
      className
    )}
  >
    {children}
  </motion.div>
)

interface PillButtonProps {
  children: React.ReactNode
  onClick?: () => void
  variant?: 'primary' | 'ghost' | 'danger' | 'soft'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  disabled?: boolean
}

export const PillButton = ({ children, onClick, variant = 'primary', size = 'md', className, disabled }: PillButtonProps) => (
  <motion.button
    whileTap={{ scale: 0.96 }}
    onClick={onClick}
    disabled={disabled}
    className={clsx(
      'rounded-full font-body font-medium transition-all duration-200 tap-highlight-none no-select',
      size === 'sm' && 'px-3 py-1.5 text-caption',
      size === 'md' && 'px-4 py-2 text-body',
      size === 'lg' && 'px-6 py-3 text-subheading',
      variant === 'primary' && 'bg-pulse text-white shadow-glow-pulse',
      variant === 'ghost' && 'bg-glass-md border border-border-soft text-text-secondary',
      variant === 'danger' && 'bg-rose-dim border border-rose/30 text-rose',
      variant === 'soft' && 'bg-aurora-dim border border-aurora/30 text-aurora',
      disabled && 'opacity-40 pointer-events-none',
      className
    )}
  >
    {children}
  </motion.button>
)

export const Divider = ({ className }: { className?: string }) => (
  <div className={clsx('h-px bg-border-dim w-full', className)} />
)

export const TimeLabel = ({ time }: { time: string }) => (
  <span className="text-micro text-text-ghost font-mono tracking-widest">{time}</span>
)

export const SectionHeader = ({ label, action, onAction }: { label: string; action?: string; onAction?: () => void }) => (
  <div className="flex items-center justify-between px-5 mb-3">
    <span className="text-label text-text-dim uppercase tracking-widest">{label}</span>
    {action && (
      <button onClick={onAction} className="text-caption text-pulse tap-highlight-none">
        {action}
      </button>
    )}
  </div>
)
