import React, { useRef } from 'react';
import Hero from './component/Hero';
import Details from './component/Details';
import Outcomes from './component/Outcomes';
import FAQ from './component/FAQ';
import RegistrationForm from './component/RegistrationForm';


const App: React.FC = () => {
  const formRef = useRef<HTMLDivElement>(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased">
      <Hero onCtaClick={scrollToForm} />
      <Details />
      <Outcomes />
      <FAQ />
      <div ref={formRef}>
        <RegistrationForm />
      </div>
      <footer className="bg-slate-900 text-slate-400 py-6 text-center text-sm border-t border-slate-800">
        © 2026 Kidrove. All rights reserved.
      </footer>
    </div>
  );
};

export default App;