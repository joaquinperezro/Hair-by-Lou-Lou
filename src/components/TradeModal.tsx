import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface TradeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TradeModal: React.FC<TradeModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    salonName: '',
    abn: '',
    role: 'Salon Owner',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#3A2B27]/70 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-xl bg-[#F6F0E9] shadow-2xl border border-[#E9D9CF] z-10 overflow-hidden animate-in zoom-in-95 duration-200 my-auto">
        
        {/* Header */}
        <div className="bg-[#3A2B27] text-[#F6F0E9] p-6 border-b border-[#B98772]/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#9C8173]" />
            <div>
              <h2 className="font-serif text-2xl font-normal uppercase text-[#F6F0E9]">
                TRADE APPLICATION
              </h2>
              <p className="text-[10px] text-[#9C8173] uppercase tracking-widest font-sans">
                EXCLUSIVE WHOLESALE & BACKBAR ACCESS
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#F6F0E9]/70 hover:text-[#F6F0E9] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <CheckCircle2 className="w-16 h-16 text-[#B98772] mx-auto" />
              <h3 className="font-serif text-3xl text-[#2D2421]">
                Application Submitted
              </h3>
              <p className="text-xs text-[#2D2421]/80 max-w-md mx-auto font-normal leading-relaxed">
                Thank you, <strong className="text-[#2D2421]">{formData.fullName}</strong>. Our trade verifications team is reviewing your details for <strong className="text-[#2D2421]">{formData.salonName || 'your salon'}</strong>. You will receive an approval email within 24 business hours.
              </p>
              <button
                onClick={onClose}
                className="mt-4 px-8 py-3.5 bg-[#3A2B27] text-[#F6F0E9] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#B98772] rounded-xl transition-colors"
              >
                RETURN TO BOUTIQUE
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs text-[#2D2421]/70 leading-relaxed font-normal">
                Qualified hairstylists, colourists, and salon owners receive dedicated trade pricing and priority shipping across Australia.
              </p>

              <div>
                <label className="block text-[10px] font-semibold tracking-[0.2em] uppercase text-[#2D2421] mb-1">
                  FULL NAME *
                </label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="e.g. Eleanor Vance"
                  className="w-full bg-[#F6F0E9] border border-[#2D2421]/30 px-3.5 py-2.5 text-xs text-[#2D2421] rounded-lg focus:outline-none focus:border-[#B98772]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold tracking-[0.2em] uppercase text-[#2D2421] mb-1">
                  WORK EMAIL *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. eleanor@salonstudio.com.au"
                  className="w-full bg-[#F6F0E9] border border-[#2D2421]/30 px-3.5 py-2.5 text-xs text-[#2D2421] rounded-lg focus:outline-none focus:border-[#B98772]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-semibold tracking-[0.2em] uppercase text-[#2D2421] mb-1">
                    SALON NAME *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.salonName}
                    onChange={(e) => setFormData({ ...formData, salonName: e.target.value })}
                    placeholder="e.g. Velvet Hair Studio"
                    className="w-full bg-[#F6F0E9] border border-[#2D2421]/30 px-3.5 py-2.5 text-xs text-[#2D2421] rounded-lg focus:outline-none focus:border-[#B98772]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold tracking-[0.2em] uppercase text-[#2D2421] mb-1">
                    ABN / QUALIFICATION ID
                  </label>
                  <input
                    type="text"
                    value={formData.abn}
                    onChange={(e) => setFormData({ ...formData, abn: e.target.value })}
                    placeholder="11 222 333 444"
                    className="w-full bg-[#F6F0E9] border border-[#2D2421]/30 px-3.5 py-2.5 text-xs text-[#2D2421] rounded-lg focus:outline-none focus:border-[#B98772]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-semibold tracking-[0.2em] uppercase text-[#2D2421] mb-1">
                  PROFESSIONAL ROLE
                </label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full bg-[#F6F0E9] border border-[#2D2421]/30 px-3.5 py-2.5 text-xs text-[#2D2421] rounded-lg focus:outline-none focus:border-[#B98772]"
                >
                  <option value="Salon Owner">Salon Owner / Director</option>
                  <option value="Senior Stylist">Senior Stylist / Colourist</option>
                  <option value="Freelance Stylist">Freelance Session Stylist</option>
                  <option value="Apprentice">Hairdressing Apprentice</option>
                </select>
              </div>

              <div className="pt-4 border-t border-[#E9D9CF]">
                <button
                  type="submit"
                  className="w-full py-4 bg-[#3A2B27] text-[#F6F0E9] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#B98772] transition-colors shadow-md rounded-xl"
                >
                  SUBMIT TRADE APPLICATION
                </button>
                <p className="text-[10px] text-center text-[#2D2421]/50 uppercase tracking-widest mt-2">
                  SECURE TRADE VERIFICATION · AUSTRALIA-WIDE
                </p>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
