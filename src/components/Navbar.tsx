import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Menu, X, MessageCircle, Sparkles } from "lucide-react";

const LINKS = [
  { id: 'manifesto', label: 'Filosofia' },
  { id: 'servicos', label: 'Tratamentos' },
  { id: 'diferenciais', label: 'Diferenciais' },
  { id: 'processo', label: 'Jornada' },
  { id: 'experiencia', label: 'Espaço' },
  { id: 'depoimentos', label: 'Avaliações' },
  { id: 'faq', label: 'Dúvidas' },
  { id: 'contato', label: 'Contato' },
];

const WHATSAPP = 'https://wa.me/5512997860329';

export default function Navbar() {
  const reduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('');
  const [isDesktop, setIsDesktop] = useState(false);
  const { scrollY } = useScroll();
  const headerBg = useTransform(scrollY, [0, 80], ['rgba(14,13,11,0.65)', 'rgba(14,13,11,0.92)']);
  const headerBorder = useTransform(scrollY, [0, 80], ['rgba(42,38,32,0)', 'rgba(42,38,32,0.9)']);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    if (!sections.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  // Lock scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const handleNav = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <>
      <motion.header
        style={reduced ? undefined : { backgroundColor: headerBg, borderBottomColor: headerBorder }}
        className="sticky top-0 z-50 border-b backdrop-blur-md"
      >
        <nav className="mx-auto flex h-[5.25rem] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Logo */}
          <a
            href="#topo"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); }}
            className="group flex items-center gap-2.5"
            aria-label="Belle & Care — início"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4A574]/40 bg-[#D4A574]/10 text-[#D4A574] transition-transform duration-300 group-hover:scale-105">
              <Sparkles size={16} strokeWidth={1.6} />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[18px] tracking-tight text-[#F2EDE4]" style={{ fontFamily: 'Fraunces, serif', fontWeight: 500 }}>
                Belle <span className="text-[#D4A574]">&</span> Care
              </span>
              <span className="mt-0.5 text-[9px] uppercase tracking-[0.28em] text-[#A89F92]" style={{ fontFamily: 'Sora, sans-serif' }}>
                Estética Avançada
              </span>
            </span>
          </a>

          {/* Desktop links */}
          <ul aria-hidden={!isDesktop} className="hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => handleNav(l.id)}
                  className="group relative px-3 py-2 text-[13px] font-medium text-[#F2EDE4]/85 transition-colors hover:text-[#F2EDE4]"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {l.label}
                  <span
                    className="absolute inset-x-3 -bottom-0.5 h-px origin-left scale-x-0 bg-[#D4A574] transition-transform duration-300 group-hover:scale-x-100"
                    style={{ transform: active === l.id ? 'scaleX(1)' : undefined }}
                  />
                </button>
              </li>
            ))}
          </ul>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-[#D4A574] px-4 py-2 text-[12px] font-semibold text-[#1A130A] transition-all duration-300 hover:bg-[#E0B683] hover:shadow-[0_0_24px_rgba(212,165,116,0.35)] sm:px-5 sm:py-2.5 sm:text-[13px]"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              <MessageCircle size={15} strokeWidth={2} />
              Agendar
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={open}
              aria-hidden={isDesktop}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4A574]/50 text-[#F2EDE4] transition-colors hover:bg-[#1E1B14] lg:hidden"
            >
              <Menu size={20} strokeWidth={1.6} />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[55] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-[#0E0D0B]/80 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 280, damping: 30 }}
              className="absolute right-0 top-0 flex h-full w-[82%] max-w-[340px] flex-col overflow-y-auto border-l border-[#2A2620] bg-[#16140F] px-6 py-6"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.28em] text-[#A89F92]" style={{ fontFamily: 'Sora, sans-serif' }}>
                  Navegação
                </span>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Fechar menu"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4A574]/50 text-[#F2EDE4] transition-colors hover:bg-[#1E1B14]"
                >
                  <X size={20} strokeWidth={1.6} />
                </button>
              </div>
              <ul className="mt-8 flex flex-col gap-1">
                {LINKS.map((l, i) => (
                  <motion.li
                    key={l.id}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.04 }}
                  >
                    <button
                      onClick={() => handleNav(l.id)}
                      className="flex w-full items-center justify-between border-b border-[#2A2620]/60 py-4 text-left text-[17px] text-[#F2EDE4] transition-colors hover:text-[#D4A574]"
                      style={{ fontFamily: 'Fraunces, serif', fontWeight: 400 }}
                    >
                      {l.label}
                      <span className="text-[11px] text-[#A89F92]" style={{ fontFamily: 'Sora, sans-serif' }}>
                        0{i + 1}
                      </span>
                    </button>
                  </motion.li>
                ))}
              </ul>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex items-center justify-center gap-2 rounded-full bg-[#D4A574] px-6 py-3.5 text-[15px] font-semibold text-[#1A130A]"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                <MessageCircle size={17} strokeWidth={2} />
                Agendar pelo WhatsApp
              </a>
              <p className="mt-6 text-center text-[12px] text-[#A89F92]" style={{ fontFamily: 'Inter, sans-serif' }}>
                São José dos Campos · (12) 99786-0329
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
