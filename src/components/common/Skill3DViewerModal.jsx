import React, { useState } from 'react';
import Modal from './Modal';
import Interactive3DModel from './Interactive3DModel';
import Premium3DColourCanvas from './Premium3DColourCanvas';
import IndianStudentHero3D from './IndianStudentHero3D';
import { useApp } from '../../context/AppContext';
import { Sparkles, Layers, Award, Target, Zap, Orbit, GraduationCap } from 'lucide-react';

export default function Skill3DViewerModal({ isOpen, onClose }) {
  const { studentProfile, jobs } = useApp();
  const [activeView, setActiveView] = useState('student-studio'); // 'student-studio' | 'chromatic' | 'neural'

  const totalSkills = studentProfile?.skills?.length || 0;
  const verifiedBadges = studentProfile?.earnedBadges?.length || 0;
  const topJobsCount = jobs.filter(j => j.status === 'Active').length;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="3D Student Skill Space & Compatibility Core"
      subtitle="Interactive real-time WebGL visualization of student technical capabilities, skill density, and job matching vectors"
      maxWidth="max-w-4xl"
    >
      <div className="space-y-6">
        {/* View Mode Switcher Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900 text-white px-4 py-2.5 rounded-2xl border border-slate-800 shadow-md">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '4s' }} />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
              3D Interactive Studio:
            </span>
          </div>

          <div className="flex items-center gap-1.5 bg-black/50 p-1 rounded-xl border border-white/10 overflow-x-auto">
            <button
              type="button"
              onClick={() => setActiveView('student-studio')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all shrink-0 ${
                activeView === 'student-studio'
                  ? 'bg-gradient-to-r from-orange-600 via-amber-500 to-emerald-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5 text-amber-300" />
              <span>🇮🇳 Indian Student Studio</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveView('chromatic')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all shrink-0 ${
                activeView === 'chromatic'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>🏔️</span>
              <span>Tiranga Ice Mountain</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveView('neural')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all shrink-0 ${
                activeView === 'neural'
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Orbit className="w-3.5 h-3.5 text-cyan-300" />
              <span>Neural Skill Topology</span>
            </button>
          </div>
        </div>

        {/* Main 3D Model Display */}
        <div className="relative bg-gradient-to-br from-slate-950 via-navy-950 to-slate-900 rounded-3xl p-2 sm:p-4 border border-slate-800 shadow-2xl overflow-hidden">
          {/* 3D Scene View */}
          {activeView === 'student-studio' ? (
            <IndianStudentHero3D
              height="400px"
            />
          ) : activeView === 'chromatic' ? (
            <Premium3DColourCanvas
              height="400px"
              title="3D Himalayan Ice Mountain in Indian Flag Colours"
              showControls={true}
              initialShape="mountain"
              initialPalette="tiranga"
            />
          ) : (
            <Interactive3DModel
              height="400px"
              title="3D Skill-Job Spatial Match Matrix"
              showControls={true}
            />
          )}

          {/* Hologram Floating HUD Stats Overlay */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-3 pt-3 border-t border-white/10">
            <div className="p-3 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300 flex items-center justify-center gap-1">
                <Layers className="w-3 h-3" />
                <span>Active Skills</span>
              </span>
              <p className="text-xl font-extrabold text-white mt-0.5">{totalSkills}</p>
              <span className="text-[10px] text-slate-400">Indexed Nodes</span>
            </div>

            <div className="p-3 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-300 flex items-center justify-center gap-1">
                <Award className="w-3 h-3" />
                <span>Verified Badges</span>
              </span>
              <p className="text-xl font-extrabold text-white mt-0.5">{verifiedBadges}</p>
              <span className="text-[10px] text-slate-400">Certifications</span>
            </div>

            <div className="p-3 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300 flex items-center justify-center gap-1">
                <Target className="w-3 h-3" />
                <span>Live Positions</span>
              </span>
              <p className="text-xl font-extrabold text-white mt-0.5">{topJobsCount}</p>
              <span className="text-[10px] text-slate-400">Synapse Targets</span>
            </div>

            <div className="p-3 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 flex items-center justify-center gap-1">
                <Zap className="w-3 h-3" />
                <span>Compute Engine</span>
              </span>
              <p className="text-sm font-extrabold text-emerald-400 mt-1">60 FPS WebGL</p>
              <span className="text-[10px] text-slate-400">Realtime Math</span>
            </div>
          </div>
        </div>

        {/* 3D Skills Orbit Explanation & Technical Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-left">
          <div className="p-4 rounded-2xl bg-orange-50/70 border border-orange-200">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-600"></span>
              <h4 className="text-xs font-bold text-orange-950 uppercase tracking-wider">
                Indian Engineering Student Studio
              </h4>
            </div>
            <p className="text-xs text-orange-900 leading-relaxed">
              Features an Indian engineering student with animated floating technology icons, 3D holographic job matches, and a glowing skill-matching circular indicator.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
              <h4 className="text-xs font-bold text-blue-950 uppercase tracking-wider">
                3D Tiranga Mountain Core
              </h4>
            </div>
            <p className="text-xs text-blue-900 leading-relaxed">
              Himalayan ice mountain elevation mesh shaded with authentic Saffron peaks, White glaciers, and Green foothills, featuring the celestial Dharma wheel.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-200">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-600"></span>
              <h4 className="text-xs font-bold text-purple-950 uppercase tracking-wider">
                Neural Skill Topology
              </h4>
            </div>
            <p className="text-xs text-purple-900 leading-relaxed">
              Orbital crystalline nodes connecting student proficiencies to industry talent matrices with interactive raycasting.
            </p>
          </div>
        </div>
      </div>
    </Modal>
  );
}
