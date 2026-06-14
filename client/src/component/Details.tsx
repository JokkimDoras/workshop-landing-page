import React, { useState } from 'react';
// Importing professional, high-fidelity vector icon nodes
import { LuUserCheck, LuCalendarDays, LuMonitor, LuCreditCard, LuRocket } from 'react-icons/lu';

interface MetricDetail {
  id: string;
  label: string;
  value: string;
  meta: string;
  icon: React.ReactNode; // Updated type from string to ReactNode
  glowColor: string;
  badgeText: string;
}

const Details: React.FC = () => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const analyticsMetrics: MetricDetail[] = [
    { 
      id: 'age', 
      label: 'Age Demographic', 
      value: '8–14 Years', 
      meta: 'Differentiated core tiers', 
      icon: <LuUserCheck className="w-6 h-6 text-orange-400" />, 
      glowColor: 'group-hover:shadow-orange-500/20', 
      badgeText: 'Tiered Delivery' 
    },
    { 
      id: 'duration', 
      label: 'Course Duration', 
      value: '4 Weeks', 
      meta: '8 Intensive Lab Sessions', 
      icon: <LuCalendarDays className="w-6 h-6 text-indigo-400" />, 
      glowColor: 'group-hover:shadow-indigo-500/20', 
      badgeText: 'Weekend Format' 
    },
    { 
      id: 'mode', 
      label: 'Learning Environment', 
      value: 'Live Online', 
      meta: 'Interactive Sync Audio/Video', 
      icon: <LuMonitor className="w-6 h-6 text-purple-400" />, 
      glowColor: 'group-hover:shadow-purple-500/20', 
      badgeText: '100% Remote' 
    },
    { 
      id: 'fee', 
      label: 'Tuition Fee', 
      value: '₹2,999', 
      meta: 'All inclusive. One-time payment', 
      icon: <LuCreditCard className="w-6 h-6 text-emerald-400" />, 
      glowColor: 'group-hover:shadow-emerald-500/20', 
      badgeText: 'Best Value' 
    },
    { 
      id: 'start', 
      label: 'Cohort Launch', 
      value: '15 July 2026', 
      meta: 'Onboarding sequences open early', 
      icon: <LuRocket className="w-6 h-6 text-amber-400" />, 
      glowColor: 'group-hover:shadow-amber-500/20', 
      badgeText: 'Next Batch' 
    },
  ];

  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden border-b border-slate-900">
      {/* Animated Matrix Background Accent Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
      <div className="absolute -right-24 top-12 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none animate-[pulse_6s_infinite]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Animated Structural Section Title Header Block */}
        <div className="text-center md:text-left flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1 rounded-md text-xs font-mono text-amber-400 mb-3 tracking-widest animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              LIVE TELEMETRY PARAMETERS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Workshop Engineering Specifications
            </h2>
          </div>
          
          {/* Custom Interactive Sync Progress Micro-Widget */}
          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl min-w-[260px] shadow-2xl backdrop-blur-sm self-center md:self-auto">
            <div className="flex justify-between text-xs font-mono text-slate-400 mb-1.5 font-bold">
              <span>COHORT ALLOCATION STATUS</span>
              <span className="text-orange-400 animate-pulse">84% FULL</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden p-[2px]">
              <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-orange-500 h-full rounded-full w-[84%] animate-[running-progress_2s_ease-out_1]" style={{ animationFillMode: 'forwards' }} />
            </div>
          </div>
        </div>

        {/* Dynamic 5-Column High-Fidelity Animated Card Grid Setup */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {analyticsMetrics.map((item) => {
            const isHovered = hoveredCard === item.id;
            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredCard(item.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`group relative bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 transform-gpu cursor-default backdrop-blur-xs ${item.glowColor} ${
                  isHovered ? '-translate-y-2 bg-slate-900/90 shadow-[0_12px_40px_rgba(0,0,0,0.5)] border-slate-700' : 'shadow-md'
                }`}
              >
                {/* Embedded Card Inner Dynamic Border Glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none duration-300" />
                
                <div>
                  {/* Top Control Bar inside Grid Node Asset */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shadow-inner transition-all duration-300 transform-gpu ${
                      isHovered ? 'scale-110 rotate-3 bg-slate-800 border-slate-600 ring-4 ring-indigo-500/10' : ''
                    }`}>
                      {item.icon}
                    </div>
                    
                    {/* Modern Micro-Badge Node Tag */}
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-slate-800 text-slate-400 border border-slate-700/50 group-hover:text-white group-hover:border-slate-600 transition-colors">
                      {item.badgeText}
                    </span>
                  </div>

                  {/* Semantic Metric Title Layer */}
                  <h3 className="text-[11px] font-extrabold text-slate-500 uppercase tracking-widest mb-1.5 transition-colors group-hover:text-indigo-400">
                    {item.label}
                  </h3>
                  
                  {/* Heavy High-Contrast Variable Display Typography */}
                  <p className="text-2xl font-black text-white tracking-tight leading-none drop-shadow-md">
                    {item.value}
                  </p>
                </div>

                {/* Footnote Metadata Display Wrapper Block with Slider Effect */}
                <div className="mt-8 pt-4 border-t border-slate-800/80 overflow-hidden">
                  <p className={`text-xs text-slate-400 font-medium tracking-wide transition-all duration-300 transform-gpu ${
                    isHovered ? 'translate-x-1 text-slate-200' : ''
                  }`}>
                    {item.meta}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Inline CSS Keyframe Injection to Handle Entry Loading bar Animation smoothly */}
        <style>{`
          @keyframes running-progress {
            0% { width: 0%; }
            100% { width: 84%; }
          }
        `}</style>

      </div>
    </section>
  );
};

export default Details;