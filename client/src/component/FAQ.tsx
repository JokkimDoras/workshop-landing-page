import React, { useState } from 'react';

interface FaqRecord { questionText: string; answerText: string; moduleIndex: string; }

const FAQ: React.FC = () => {
  const dataset: FaqRecord[] = [
    { moduleIndex: 'FAQ-01', questionText: "Does my child require specialized physical hardware arrays or mechanical robotics kits?", answerText: "Absolutely not. We rely exclusively on advanced, browser-rendered physics modeling configurations. Children simulate operational kinematic actions on virtual mechanics arrays, completely cutting secondary kit investments out of the equation." },
    { moduleIndex: 'FAQ-02', questionText: "What happens if a child encounters a scheduling conflict and misses a live workshop slot?", answerText: "Operational integrity remains protected. Every single virtual class window is recorded in high definition and instantly updated to the dashboard repository array inside 24 structural hours, maintaining persistent active viewing rights for 6 full calendar months." },
    { moduleIndex: 'FAQ-03', questionText: "What exact hardware boundaries and network metrics are recommended?", answerText: "Any basic, operating computer system running Windows, MacOS, or ChromeOS with a standard functioning webcam and stable network access. All processing engines operate securely inside standard Google Chrome instances without local download steps." }
  ];

  const [toggledKey, setToggledKey] = useState<number | null>(null);

  return (
    <section className="py-24 bg-slate-50 border-t border-slate-200 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Core Block Heading Markup Segment */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-extrabold text-indigo-600 uppercase tracking-widest block mb-2">
            RESOLVING UNCERTAINTIES
          </span>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            Frequently Answered Realities
          </h2>
          <p className="text-sm text-slate-500 font-medium mt-2">
            Clear, explicit answers regarding the upcoming workshop infrastructure constraints and cohort system mechanics.
          </p>
        </div>

        {/* Structural Mapping Layout Node Loop */}
        <div className="space-y-4">
          {dataset.map((item, targetIndex) => {
            const isCurrentlyVisible = toggledKey === targetIndex;
            return (
              <div 
                key={targetIndex} 
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200"
              >
                {/* Structural Interactive Control Anchor Link Element */}
                <button
                  onClick={() => setToggledKey(isCurrentlyVisible ? null : targetIndex)}
                  className="w-full p-6 text-left font-bold text-slate-800 flex justify-between items-center bg-white hover:bg-slate-50/50 transition-colors duration-150 outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-inset"
                >
                  <div className="flex items-center gap-4 pr-4">
                    <span className="text-xs font-mono font-bold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-md flex-shrink-0">
                      {item.moduleIndex}
                    </span>
                    <span className="text-base sm:text-lg tracking-tight text-slate-900">
                      {item.questionText}
                    </span>
                  </div>
                  
                  {/* Adaptive Mechanical Layout Indicator Symbol */}
                  <div className={`w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center border border-slate-200 text-slate-500 font-bold text-lg flex-shrink-0 transition-transform duration-200 ${isCurrentlyVisible ? 'rotate-45 bg-indigo-50 border-indigo-200 text-indigo-600' : ''}`}>
                    ＋
                  </div>
                </button>

                {/* Explicit Height Controlled Visibility Outer Shell Animation Block */}
                <div 
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isCurrentlyVisible ? 'max-h-[300px] border-t border-slate-100' : 'max-h-0'
                  }`}
                >
                  <div className="p-6 bg-slate-50/40 text-sm text-slate-600 leading-relaxed font-medium">
                    {item.answerText}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQ;