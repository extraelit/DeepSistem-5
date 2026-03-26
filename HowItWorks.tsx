import { AnimatedSection } from '@/components/AnimatedSection';
import { User, ArrowDown, Container, Truck, Settings } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: User,
    title: 'Пользователь',
    description: 'Опускает отходы через приёмную часть с педальным механизмом',
  },
  {
    number: '02',
    icon: Container,
    title: 'Контейнер',
    description: 'Накапливает в герметичной подземной ёмкости объёмом 2,5–5 м³',
  },
  {
    number: '03',
    icon: Settings,
    title: 'Система',
    description: 'Контролирует заполненность и оптимизирует график вывоза',
  },
  {
    number: '04',
    icon: Truck,
    title: 'Вывоз',
    description: 'Спецтранспорт поднимает и заменяет контейнер за минуты',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 lg:py-32">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block text-led-cyan text-sm font-medium tracking-wider uppercase mb-4">
            Как это работает
          </span>
          <h2 className="text-headline sm:text-display-sm font-bold text-white mb-6">
            Технология, которая
            <br />
            <span className="text-gradient">работает невидимо</span>
          </h2>
          <p className="text-body-lg text-white/60 max-w-2xl mx-auto">
            Четыре простых шага от пользователя до вывоза. Всё автоматизировано и оптимизировано.
          </p>
        </AnimatedSection>

        {/* Steps */}
        <div className="relative max-w-5xl mx-auto">
          {/* Connection line - desktop */}
          <div className="hidden lg:block absolute top-24 left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-led-cyan/30 to-transparent" />
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {steps.map((step, index) => (
              <AnimatedSection key={index} delay={index * 150}>
                <div className="group relative text-center">
                  {/* Step number */}
                  <div className="relative inline-flex items-center justify-center mb-6">
                    <div className="w-20 h-20 rounded-2xl bg-deep-graphite border border-white/10 flex items-center justify-center group-hover:border-led-cyan/50 group-hover:bg-led-cyan/5 transition-all duration-500">
                      <step.icon className="w-8 h-8 text-led-cyan" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-led-cyan text-deep-black text-sm font-bold flex items-center justify-center">
                      {step.number}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-title text-white mb-3">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-body text-white/60">
                    {step.description}
                  </p>

                  {/* Arrow for mobile */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden flex justify-center my-4">
                      <ArrowDown className="w-5 h-5 text-led-cyan/50" />
                    </div>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>

        {/* Technical specs link */}
        <AnimatedSection delay={600} className="mt-16 text-center">
          <a
            href="#specs"
            className="inline-flex items-center gap-3 px-6 py-3 rounded-xl glass hover:bg-white/10 transition-colors group"
          >
            <Settings className="w-5 h-5 text-led-cyan" />
            <span className="text-white">Технические характеристики</span>
            <svg
              className="w-4 h-4 text-white/50 group-hover:text-led-cyan group-hover:translate-x-1 transition-all"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
