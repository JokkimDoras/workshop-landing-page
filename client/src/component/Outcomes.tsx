import React from 'react';

const Outcomes: React.FC = () => {
  const programmaticMilestones = [
    { step: '01', title: 'Computational Logic Operations', details: 'Synthesize complex conditional parameters, loop iterations, and sequential branching logics via systematic tactile workflows.' },
    { step: '02', title: 'Virtual Robotic Kinematics', desc: 'Direct complex multi-degree simulated mechanics inside strict environment frameworks, controlling speed, acceleration, and friction matrices.' },
    { step: '03', title: 'Computer Vision Processing Maps', desc: 'Integrate live image detection, learning to frame and map unique object tracking structures via client webcam captures.' },
    { step: '04', title: 'Defensive Algorithmic Execution', desc: 'Develop deep error diagnostics comprehension. Isolate script exceptions, trace data runtime logic arrays, and patch functional code scripts.' },
    { step: '05', title: 'Functional Capstone Deployment Paradigm', desc: 'Architect, configure, and deploy a comprehensive system prototype for public review and evaluation on graduation day.' }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Structural Accent Shapes */}
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-slate-50 rounded-full blur-3xl pointer-events-none -z-10" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Layout Typography Segment Block Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-extrabold text-indigo-600 uppercase tracking-widest px-3 py-1 bg-indigo-50 rounded-full">
            CURRICULUM BLUEPRINT
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-4 mb-4">
            Definitive Operational Capabilities
          </h2>
          <p className="text-slate-500 font-medium text-base leading-relaxed">
            We abandon passive, non-interactive visual feeds. Our program metrics are strictly built to ensure execution competence across five core engineering blocks.
          </p>
        </div>

        {/* Structural Matrix Flex Grid Block */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {programmaticMilestones.map((milestone, idx) => (
            <div 
              key={idx} 
              className={`p-8 rounded-2xl border border-slate-200 bg-slate-50/40 hover:bg-white hover:shadow-2xl hover:border-indigo-200 transition-all duration-300 relative group flex flex-col justify-between ${
                idx === 4 ? 'md:col-span-2 lg:col-span-3 bg-gradient-to-r from-indigo-950 to-slate-900 border-none text-white p-10 shadow-xl' : ''
              }`}
            >
              <div>
                {/* Structural Metric Display Tracker Item */}
                <div className="flex items-center justify-between mb-6">
                  <span className={`text-sm font-mono font-black ${idx === 4 ? 'text-amber-400' : 'text-indigo-600'}`}>
                    PHASE_MODULE // {milestone.step}
                  </span>
                  
                  {/* Decorative Inline Vector Anchor */}
                  <svg className={`w-6 h-6 opacity-40 group-hover:opacity-100 transition-opacity ${idx === 4 ? 'text-indigo-400' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>

                {/* Internal Card Structural Header Text Elements */}
                <h3 className={`text-xl font-bold tracking-tight ${idx === 4 ? 'text-white text-2xl' : 'text-slate-900'}`}>
                  {milestone.title}
                </h3>
                
                <p className={`mt-4 text-sm leading-relaxed font-medium ${idx === 4 ? 'text-slate-300 max-w-2xl' : 'text-slate-600'}`}>
                  {milestone.desc || milestone.details}
                </p>
              </div>

              {/* Dynamic Bottom Context Label */}
              <div className="mt-6 pt-4 border-t border-slate-200/50 flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                <span className={idx === 4 ? 'text-amber-400' : 'text-indigo-600'}>Status Verified</span>
                <span className={idx === 4 ? 'text-slate-400' : 'text-slate-400'}>Practical Lab Evaluation Included</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Outcomes;