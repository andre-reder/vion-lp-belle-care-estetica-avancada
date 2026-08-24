import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

const FAQS = [
  {
    q: 'Como faço para agendar uma avaliação?',
    a: 'O agendamento é feito pelo WhatsApp ou telefone. Na primeira conversa entendemos seu interesse e combinamos o melhor horário para a avaliação inicial, onde o protocolo será desenhado.',
  },
  {
    q: 'A avaliação tem custo?',
    a: 'A avaliação inicial é o momento de entender sua pele e definir o caminho. Detalhes sobre valores e condições são informados no momento do agendamento, com total transparência antes de qualquer procedimento.',
  },
  {
    q: 'Quanto tempo dura cada sessão?',
    a: 'Varia conforme o tratamento. Sessões faciais costumam durar entre 40 minutos e 1 hora; protocolos corporais podem ser um pouco mais longos. O tempo exato é informado no planejamento do seu protocolo.',
  },
  {
    q: 'Preciso de preparação antes da sessão?',
    a: 'Na maioria dos tratamentos não. Quando há recomendação específica — como evitar sol ou determinados produtos nos dias anteriores — você recebe todas as orientações antes da sessão.',
  },
  {
    q: 'Há tempo de recuperação após os tratamentos?',
    a: 'A maioria dos protocolos não exige afastamento da rotina. Tratamentos de renovação mais profundos podem ter um leve descamação nos dias seguintes, sempre orientada e acompanhada pela profissional.',
  },
  {
    q: 'Quais formas de pagamento são aceitas?',
    a: 'Aceitamos pagamento via Pix, cartões de débito e crédito. Para protocolos com múltiplas sessões, há possibilidade de parcelamento — informe-se no momento do agendamento.',
  },
  {
    q: 'Tem estacionamento ou fácil acesso?',
    a: 'Estamos em São José dos Campos, em localização de fácil acesso. Informações detalhadas sobre endereço e opções de estacionamento são enviadas no momento da confirmação do agendamento.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative overflow-hidden bg-[#0E0D0B] py-24 sm:py-32 lg:py-40">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2A2620] to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Left header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-28 lg:self-start"
          >
            <span
              className="text-[11px] uppercase tracking-[0.3em] text-[#D4A574]"
              style={{ fontFamily: 'Sora, sans-serif' }}
            >
              07 — Dúvidas
            </span>
            <h2
              className="mt-5 text-[2rem] leading-tight text-[#F2EDE4] sm:text-[2.5rem]"
              style={{ fontFamily: 'Fraunces, serif', fontWeight: 400 }}
            >
              Perguntas que{' '}
              <span className="italic text-[#D4A574]">ficam</span>.
            </h2>
            <p
              className="mt-5 max-w-md text-[15px] leading-relaxed text-[#A89F92]"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Reunimos as dúvidas mais comuns sobre o atendimento. Se a sua não
              estiver aqui, fale com a gente — responder com clareza faz parte do
              cuidado.
            </p>
          </motion.div>

          {/* Accordion */}
          <div className="flex flex-col">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <motion.div
                  key={f.q}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-10% 0px' }}
                  transition={{ duration: 0.45, delay: (i % 4) * 0.05 }}
                  className="border-b border-[#2A2620]"
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-4 overflow-hidden py-5 text-left"
                  >
                    <span
                      className="min-w-0 flex-1 break-words text-[16px] leading-snug text-[#F2EDE4] transition-colors group-hover:text-[#D4A574] sm:text-[17px]"
                      style={{ fontFamily: 'Fraunces, serif', fontWeight: 500 }}
                    >
                      {f.q}
                    </span>
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D4A574]/50 text-[#D4A574] transition-all duration-300"
                      style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)', borderColor: isOpen ? 'rgba(212,165,116,0.7)' : undefined }}
                    >
                      <Plus size={16} strokeWidth={1.8} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] as const }}
                        className="overflow-hidden"
                      >
                        <p
                          className="max-w-xl pb-6 pr-10 text-[14px] leading-relaxed text-[#A89F92]"
                          style={{ fontFamily: 'Inter, sans-serif' }}
                        >
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
