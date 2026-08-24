import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Info } from "lucide-react";

export default function ConceptBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem('bc-concept-dismissed') === '1') return;
    } catch { /* ignore */ }
    const t = setTimeout(() => setOpen(true), 900);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setOpen(false);
    try { sessionStorage.setItem('bc-concept-dismissed', '1'); } catch { /* ignore */ }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="status"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 260, damping: 26 }}
          className="relative z-[60] mx-4 sm:mx-auto mb-8 mt-4 max-w-[320px] rounded-xl border border-[#2A2620] bg-[#16140F]/95 p-4 pr-10 shadow-xl backdrop-blur-sm"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 shrink-0 text-[#D4A574]">
              <Info size={16} strokeWidth={1.8} />
            </span>
            <p className="text-[12px] leading-relaxed text-[#A89F92]">
              Proposta conceitual não oficial. Conteúdo e dados podem ser fictícios e devem ser confirmados antes da publicação.
            </p>
          </div>
          <button
            onClick={close}
            aria-label="Fechar aviso"
            className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-md text-[#A89F92] transition-colors hover:bg-[#2A2620] hover:text-[#F2EDE4]"
          >
            <X size={14} strokeWidth={2} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
