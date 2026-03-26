import { AnimatedSection } from '@/components/AnimatedSection';
import { MessageSquare, PenTool, Factory, Wrench, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    title: 'Консультация и аудит',
    duration: '1–2 дня',
    description: 'Бесплатный выезд на объект, анализ территории, оценка потребностей',
  },
  {
    icon: PenTool,
    title: 'Проектирование',
    duration: '3–5 дней',
    description: 'Разработка схемы размещения, согласование, подбор конфигурации',
  },
  {
    icon: Factory,
    title: 'Производство',
    duration: '7–14 дней',
    description: 'Изготовление контейнеров на собственном производстве',
  },
  {
    icon: Wrench,
    title: 'Монтаж и запуск',
    duration: '1–2 дня',
    description: 'Установка, подключение, пусконаладка, обучение персонала',
  },
];

export function Process() {
  return (
    <section id="process" className="relative py-24 lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-led-cyan/5 to-transparent" />
      
      <div className="relative w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block text-led-cyan text-sm font-medium tracking-wider uppercase mb-4">
            Процесс
          </span>
          <h2 className="text-headline sm:text-display-sm font-bold text-white mb-6">
            От проекта до запуска —
            <br />
            <span className="text-gradient">14 дней</span>
          </h2>
          <p className="text-body-lg text-white/60 max-w-2xl mx-auto">
            Мы берём на себя весь цикл: от обследования территории до ввода в эксплуатацию
          </p>
        </AnimatedSection>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line - desktop */}
          <div className="hidden lg:block absolute top-16 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-led-cyan/20 via-led-cyan/50 to-led-cyan/20" />
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {steps.map((step, index) => (
              <AnimatedSection key={index} delay={index * 150}>
                <div className="group relative">
                  {/* Step indicator */}
                  <div className="relative flex flex-col items-center mb-6">
                    <div className="w-14 h-14 rounded-xl bg-deep-graphite border-2 border-led-cyan/30 flex items-center justify-center group-hover:border-led-cyan group-hover:bg-led-cyan/10 transition-all duration-300 z-10">
                      <step.icon className="w-6 h-6 text-led-cyan" />
                    </div>
                    {/* Duration badge */}
                    <div className="mt-3 px-3 py-1 rounded-full bg-led-cyan/10 border border-led-cyan/30">
                      <span className="text-xs text-led-cyan font-medium">{step.duration}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <h3 className="text-title text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-body text-white/60">
                      {step.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>

        {/* Guarantee */}
        <AnimatedSection delay={600} className="mt-16">
          <div className="max-w-2xl mx-auto p-6 rounded-2xl glass text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <CheckCircle2 className="w-6 h-6 text-led-cyan" />
              <span className="text-white font-medium">Полный цикл под ключ</span>
            </div>
            <p className="text-white/60">
              Вам не нужно искать подрядчиков — мы делаем всё сами. 
              Гарантия на оборудование — 5 лет, сервисное обслуживание — на весь срок эксплуатации.
            </p>
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection delay={700} className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-led-cyan text-deep-black font-medium hover:bg-led-cyan/90 transition-colors"
          >
            Обсудить мой проект
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
