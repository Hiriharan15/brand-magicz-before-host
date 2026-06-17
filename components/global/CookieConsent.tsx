'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, ChevronRight, X, Info, Settings2 } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function CookieConsent() {
  const [show, setShow] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true,
    functional: true,
    marketing: true
  });
  const pathname = usePathname();

  useEffect(() => {
    const consent = localStorage.getItem('bm_cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => setShow(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    saveConsent({ necessary: true, functional: true, marketing: true });
  };

  const handleRejectAll = () => {
    saveConsent({ necessary: true, functional: false, marketing: false });
  };

  const handleSavePreferences = () => {
    saveConsent(preferences);
  };

  const saveConsent = (data: typeof preferences) => {
    localStorage.setItem('bm_cookie_consent', JSON.stringify(data));
    setShow(false);
    // Here you would typically initialize your analytics based on the data
    console.log('Consent Saved:', data);
  };

  if (pathname.startsWith('/admin') || pathname.startsWith('/auth')) {
    return null;
  }

  return (
    <AnimatePresence>
      {show && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998]"
            onClick={() => setShowDetails(false)}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            className="fixed bottom-6 right-6 left-6 md:left-auto md:w-[450px] bg-[#121110] border border-white/10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-[9999] overflow-hidden"
          >
            <div className="p-8 md:p-10">
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#ffd627]/10 flex items-center justify-center border border-[#ffd627]/20">
                  <Shield className="text-[#ffd627]" size={24} />
                </div>
                <button 
                  onClick={() => setShow(false)}
                  className="p-2 text-white/20 hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <h2 className="text-2xl font-bold text-white mb-4 tracking-tight">Privacy Preference Center</h2>
              <p className="text-sm text-white/50 leading-relaxed mb-8">
                We use cookies to enhance your experience, analyze traffic, and show relevant ads. Your privacy is our priority. You can customize your preferences below.
              </p>

              <div className="space-y-4 mb-10">
                <AnimatePresence>
                  {showDetails && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="space-y-3 overflow-hidden"
                    >
                      {/* Necessary */}
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between">
                        <div>
                          <p className="text-sm font-bold text-white">Necessary</p>
                          <p className="text-[10px] text-white/30">Always Active</p>
                        </div>
                        <div className="w-10 h-5 rounded-full bg-[#ffd627] relative">
                          <div className="absolute right-1 top-1 w-3 h-3 rounded-full bg-white" />
                        </div>
                      </div>

                      {/* Functional */}
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between">
                        <div>
                          <p className="text-sm font-bold text-white">Functional</p>
                          <p className="text-[10px] text-white/30">Personalization & Analytics</p>
                        </div>
                        <button 
                          onClick={() => setPreferences({...preferences, functional: !preferences.functional})}
                          className={`w-10 h-5 rounded-full relative transition-colors ${preferences.functional ? 'bg-[#ffd627]' : 'bg-white/10'}`}
                        >
                          <motion.div 
                            animate={{ x: preferences.functional ? 22 : 4 }}
                            className="absolute top-1 w-3 h-3 rounded-full bg-white shadow-sm" 
                          />
                        </button>
                      </div>

                      {/* Marketing */}
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between">
                        <div>
                          <p className="text-sm font-bold text-white">Marketing</p>
                          <p className="text-[10px] text-white/30">Targeted Advertising</p>
                        </div>
                        <button 
                          onClick={() => setPreferences({...preferences, marketing: !preferences.marketing})}
                          className={`w-10 h-5 rounded-full relative transition-colors ${preferences.marketing ? 'bg-[#ffd627]' : 'bg-white/10'}`}
                        >
                          <motion.div 
                            animate={{ x: preferences.marketing ? 22 : 4 }}
                            className="absolute top-1 w-3 h-3 rounded-full bg-white shadow-sm" 
                          />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button 
                  onClick={() => setShowDetails(!showDetails)}
                  className="w-full py-3 rounded-full border border-white/10 text-white/40 text-[11px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-white/5 transition-all"
                >
                  <Settings2 size={14} />
                  {showDetails ? 'Hide Preferences' : 'Customize Preferences'}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={handleRejectAll}
                  className="py-4 rounded-full border border-white/10 text-white/60 font-bold text-xs hover:bg-white/5 transition-all"
                >
                  Reject All
                </button>
                <button 
                  onClick={showDetails ? handleSavePreferences : handleAcceptAll}
                  className="py-4 rounded-full text-black font-black text-xs uppercase tracking-wider hover:scale-[1.04] active:scale-95 transition-all"
                  style={{
                    background: `linear-gradient(135deg, #ffd627 0%, #ffe57a 50%, #ccab1f 100%)`,
                    boxShadow: `0 4px 14px rgba(255, 214, 39, 0.25)`,
                  }}
                >
                  {showDetails ? 'Save Choices' : 'Accept All'}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
