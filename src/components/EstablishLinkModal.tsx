import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface EstablishLinkModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EstablishLinkModal: React.FC<EstablishLinkModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'AI Engineering Inquiry', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel w-full max-w-lg rounded-3xl border border-[#00dbe9]/40 flex flex-col overflow-hidden shadow-2xl relative"
          >
            {/* Modal Header */}
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-[#131318]/90">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#00f0ff]">sensors</span>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#e4e1e9]">
                    ESTABLISH SIGNAL LINK
                  </h3>
                  <p className="font-code text-[11px] text-[#00dbe9]">
                    DIRECT PROTOCOL TO PATHIVADA RANJITH KUMAR
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-full border border-white/10 text-[#b9cacb] hover:text-[#00f0ff] hover:bg-white/5 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 md:p-8 space-y-6">
              {submitted ? (
                <div className="text-center py-12 space-y-4 animate-fadeIn">
                  <div className="w-16 h-16 bg-[#00dbe9]/20 text-[#00f0ff] rounded-full flex items-center justify-center mx-auto border border-[#00dbe9]/40">
                    <span className="material-symbols-outlined text-3xl">check_circle</span>
                  </div>
                  <h4 className="font-display text-2xl font-bold text-[#e4e1e9]">
                    TRANSMISSION RECEIVED
                  </h4>
                  <p className="font-code text-xs text-[#00dbe9]">
                    Signal acknowledged. Response will be dispatched via standard relay channels.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block font-code text-xs text-[#00dbe9] uppercase mb-1 font-semibold">
                      SENDER IDENTITY / NAME
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dr. Ada Lovelace"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-[#e4e1e9] font-body text-sm focus:outline-none focus:border-[#00dbe9] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-code text-xs text-[#00dbe9] uppercase mb-1 font-semibold">
                      RETURN SIGNAL ADDRESS / EMAIL
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@organization.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-[#e4e1e9] font-body text-sm focus:outline-none focus:border-[#00dbe9] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-code text-xs text-[#00dbe9] uppercase mb-1 font-semibold">
                      TRANSMISSION PAYLOAD / MESSAGE
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Outline proposed collaboration, AI system deployment, or research topic..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-[#e4e1e9] font-body text-sm focus:outline-none focus:border-[#00dbe9] transition-colors resize-none"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-4">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="font-code text-xs text-[#b9cacb] hover:text-[#00f0ff] flex items-center gap-1.5"
                    >
                      <span className="material-symbols-outlined text-sm">mail</span>
                      Direct Email
                    </a>

                    <button
                      type="submit"
                      className="font-code text-xs px-8 py-3 rounded-full bg-[#00dbe9] text-[#00363a] hover:bg-[#7df4ff] font-bold tracking-widest uppercase transition-all neon-pulse-hover cursor-pointer"
                    >
                      SEND TRANSMISSION
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
