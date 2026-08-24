import { motion } from 'framer-motion';
import { Shield, Target, Eye, Clock, Heart, Sparkles } from 'lucide-react';

const ITEMS = [
  {
    icon: Eye,
    title: 'Avaliação antes de tudo',
    desc: 'Nenhum tratamento começa sem entender sua pele, sua rotina e seus objetivos. O diagnóstico orienta cada decisão — não o contrário.',
  },
  {
    icon: Shield,
    title: 'Protocolos seguros',
    desc: 'Trabalhamos com produtos e tecnologias reconhecidas, respeitando a barreira cutânea e a sensibilidade de cada tipo de pele.',
  },
  {
    icon: Target,
    title: 'Foco em resultado',
    desc: 'Acompanhamos a evolução sessão a sessão, ajustando o protocolo conforme a resposta da sua pele para entregar progresso real.',
  },
  {
    icon: Clock,
    title: 'Atendimento com hora marcada',
    desc: 'Sua sessão é sua. Sem filas, sem pressa, sem sobreposição — o tempo da sua visita é reservado integralmente para o seu cuidado.',
  },
  {
    icon: Heart,
    title: 'Ambiente acolhedor',
    desc: 'Um espaço pensado para você desacelerar. A estética também é descanso — e o ambiente é parte do tratamento.',
  },
  {
    icon: Sparkles,
    title: 'Cuidado autoral',
    desc: 'Não replicamos protocolos de prateleira. Cada plano é construído a quatro mãos, com a experiência e a escuta de quem cuida.',
  },
];

export default function Differentials() {
  return (
    <section id="diferenciais" className="relative overflow-hidden bg-[#0E0D0B] py-24 sm:py-32 lg:py-40">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2A2620] to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-14 max-w-2xl sm:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.5 }}
            className="text-[11px] uppercase tracking-[0.3em] text-[#D4A574]"
            style={{ fontFamily: 'Sora, sans-serif' }}
          >
            03 — Por que escolher
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-5 text-[2rem] leading-tight text-[#F2EDE4] sm:text-[2.75rem]"
            style={{ fontFamily: 'Fraunces, serif', fontWeight: 400 }}
          >
            O que torna cada sessão{' '}
            <span className="italic text-[#D4A574]">diferente</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 w-full text-[15px] leading-relaxed text-[#A89F92] sm:text-[16px]"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Estética avançada é um ofício de detalhes. A diferença entre um
            tratamento qualquer e um tratamento que transforma está nas pequenas
            decisões — e nelas levamos a sério.
          </motion.p>
        </div>

        <div className="grid gap-0.5 overflow-hidden rounded-2xl border border-[#2A2620] bg-[#2A2620] sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((it, i) => {
            const Icon = it.icon;
            return (
              <motion.div
                key={it.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
                className="group relative bg-[#16140F] p-7 transition-colors duration-300 hover:bg-[#1E1B14] sm:p-8"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4A574]/25 bg-[#D4A574]/8 text-[#D4A574] transition-transform duration-300 group-hover:scale-105">
                    <Icon size={18} strokeWidth={1.6} />
                  </span>
                  <span
                    className="text-[11px] uppercase tracking-[0.2em] text-[#A89F92]/60"
                    style={{ fontFamily: 'Sora, sans-serif' }}
                  >
                    0{i + 1}
                  </span>
                </div>
                <h3
                  className="mt-5 text-[18px] leading-snug text-[#F2EDE4]"
                  style={{ fontFamily: 'Fraunces, serif', fontWeight: 500 }}
                >
                  {it.title}
                </h3>
                <p
                  className="mt-3 text-[14px] leading-relaxed text-[#A89F92]"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {it.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
