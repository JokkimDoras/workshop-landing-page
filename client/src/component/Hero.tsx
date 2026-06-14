import React from 'react';
// Importing targeted high-fidelity UI vector nodes for education metrics
import { LuSparkles, LuUsers, LuMonitorCheck, LuGamepad, LuArrowRight } from 'react-icons/lu';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50 via-white to-slate-50 pt-28 pb-24 px-4 sm:px-6 lg:px-8 border-b border-slate-200">
      {/* Playful structural geometric grid & background canvas blobs */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-70 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_60%,transparent_100%)]" />
      <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-amber-200/30 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20 animate-pulse" />
      <div className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-purple-200/30 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

      {/* Main Responsive Structural Outer Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block Column: Strategic Content & High-Conversion Action Stack */}
          <div className="lg:col-span-7 text-left flex flex-col justify-center">
            
            {/* Bright Interactive Micro-Badge Node */}
            <div className="self-start inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-1.5 rounded-full text-xs font-extrabold tracking-wider shadow-md mb-6 animate-bounce">
              <LuSparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>KIDROVE SUMMER ACCELERATOR 2026</span>
            </div>

            {/* Asymmetric Heavy Premium Creative Typography */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900 leading-[1.08] mb-6">
              Turn Screen Time Into <br />
              <span className="relative inline-block text-indigo-600 drop-shadow-sm">
                Robotics Engineering
                <span className="absolute left-0 bottom-1 w-full h-2 bg-yellow-400 -z-10 rounded-full transform -rotate-1" />
              </span>
            </h1>

            {/* Structured Value Proposition Description Paragraph */}
            <p className="text-base sm:text-lg text-slate-600 max-w-xl font-medium leading-relaxed mb-8">
              A comprehensive, project-driven 4-week virtual lab environment where kids ages 8–14 write real script logic, map core computer vision variables, and deploy operational AI simulations.
            </p>

            {/* Trust Infrastructure Features Bullet Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 max-w-lg">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                {/* <LuCheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" /> */}
                <span>No Hardware Kit Purchase Required</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                {/* <LuCheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" /> */}
                <span>Live Collaborative Class Dashboard</span>
              </div>
            </div>

            {/* High-Impact Interactive Action Button Core */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onCtaClick}
                className="group relative inline-flex items-center justify-center bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-black px-8 py-4 rounded-xl shadow-[0_10px_25px_rgba(245,158,11,0.35)] hover:shadow-[0_12px_30px_rgba(245,158,11,0.5)] transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 text-base gap-2"
              >
                Secure Access Seat
                <LuArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
              </button>
              
              <div className="flex flex-col px-1 text-center sm:text-left">
                <span className="text-sm font-extrabold text-slate-800">Flat Rate: ₹2,999 INR</span>
                <span className="text-xs font-semibold text-slate-400 mt-0.5">Application window terminates June 15</span>
              </div>
            </div>

          </div>

          {/* Right Block Column: High-Fidelity Asymmetric Interactive Visual Presentation Grid */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="relative w-full max-w-[440px] mx-auto aspect-square flex items-center justify-center">
              
              {/* Primary Background Structural Canvas Display Panel */}
              <div className="absolute inset-4 bg-gradient-to-tr from-indigo-600 via-indigo-600 to-purple-600 rounded-3xl shadow-[0_20px_50px_rgba(79,70,229,0.25)] transform rotate-2 overflow-hidden group border-4 border-white">
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />
                <div className="absolute inset-0 flex flex-col justify-between p-6 text-white z-10">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono tracking-widest bg-white/20 px-2 py-0.5 rounded-md font-bold backdrop-blur-sm">MODULE_RUNNER // ACTIVE</span>
                    <LuMonitorCheck className="w-5 h-5 text-amber-300" />
                  </div>
                  <div className="mb-4">
                    <span className="text-xs text-indigo-200 font-bold uppercase tracking-wider block">CAPSTONE WORKSPACE</span>
                    <p className="text-xl font-black tracking-tight mt-0.5">Simulated Autonomous Trajectory System</p>
                  </div>
                </div>
              </div>

              {/* Floating Layer Badge Node A: Student Metric Proof Counter */}
              <div className="absolute -top-2 -left-2 bg-white border border-slate-200/80 p-3.5 rounded-2xl shadow-[0_8px_20px_rgba(0,0,0,0.06)] flex items-center gap-3 transform -rotate-3 hover:rotate-0 transition-transform duration-300 z-20">
                <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500 shadow-inner">
                  <LuUsers className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">GLOBAL ALUMNI</span>
                  <span className="text-sm font-black text-slate-800">5,000+ Students</span>
                </div>
              </div>

              {/* Floating Layer Badge Node B: Gamified Curriculum Label */}
              <div className="absolute -bottom-2 -right-2 bg-white border border-slate-200/80 p-3.5 rounded-2xl shadow-[0_8px_20px_rgba(0,0,0,0.06)] flex items-center gap-3 transform rotate-3 hover:rotate-0 transition-transform duration-300 z-20">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-500 shadow-inner">
                  <LuGamepad className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">ENGAGEMENT ENGINE</span>
                  <span className="text-sm font-black text-slate-800">100% Gamified Labs</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;