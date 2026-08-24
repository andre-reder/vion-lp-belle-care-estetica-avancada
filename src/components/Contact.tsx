import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { MessageCircle, Phone, MapPin, Globe, ArrowRight } from 'lucide-react';

const WHATSAPP = 'https://wa.me/5512997860329';
const PHONE_DISPLAY = '(12) 99786-0329';
const FACEBOOK = 'https://www.facebook.com/1761201154101426';

function MagneticButton({ href, children }: { href: string; children: React.ReactNode }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });

  const onMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * 0.25);
    y.set(relY * 0.25);
  };
  const reset = () => { x.set(0); y.set(0); };

  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className="group inline-flex items-center gap-3 rounded-full bg-[#D4A574] px-8 py-4 text-[16px] font-semibold text-[#1A130A] shadow-[0_0_40px_rgba(212,165,116,0.25)] transition-shadow duration-300 hover:shadow-[0_0_60px_rgba(212,165,116,0.45)]"
    >
      <MessageCircle size={20} strokeWidth={2} />
      {children}
      <ArrowRight size={18} strokeWidth={2} className="transition-transform duration-300 group-hover:translate-x-1" />
    </motion.a>
  );
}

export default function Contact() {
  return (
    <section id="contato" className="relative overflow-hidden bg-[#16140F] py-24 sm:py-32 lg:py-40">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2A2620] to-transparent" />
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,165,116,0.1)_0%,rgba(212,165,116,0)_60%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.5 }}
            className="text-[11px] uppercase tracking-[0.3em] text-[#D4A574]"
            style={{ fontFamily: 'Sora, sans-serif' }}
          >
            08 — Vamos começar
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mx-auto mt-5 max-w-2xl w-full text-[2.25rem] leading-[1.1] text-[#F2EDE4] sm:text-[3.25rem] md:text-[4rem]"
            style={{ fontFamily: 'Fraunces, serif', fontWeight: 400 }}
          >
            Sua pele merece essa{' '}
            <span className="italic text-[#D4A574]">conversa</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto mt-6 max-w-xl w-full text-[15px] leading-relaxed text-[#A89F92] sm:text-[17px]"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Agende sua avaliação e descubra o protocolo ideal para a sua pele.
            Sem compromisso, sem pressa — só o começo de um cuidado que faz sentido.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-10 flex justify-center"
          >
            <MagneticButton href={WHATSAPP}>Agendar pelo WhatsApp</MagneticButton>
          </motion.div>
        </div>

        {/* Contact grid */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-16 grid max-w-4xl gap-0.5 overflow-hidden rounded-2xl border border-[#2A2620] bg-[#2A2620] sm:grid-cols-3"
        >
          <a
            href={`tel:+5512997860329`}
            className="group flex flex-col items-center gap-3 bg-[#0E0D0B] p-7 text-center transition-colors duration-300 hover:bg-[#1E1B14]"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4A574]/25 bg-[#D4A574]/8 text-[#D4A574] transition-transform duration-300 group-hover:scale-105">
              <Phone size={18} strokeWidth={1.6} />
            </span>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#A89F92]" style={{ fontFamily: 'Sora, sans-serif' }}>
              Telefone
            </span>
            <span className="text-[15px] text-[#F2EDE4]" style={{ fontFamily: 'Inter, sans-serif' }}>
              {PHONE_DISPLAY}
            </span>
          </a>
          <div className="flex flex-col items-center gap-3 bg-[#0E0D0B] p-7 text-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4A574]/25 bg-[#D4A574]/8 text-[#D4A574]">
              <MapPin size={18} strokeWidth={1.6} />
            </span>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#A89F92]" style={{ fontFamily: 'Sora, sans-serif' }}>
              Onde estamos
            </span>
            <span className="text-[15px] text-[#F2EDE4]" style={{ fontFamily: 'Inter, sans-serif' }}>
              São José dos Campos · SP
            </span>
          </div>
          <a
            href={FACEBOOK}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-3 bg-[#0E0D0B] p-7 text-center transition-colors duration-300 hover:bg-[#1E1B14]"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4A574]/25 bg-[#D4A574]/8 text-[#D4A574] transition-transform duration-300 group-hover:scale-105">
              <Globe size={18} strokeWidth={1.6} />
            </span>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#A89F92]" style={{ fontFamily: 'Sora, sans-serif' }}>
              Facebook
            </span>
            <span className="text-[15px] text-[#F2EDE4]" style={{ fontFamily: 'Inter, sans-serif' }}>
              Belle & Care
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
