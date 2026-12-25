import React from 'react';
import { motion } from 'motion/react';

export default function AuthHeroIllustration() {
  return (
    <div className="w-full lg:w-7/12 relative flex flex-col justify-center py-2 lg:py-4">
      
      {/* 1. Header Typography */}
      <div className="space-y-1.5 mb-4 relative z-20">
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#0D2B6B] tracking-tight"
        >
          Welcome <span className="text-[#FF8A00]">Back!</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-sm sm:text-base text-slate-600 font-medium max-w-md"
        >
          Continue your journey toward the right career.
        </motion.p>
      </div>

      {/* 2. Crystal-Clear 3D Animated Hero Stage with Depth */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        whileHover={{ y: -3 }}
        className="relative w-full max-w-[620px] rounded-3xl overflow-hidden shadow-[0_25px_60px_-15px_rgba(13,71,161,0.22)] border border-slate-200/90 bg-white group transition-all duration-500"
      >
        {/* Ultra-Clear 3D Video Media Stream */}
        <video
          src="https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/cloudinarry%20to%20cloudflare/202606021731-e_hqa6sn.mp4"
          poster="/assets/3d_showcase/login_hero_3d_hd.jpg"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-auto object-cover block select-none group-hover:scale-[1.02] transition-transform duration-700 ease-out"
        />

        {/* Soft Ambient Depth Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/15 via-transparent to-transparent pointer-events-none" />
      </motion.div>
    </div>
  );
}
