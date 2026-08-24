import { motion } from 'framer-motion';
import { Droplet, Sun, Sparkles, Layers, Leaf, Activity, ArrowUpRight } from 'lucide-react';

const SERVICES = [
  {
    icon: Droplet,
    title: 'Limpeza de Pele Profunda',
    tag: 'Facial',
    desc: 'Mais que uma limpeza: um protocolo completo de extração suave, esfoliação controlada e equilíbrio da barreira cutânea. Indicada para remover impurezas, controlar oleosidade e devolver o aspecto limpo e luminoso que a pele cansada perde ao longo das semanas.',
  },
  {
    icon: Sun,
    title: 'Terapia de Luz LED',
    tag: 'Tecnologia',
    desc: 'Diferentes comprimentos de luz atuando na renovação celular, redução de inflamação e estímulo de colágeno. Um tratamento silencioso e eficaz para acne, vermelhidão, fotoenvelhecimento e perda de viço — sem invasividade e sem tempo de recuperação.',
  },
  {
    icon: Layers,
    title: 'Microagulhamento',
    tag: 'Renovação',
    desc: 'Estímulo controlado da reparação cutânea para atuar em cicatrizes, poros dilatados, estrias e flacidez inicial. A combinação de agulhas precisas com protocolos de skincare potencializa a renovação da textura e a firmeza da pele ao longo das sessões.',
  },
  {
    icon: Sparkles,
    title: 'Peeling Químico',
    tag: 'Renovação',
    desc: 'Renovação guiada por ácidos selecionados conforme o tipo de pele e o objetivo — manchas, textura irregular ou fotoenvelhecimento. Cada protocolo é calibrado para respeitar a sensibilidade individual e entregar um renovar visível, sem comprometer a saúde da pele.',
  },
  {
    icon: Leaf,
    title: 'Hidratação Profunda',
    tag: 'Viço',
    desc: 'Tratamentos que repõem água e nutrientes nas camadas mais superficiais, devolvendo elasticidade, maciez e aquele brilho de pele descansada. Ideal para peles ressecadas, desidratadas pelo clima ou cansadas pela rotina — um reset completo de viço.',
  },
  {
    icon: Activity,
    title: 'Drenagem Linfática',
    tag: 'Corpo',
    desc: 'Manobras ritmadas que estimulam o sistema linfático, reduzem retenção de líquido e promovem sensação de leveza. Um cuidado corporal que combina estética e bem-estar, devolvendo contour, definição e alívio para pernas e corpo cansados.',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const card = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Services() {
  return (
    <section id="servicos" className="relative overflow-hidden bg-[#16140F] py-24 sm:py-32 lg:py-40">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2A2620] to-transparent" />
      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/4 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(212,165,116,0.08)_0%,rgba(212,165,116,0)_70%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-14 max-w-2xl sm:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.5 }}
            className="text-[11px] uppercase tracking-[0.3em] text-[#D4A574]"
            style={{ fontFamily: 'Sora, sans-serif' }}
          >
            02 — Tratamentos
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-5 text-[2rem] leading-tight text-[#F2EDE4] sm:text-[2.75rem]"
            style={{ fontFamily: 'Fraunces, serif', fontWeight: 400 }}
          >
            Protocolos que tratam a pele{' '}
            <span className="italic text-[#D4A574]">de verdade</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 w-full text-[15px] leading-relaxed text-[#A89F92] sm:text-[16px]"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Cada tratamento é selecionado e ajustado à sua pele após avaliação. Não
            trabalhamos com fórmulas prontas — trabalhamos com protocolos vivos, que
            acompanham a resposta da sua pele em cada sessão.
          </motion.p>
        </div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-10% 0px' }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.title}
                variants={card}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#2A2620] bg-[#1E1B14] p-7 transition-colors duration-300 hover:border-[#D4A574]/40"
              >
                {/* hover glow */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(212,165,116,0.12)_0%,rgba(212,165,116,0)_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="relative flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4A574]/25 bg-[#D4A574]/8 text-[#D4A574] transition-transform duration-300 group-hover:scale-105">
                    <Icon size={20} strokeWidth={1.6} />
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="text-[#A89F92] transition-all duration-300 group-hover:text-[#D4A574] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.6}
                  />
                </div>
                <h3
                  className="mt-6 text-[20px] leading-snug text-[#F2EDE4]"
                  style={{ fontFamily: 'Fraunces, serif', fontWeight: 500 }}
                >
                  {s.title}
                </h3>
                <p
                  className="mt-3 flex-1 text-[14px] leading-relaxed text-[#A89F92]"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {s.desc}
                </p>
                <span
                  className="mt-6 self-start rounded-full border border-[#2A2620] px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#D4A574]"
                  style={{ fontFamily: 'Sora, sans-serif' }}
                >
                  {s.tag}
                </span>
              </motion.article>
            );
          })}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.6 }}
          className="relative z-10 mx-auto mt-16 max-w-2xl w-full px-4 text-center text-[14px] text-[#A89F92]"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          Não encontrou o tratamento que procurava? A avaliação inicial identifica o
          protocolo ideal — converse com a gente antes de decidir.
        </motion.p>
      </div>
    </section>
  );
}
