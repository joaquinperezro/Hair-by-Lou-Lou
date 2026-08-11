import React, { useEffect } from 'react';
import { ShoppingBag, X, Check } from 'lucide-react';

interface ToastProps {
  message: string;
  isVisible: boolean;
  onClose: () => void;
  onViewBag?: () => void;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  isVisible,
  onClose,
  onViewBag,
}) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 bg-[#3A2B27] text-[#F6F0E9] px-5 py-4 border border-[#B98772] shadow-2xl flex items-center gap-4 animate-in slide-in-from-bottom-5 fade-in duration-300 max-w-sm rounded-2xl">
      <div className="w-8 h-8 rounded-full bg-[#B98772] text-[#F6F0E9] flex items-center justify-center shrink-0">
        <Check className="w-4 h-4" />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold tracking-wider uppercase text-[#9C8173]">
          ADDED TO BAG
        </p>
        <p className="text-xs text-[#F6F0E9] font-medium truncate mt-0.5">
          {message}
        </p>
      </div>

      {onViewBag && (
        <button
          onClick={onViewBag}
          className="text-xs font-bold text-[#E9D9CF] hover:text-[#F6F0E9] underline tracking-wider uppercase shrink-0"
        >
          VIEW BAG
        </button>
      )}

      <button
        onClick={onClose}
        className="p-1 text-[#F6F0E9]/60 hover:text-[#F6F0E9]"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
