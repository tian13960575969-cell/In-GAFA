import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from './store'
import { BottomNav } from './components/BottomNav'
import { ConflictModal } from './components/ConflictModal'
import { ActivityDetailSheet } from './components/ActivityDetailSheet'
import { TimeOSPage } from './pages/TimeOSPage'
import { DiscoverPage } from './pages/DiscoverPage'
import { SchedulePage } from './pages/SchedulePage'
import { ProfilePage } from './pages/ProfilePage'

const pageVariants = {
  enter: { opacity: 0, y: 12 },
  center: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
}

const pageTransition = {
  duration: 0.3,
  ease: [0.16, 1, 0.3, 1],
}

function App() {
  const { activeTab } = useStore()

  const pages = {
    timeline: <TimeOSPage />,
    discover: <DiscoverPage />,
    schedule: <SchedulePage />,
    profile: <ProfilePage />,
  }

  return (
    <div className="relative w-full h-full bg-void overflow-hidden">
      {/* Ambient background orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-32 -right-16 w-72 h-72 rounded-full blur-3xl opacity-[0.07]"
          style={{ background: 'radial-gradient(circle, #6B7FFF, transparent)' }}
        />
        <div
          className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full blur-3xl opacity-[0.05]"
          style={{ background: 'radial-gradient(circle, #A78BFA, transparent)' }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl opacity-[0.03]"
          style={{ background: 'radial-gradient(circle, #34D399, transparent)' }}
        />
      </div>

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.015]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(107,127,255,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(107,127,255,1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Page content */}
      <div className="relative z-10 h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={pageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={pageTransition}
            className="h-full flex flex-col"
          >
            {pages[activeTab]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <BottomNav />

      {/* Modals & Sheets */}
      <ConflictModal />
      <ActivityDetailSheet />
    </div>
  )
}

export default App
