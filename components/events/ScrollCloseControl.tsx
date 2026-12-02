'use client';

import { X } from 'lucide-react';

interface ScrollCloseControlProps {
  visible: boolean;
  disabled?: boolean;
  onClose: () => void;
}

/**
 * Accessible close control anchored cleanly to the opened scroll
 * so it remains reachable even when event details scroll vertically.
 */
export default function ScrollCloseControl({
  visible,
  disabled = false,
  onClose,
}: ScrollCloseControlProps) {
  return (
    <button
      type="button"
      onClick={onClose}
      disabled={disabled || !visible}
      aria-label="Close and roll back event scroll"
      className={`inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#5f4325]/60 bg-[#231910]/90 text-[#efe0be] hover:bg-[#362617] hover:text-white hover:border-[#b5945b] active:scale-95 shadow-[0_4px_14px_rgba(0,0,0,0.65)] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8ec4c0] [-webkit-tap-highlight-color:transparent] ${
        visible ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-75 pointer-events-none'
      }`}
    >
      <X className="w-4 h-4 sm:w-4.5 sm:h-4.5" aria-hidden="true" />
    </button>
  );
}
