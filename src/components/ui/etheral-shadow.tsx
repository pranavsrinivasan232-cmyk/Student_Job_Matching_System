'use client';

import React, { useRef, useId, useEffect, type CSSProperties } from 'react';
import { animate, motion, useMotionValue, type AnimationPlaybackControls } from 'motion/react';

export interface ResponsiveImage {
  src: string;
  alt?: string;
  srcSet?: string;
}

export interface AnimationConfig {
  preview?: boolean;
  scale: number;
  speed: number;
}

export interface NoiseConfig {
  opacity: number;
  scale: number;
}

export interface ShadowOverlayProps {
  type?: 'preset' | 'custom';
  presetIndex?: number;
  customImage?: ResponsiveImage;
  sizing?: 'fill' | 'stretch';
  color?: string;
  animation?: AnimationConfig;
  noise?: NoiseConfig;
  style?: CSSProperties;
  className?: string;
  /** Optional title text centered inside the overlay (disabled by default when used as a background). */
  title?: React.ReactNode;
  children?: React.ReactNode;
}

function mapRange(
  value: number,
  fromLow: number,
  fromHigh: number,
  toLow: number,
  toHigh: number
): number {
  if (fromLow === fromHigh) {
    return toLow;
  }
  const percentage = (value - fromLow) / (fromHigh - fromLow);
  return toLow + percentage * (toHigh - toLow);
}

const useInstanceId = (): string => {
  const id = useId();
  const cleanId = id.replace(/:/g, '');
  return `shadowoverlay-${cleanId}`;
};

export function Component({
  customImage,
  sizing = 'fill',
  color = 'rgba(128, 128, 128, 1)',
  animation,
  noise,
  style,
  className,
  title,
  children,
}: ShadowOverlayProps) {
  const id = useInstanceId();
  const animationEnabled = Boolean(animation && animation.scale > 0);
  const feColorMatrixRef = useRef<SVGFEColorMatrixElement>(null);
  const hueRotateMotionValue = useMotionValue(180);
  const hueRotateAnimation = useRef<AnimationPlaybackControls | null>(null);

  const displacementScale = animation ? mapRange(animation.scale, 1, 100, 18, 72) : 0;
  const animationDuration = animation ? mapRange(animation.speed, 1, 100, 1000, 50) : 1;

  useEffect(() => {
    if (feColorMatrixRef.current && animationEnabled) {
      if (hueRotateAnimation.current) {
        hueRotateAnimation.current.stop();
      }
      hueRotateMotionValue.set(0);
      hueRotateAnimation.current = animate(hueRotateMotionValue, 360, {
        duration: animationDuration / 25,
        repeat: Infinity,
        repeatType: 'loop',
        repeatDelay: 0,
        ease: 'linear',
        delay: 0,
        onUpdate: (value: number) => {
          if (feColorMatrixRef.current) {
            feColorMatrixRef.current.setAttribute('values', String(value));
          }
        },
      });

      return () => {
        if (hueRotateAnimation.current) {
          hueRotateAnimation.current.stop();
        }
      };
    }
  }, [animationEnabled, animationDuration, hueRotateMotionValue]);

  const maskSize = sizing === 'stretch' ? '100% 100%' : 'cover';

  return (
    <div
      className={className}
      style={{
        overflow: 'hidden',
        position: 'relative',
        width: '100%',
        height: '100%',
        ...style,
      }}
    >
      {/* Ambient Ethereal Glow Layer (always renders reliably offline or online) */}
      <motion.div
        aria-hidden="true"
        animate={
          animationEnabled
            ? {
                scale: [1, 1.06, 1],
                rotate: [0, 3, -2, 0],
              }
            : undefined
        }
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          inset: '-10%',
          background: `radial-gradient(circle at 18% 22%, ${color}, transparent 48%), radial-gradient(circle at 82% 28%, ${color}, transparent 52%), radial-gradient(circle at 50% 82%, ${color}, transparent 55%)`,
          filter: 'blur(42px)',
        }}
      />

      {/* Organic Displacement Shadow Field */}
      <div
        style={{
          position: 'absolute',
          inset: -displacementScale,
          filter: animationEnabled ? `url(#${id}) blur(14px)` : 'blur(14px)',
        }}
      >
        {animationEnabled && animation && (
          <svg
            style={{ position: 'absolute', width: 1, height: 1, opacity: 0, pointerEvents: 'none' }}
            aria-hidden="true"
          >
            <defs>
              <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
                <feTurbulence
                  result="undulation"
                  numOctaves="2"
                  baseFrequency={`${mapRange(animation.scale, 0, 100, 0.001, 0.0005)},${mapRange(
                    animation.scale,
                    0,
                    100,
                    0.004,
                    0.002
                  )}`}
                  seed="0"
                  type="turbulence"
                />
                <feColorMatrix
                  ref={feColorMatrixRef}
                  in="undulation"
                  result="circulation"
                  type="hueRotate"
                  values="180"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="circulation"
                  scale={displacementScale}
                  result="dist"
                />
                <feDisplacementMap
                  in="dist"
                  in2="undulation"
                  scale={displacementScale}
                  result="output"
                />
              </filter>
            </defs>
          </svg>
        )}
        <div
          style={{
            backgroundImage: `radial-gradient(ellipse 65% 55% at 22% 30%, ${color} 0%, transparent 72%), radial-gradient(ellipse 60% 60% at 78% 70%, ${color} 0%, transparent 72%)`,
            ...(customImage?.src
              ? {
                  maskImage: `url('${customImage.src}')`,
                  WebkitMaskImage: `url('${customImage.src}')`,
                  maskSize,
                  WebkitMaskSize: maskSize,
                  maskRepeat: 'no-repeat',
                  WebkitMaskRepeat: 'no-repeat',
                  maskPosition: 'center',
                  WebkitMaskPosition: 'center',
                }
              : {}),
            width: '100%',
            height: '100%',
          }}
        />
      </div>

      {title && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
            zIndex: 10,
          }}
        >
          <h1 className="md:text-7xl text-6xl lg:text-8xl font-bold text-center text-foreground relative z-20">
            {title}
          </h1>
        </div>
      )}

      {noise && noise.opacity > 0 && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'radial-gradient(rgba(120, 113, 180, 0.22) 0.65px, transparent 0.65px)',
            backgroundSize: `${Math.max(10, Math.round(noise.scale * 14))}px ${Math.max(
              10,
              Math.round(noise.scale * 14)
            )}px`,
            opacity: noise.opacity * 0.25,
          }}
        />
      )}

      {children}
    </div>
  );
}

export const EtheralShadow = Component;
export default Component;
