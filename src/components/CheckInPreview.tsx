import { motion } from 'framer-motion'
import { Sparkles, Flame, AlertTriangle, Zap } from 'lucide-react'
import { useStore } from '@/store/useStore'
import { previewCheckIn, getStreakMultiplier } from '@/utils/cultivation'

export default function CheckInPreview() {
  const { cultivator, getTodayRecord } = useStore()
  const todayRecord = getTodayRecord()
  const alreadyCheckedIn = !!todayRecord?.checkedIn

  const preview = previewCheckIn(cultivator, false)
  const nextMultiplier = getStreakMultiplier(cultivator.streakDays + 1)

  if (alreadyCheckedIn) {
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-amber-500/20 bg-gradient-to-br from-amber-950/30 to-zinc-900/50 p-4"
    >
      <div className="mb-3 flex items-center gap-2">
        <Sparkles size={16} className="text-amber-400" />
        <span className="text-sm font-medium text-amber-400">本次修炼预演</span>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-lg border border-zinc-700/30 bg-zinc-800/30 p-3">
          <div className="mb-1 flex items-center gap-1">
            <Zap size={12} className="text-amber-400" />
            <span className="text-xs text-zinc-500">预计修为</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-bold text-amber-300">+{preview.expGained}</span>
            {preview.multiplier !== 1 && (
              <span className="text-xs text-zinc-500">
                ×{preview.multiplier.toFixed(1)}
              </span>
            )}
          </div>
        </div>

        <div className="rounded-lg border border-zinc-700/30 bg-zinc-800/30 p-3">
          <div className="mb-1 flex items-center gap-1">
            <Flame size={12} className="text-orange-400" />
            <span className="text-xs text-zinc-500">预计连签</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-bold text-orange-300">{preview.newStreakDays}</span>
            <span className="text-xs text-zinc-500">天</span>
            {!preview.inQiDeviation && nextMultiplier !== getStreakMultiplier(cultivator.streakDays) && (
              <span className="ml-1 text-xs text-amber-500">
                ×{nextMultiplier.toFixed(1)}
              </span>
            )}
          </div>
        </div>

        <div className="rounded-lg border border-zinc-700/30 bg-zinc-800/30 p-3">
          <div className="mb-1 flex items-center gap-1">
            {preview.canBreakthrough ? (
              <Sparkles size={12} className="text-emerald-400" />
            ) : (
              <AlertTriangle size={12} className="text-zinc-500" />
            )}
            <span className="text-xs text-zinc-500">突破可能</span>
          </div>
          <div>
            {preview.canBreakthrough ? (
              <span className="text-sm font-bold text-emerald-400">可突破</span>
            ) : (
              <span className="text-sm text-zinc-600">否</span>
            )}
          </div>
        </div>
      </div>

      {preview.inQiDeviation && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-3 flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-950/20 px-3 py-2"
        >
          <AlertTriangle size={14} className="text-red-400" />
          <span className="text-xs text-red-400">
            走火入魔中，修为减半，连签重置
          </span>
        </motion.div>
      )}
    </motion.div>
  )
}
