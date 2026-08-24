import { motion } from 'framer-motion';
import { Sparkles, MessageCircle, Phone, Globe, MapPin, ArrowUp } from 'lucide-react';

const WHATSAPP = 'https://wa.me/5512997860329';
const FACEBOOK = 'https://www.facebook.com/1761201154101426';

const NAV = [
  { id: 'manifesto', label: 'Filosofia' },
  { id: 'servicos', label: 'Tratamentos' },
  { id: 'diferenciais', label: 'Diferenciais' },
  { id: 'processo', label: 'Jornada' },
  { id: 'experiencia', label: 'Espaço' },
  { id: 'depoimentos', label: 'Avaliações' },
  { id: 'faq', label: 'Dúvidas' },
  { id: 'contato', label: 'Contato' },
];

export default function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#2A2620] bg-[#0E0D0B] pt-16 pb-10 sm:pt-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4A574]/40 bg-[#D4A574]/10 text-[#D4A574]">
                <Sparkles size={16} strokeWidth={1.6} />
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-[18px] text-[#F2EDE4]" style={{ fontFamily: 'Fraunces, serif', fontWeight: 500 }}>
                  Belle <span className="text-[#D4A574]">&</span> Care
                </span>
                <span className="mt-0.5 text-[9px] uppercase tracking-[0.28em] text-[#A89F92]" style={{ fontFamily: 'Sora, sans-serif' }}>
                  Estética Avançada
                </span>
              </span>
            </div>
            <p
              className="mt-5 max-w-sm text-[14px] leading-relaxed text-[#A89F92]"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Tratamentos estéticos que unem tecnologia, técnica e cuidado autoral.
              Sua pele, na sua melhor luz — em São José dos Campos.
            </p>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-[#D4A574]/50 bg-[#D4A574]/10 px-5 py-2.5 text-[13px] font-semibold text-[#F2EDE4] backdrop-blur-sm transition-all duration-300 hover:bg-[#D4A574] hover:text-[#1A130A]"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              <MessageCircle size={15} strokeWidth={2} />
              Agendar agora
            </a>
          </motion.div>

          {/* Nav */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            <h3
              className="text-[11px] uppercase tracking-[0.25em] text-[#D4A574]"
              style={{ fontFamily: 'Sora, sans-serif' }}
            >
              Navegação
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {NAV.map((n) => (
                <li key={n.id}>
                  <button
                    onClick={() => go(n.id)}
                    className="text-[14px] text-[#A89F92] transition-colors hover:text-[#F2EDE4]"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3
              className="text-[11px] uppercase tracking-[0.25em] text-[#D4A574]"
              style={{ fontFamily: 'Sora, sans-serif' }}
            >
              Contato
            </h3>
            <ul className="mt-5 flex flex-col gap-4">
              <li>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-[14px] text-[#A89F92] transition-colors hover:text-[#F2EDE4]"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <MessageCircle size={16} className="text-[#D4A574]" strokeWidth={1.6} />
                  WhatsApp · (12) 99786-0329
                </a>
              </li>
              <li>
                <a
                  href="tel:+5512997860329"
                  className="group flex items-center gap-3 text-[14px] text-[#A89F92] transition-colors hover:text-[#F2EDE4]"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <Phone size={16} className="text-[#D4A574]" strokeWidth={1.6} />
                  (12) 99786-0329
                </a>
              </li>
              <li>
                <a
                  href={FACEBOOK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-[14px] text-[#A89F92] transition-colors hover:text-[#F2EDE4]"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <Globe size={16} className="text-[#D4A574]" strokeWidth={1.6} />
                  Facebook
                </a>
              </li>
              <li className="flex items-center gap-3 text-[14px] text-[#A89F92]" style={{ fontFamily: 'Inter, sans-serif' }}>
                <MapPin size={16} className="text-[#D4A574]" strokeWidth={1.6} />
                São José dos Campos · SP
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#2A2620] pt-8 sm:flex-row">
          <p className="text-[12px] text-[#A89F92]/70" style={{ fontFamily: 'Sora, sans-serif' }}>
            © {new Date().getFullYear()} Belle & Care — Estética Avançada. Proposta conceitual.
          </p>
          <button
            onClick={toTop}
            className="group flex items-center gap-2 text-[12px] text-[#A89F92] transition-colors hover:text-[#F2EDE4]"
            style={{ fontFamily: 'Sora, sans-serif' }}
          >
            Voltar ao topo
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D4A574]/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[#D4A574]/70">
              <ArrowUp size={13} strokeWidth={1.8} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
