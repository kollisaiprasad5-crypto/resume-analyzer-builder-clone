"use client"

import { motion } from "framer-motion"

export default function RotatingRobot() {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      className="relative w-24 h-24"
    >
      {/* Outer ring */}
      <motion.div
        className="absolute inset-0 border-4 border-transparent border-t-purple-500 border-r-blue-500 rounded-full"
        animate={{ rotate: -360 }}
        transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      />

      {/* Middle ring */}
      <motion.div
        className="absolute inset-2 border-2 border-transparent border-b-pink-500 border-l-purple-400 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      />

      {/* Center circle */}
      <div className="absolute inset-6 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg">
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          className="w-3 h-3 bg-white rounded-full"
        />
      </div>

      {/* Pulsing glow */}
      <motion.div
        className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-400 to-blue-400 opacity-30 blur-lg"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      />
    </motion.div>
  )
}
