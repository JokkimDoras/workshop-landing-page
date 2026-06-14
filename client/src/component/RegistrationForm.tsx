import React, { useState, ChangeEvent, FormEvent } from 'react';

interface InputsStructure { parentName: string; parentEmail: string; parentPhone: string; }
interface StatusSchema { codeType: 'success' | 'error' | null; descriptionText: string; }

const RegistrationForm: React.FC = () => {
  const [formFields, setFormFields] = useState<InputsStructure>({ parentName: '', parentEmail: '', parentPhone: '' });
  const [networkLock, setNetworkLock] = useState<boolean>(false);
  const [executionAlert, setExecutionAlert] = useState<StatusSchema>({ codeType: null, descriptionText: '' });

  const captureInputState = (event: ChangeEvent<HTMLInputElement>) => {
    setFormFields({ ...formFields, [event.target.name]: event.target.value });
  };

  const dispatchFormSubmission = async (event: FormEvent) => {
    event.preventDefault();
    setNetworkLock(true);
    setExecutionAlert({ codeType: null, descriptionText: '' });

    // Map old key names explicitly to match Express API model requirements
    const payloadData = {
      name: formFields.parentName,
      email: formFields.parentEmail,
      phone: formFields.parentPhone
    };

    try {
      const liveResponse = await fetch('http://localhost:5000/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payloadData)
      });
      
      const parsedData = await liveResponse.json();
      
      if (!liveResponse.ok) {
        throw new Error(parsedData.message || 'Server structural parameters denied request.');
      }

      setExecutionAlert({ codeType: 'success', descriptionText: parsedData.message });
      setFormFields({ parentName: '', parentEmail: '', parentPhone: '' });
    } catch (caughtError: any) {
      setExecutionAlert({ codeType: 'error', descriptionText: caughtError.message || 'API connection pipeline drop.' });
    } finally {
      setNetworkLock(false);
    }
  };

  return (
    <section className="py-24 bg-white border-t border-slate-200 relative overflow-hidden">
      <div className="max-w-md mx-auto px-4 relative z-10">
        
        {/* Core Card Layout Interface Wrapper Box */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-[0_20px_50px_rgba(0,0,0,0.06)]">
          
          {/* Card Context Title Header Segments */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Initiate Seat Verification</h2>
            <p className="text-xs text-slate-400 font-bold mt-1 uppercase tracking-wider">
              No immediate financial processing required
            </p>
          </div>

          {/* Conditional Validation Status Output Alerts */}
          {executionAlert.codeType && (
            <div className={`p-4 mb-6 text-xs font-bold rounded-xl border leading-relaxed ${
              executionAlert.codeType === 'success' 
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200 shadow-sm' 
                : 'bg-rose-50 text-rose-800 border-rose-200 shadow-sm'
            }`}>
              {executionAlert.codeType === 'success' ? 'SUCCESS // ' : 'ERROR // '}
              {executionAlert.descriptionText}
            </div>
          )}

          {/* Main User Input Interactive Data Form Element */}
          <form onSubmit={dispatchFormSubmission} className="space-y-5">
            
            {/* Input Node Entry Block: Parent Name */}
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-1.5">
                Parent / Guardian Full Name
              </label>
              <input
                type="text" name="parentName" required disabled={networkLock} value={formFields.parentName} onChange={captureInputState}
                className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition-all outline-none text-sm text-slate-800 font-medium shadow-inner disabled:opacity-50"
                placeholder="e.g. Amit Kumar"
              />
            </div>

            {/* Input Node Entry Block: Email Address */}
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-1.5">
                Primary Communication Email
              </label>
              <input
                type="email" name="parentEmail" required disabled={networkLock} value={formFields.parentEmail} onChange={captureInputState}
                className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition-all outline-none text-sm text-slate-800 font-medium shadow-inner disabled:opacity-50"
                placeholder="e.g. amit.kumar@gmail.com"
              />
            </div>

            {/* Input Node Entry Block: Mobile Number */}
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-1.5">
                Active Mobile Contact Field
              </label>
              <input
                type="tel" name="parentPhone" required disabled={networkLock} value={formFields.parentPhone} onChange={captureInputState}
                className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition-all outline-none text-sm text-slate-800 font-medium shadow-inner disabled:opacity-50"
                placeholder="e.g. 9876543210"
              />
            </div>

            {/* Submit Action Execution Node Control */}
            <button
              type="submit" disabled={networkLock}
              className={`w-full py-4 mt-4 bg-slate-940 text-white font-extrabold rounded-xl text-sm transition-all tracking-wider shadow-md hover:shadow-lg bg-slate-900 ${
                networkLock ? 'opacity-50 cursor-wait bg-slate-700' : 'hover:bg-indigo-600 active:scale-[0.995]'
              }`}
            >
              {networkLock ? 'VALIDATING INFORMATION DATA...' : 'SUBMIT ADMISSION INQUIRY →'}
            </button>

          </form>
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;