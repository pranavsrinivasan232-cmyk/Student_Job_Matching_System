import React, { useState, useRef, useMemo, useEffect } from 'react';
import { motion } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';

/**
 * AuthHero3DStage
 * Animated Interactive 3D Video Showcase Card.
 * 
 * Animations Included:
 * 1. Autonomous Organic Breathing Float (Smooth vertical float & subtle 3D hover drift)
 * 2. 3D Mouse Parallax Tilt with Cursor Tracking
 * 3. Cinematic Diagonal Glass Light Sweep / Glare Wave (Periodic iridescent shimmer)
 * 4. Floating Holographic Tech Particles drifting around the laptop and skill badges
 * 5. Ambient Tricolour Backlight Halo pulsing behind the card
 * 6. Dynamic Specular Cursor Glare with smooth radial gradient falloff
 * 7. Live 3D Stream Video Media Stage
 */
export default function AuthHero3DStage({ isDark = false }) {
  const cardRef = useRef(null);
  const videoRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, glareX: 50, glareY: 50, active: false });
  const [isHovered, setIsHovered] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  const toggleMute = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  // Floating Holographic Sparkle Particle Positions
  const floatingParticles = useMemo(
    () => [
      { left: 16, top: 44, x: 0, y: 0 }, // Near Python
      { left: 24, top: 32, x: 0, y: 0 }, // Near Coding
      { left: 42, top: 30, x: 0, y: 0 }, // Near 92% Skill Match
      { left: 72, top: 26, x: 0, y: 0 }, // Near Certifications
      { left: 78, top: 40, x: 0, y: 0 }, // Near React.js
      { left: 82, top: 54, x: 0, y: 0 }, // Near React atom
      { left: 52, top: 62, x: 0, y: 0 }, // Over laptop keyboard
      { left: 60, top: 58, x: 0, y: 0 }  // Over laptop screen
    ],
    []
  );

  // Handle 3D Mouse Parallax Tilt
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -9; // smooth -9 to +9 deg
    const rotateY = ((x - centerX) / centerX) * 9;

    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;

    setTilt({ x: rotateX, y: rotateY, glareX, glareY, active: true });
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0, glareX: 50, glareY: 50, active: false });
    setIsHovered(false);
  };

  return (
    <div className="w-full flex flex-col items-center justify-center relative select-none">
      {/* 1. Ambient Backlight Breathing Glow */}
      <div
        className={`absolute -inset-4 rounded-[40px] blur-2xl pointer-events-none transition-all duration-700 -z-10 ${
          isDark
            ? 'bg-gradient-to-r from-cyan-500/15 via-blue-600/15 to-purple-600/15'
            : 'bg-gradient-to-r from-orange-400/20 via-sky-400/20 to-emerald-400/20'
        } ${isHovered ? 'scale-105 opacity-100' : 'scale-100 opacity-75 animate-pulse'}`}
      />

      {/* 2. Autonomous Organic Floating Wrapper */}
      <motion.div
        animate={
          isHovered
            ? { y: 0 }
            : {
                y: [0, -8, 0],
                rotateZ: [0, 0.35, 0, -0.35, 0]
              }
        }
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        className="w-full max-w-[500px] perspective-[1200px]"
      >
        {/* 3. 3D Tilt Card Surface */}
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(${
              tilt.active ? '1.025, 1.025, 1.025' : '1, 1, 1'
            })`,
            transformStyle: 'preserve-3d',
            transition: tilt.active ? 'transform 0.08s ease-out' : 'transform 0.5s ease-out'
          }}
          className={`relative w-full rounded-3xl overflow-hidden group cursor-grab active:cursor-grabbing transition-shadow duration-300 ${
            isDark
              ? 'shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] border border-white/15 bg-slate-900'
              : 'shadow-[0_20px_50px_-12px_rgba(0,0,0,0.12)] border border-slate-200/90 bg-white'
          }`}
        >
          {/* Base Cinematic 3D Video Media Stage */}
          <div className="relative w-full aspect-square overflow-hidden rounded-3xl bg-slate-900">
            <video
              ref={videoRef}
              src="https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/cloudinarry%20to%20cloudflare/202606021731-e_hqa6sn.mp4"
              poster="/assets/3d_showcase/login_hero_mac_4k.jpg"
              autoPlay
              loop
              muted={isMuted}
              playsInline
              className="w-full h-full object-cover block select-none rounded-3xl transition-transform duration-500 group-hover:scale-[1.01]"
            />
            
            {/* Live 3D Experience Badge & Mute Toggle */}
            <div className="absolute bottom-3 left-3 z-30 flex items-center gap-2">
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/70 backdrop-blur-md text-[11px] font-bold text-white border border-white/20 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                3D Live Scene
              </span>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute video" : "Mute video"}
                className="p-1.5 rounded-full bg-slate-950/70 hover:bg-slate-900 backdrop-blur-md text-white border border-white/20 shadow-sm transition-all cursor-pointer"
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* 4. Cinematic Glass Light Sweep Wave (Iridescent Shimmer) */}
          <motion.div
            initial={{ x: '-150%', opacity: 0 }}
            animate={{
              x: ['180%', '-150%'],
              opacity: [0, 0.42, 0]
            }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: 'easeInOut',
              repeatDelay: 2.5
            }}
            className="absolute inset-0 pointer-events-none w-[65%] h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-28deg] mix-blend-overlay"
          />

          {/* 5. Floating Holographic Tech Particles drifting around badges & laptop */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
            {floatingParticles.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{
                  y: [0, -14, 0],
                  x: [0, i % 2 === 0 ? 6 : -6, 0],
                  opacity: [0.35, 0.95, 0.35],
                  scale: [0.75, 1.25, 0.75]
                }}
                transition={{
                  duration: 2.8 + (i % 3) * 0.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 0.35
                }}
                style={{
                  left: `${p.left}%`,
                  top: `${p.top}%`
                }}
                className={`absolute rounded-full blur-[0.4px] pointer-events-none ${
                  i % 3 === 0
                    ? 'w-2 h-2 bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]'
                    : i % 3 === 1
                    ? 'w-2.5 h-2.5 bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.9)]'
                    : 'w-1.5 h-1.5 bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]'
                }`}
              />
            ))}
          </div>

          {/* 6. Dynamic Specular Cursor Glare */}
          {tilt.active && (
            <div
              className="absolute inset-0 pointer-events-none transition-opacity duration-300 rounded-3xl"
              style={{
                background: `radial-gradient(circle 380px at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.26) 0%, rgba(255,255,255,0.06) 45%, transparent 75%)`,
                mixBlendMode: 'overlay'
              }}
            />
          )}
        </div>
      </motion.div>
    </div>
  );
}
