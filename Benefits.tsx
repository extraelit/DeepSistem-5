import { AnimatedSection } from '@/components/AnimatedSection';
import { TrendingDown, Clock, Eye, ShieldCheck } from 'lucide-react';

const benefits = [
  {
    icon: TrendingDown,
    title: 'Экономия до 40%',
    description: 'Реже вывоз, меньше транспорта, снижение операционных затрат. Окупаемость за 2–3 года.',
    highlight: '40%',
  },
  {
    icon: Clock,
    title: '25+ лет без замены',
    description: 'Нержавеющая сталь AISI 304/316, герметичная конструкция, защита от коррозии.',
    highlight: '25+',
  },
  {
    icon: Eye,
    title: 'Нулевой визуальный шум',
    description: 'Минималистичный дизайн, LED-подсветка, интеграция в архитектуру.',
    highlight: '0',
  },
  {
    icon: ShieldCheck,
    title: '100% герметичность',
    description: 'Нет запахов, нет вредителей, нет разлёта мусора, защита грунтовых вод.',
    highlight: '100%',
  },
];

export function Benefits() {
  return (
    <section id="benefits" className="relative py-24 lg:py-32">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-led-cyan/5 to-transparent" />
      
      <div className="relative w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block text-led-cyan text-sm font-medium tracking-wider uppercase mb-4">
            Преимущества
          </span>
          <h2 className="text-headline sm:text-display-sm font-bold text-white mb-6">
            Почему это решение выбирают
            <br />
            <span className="text-gradient">мэрии и девелоперы</span>
          </h2>
          <p className="text-body-lg text-white/60 max-w-2xl mx-auto">
            Премиум-класс инфраструктуры, который работает десятилетия и экономит ресурсы
          </p>
        </AnimatedSection>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <AnimatedSection key={index} delay={index * 100}>
              <div className="group relative h-full p-6 rounded-2xl glass hover:bg-white/10 transition-all duration-500 hover:-translate-y-1">
                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl bg-led-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-led-cyan/10 flex items-center justify-center mb-5 group-hover:bg-led-cyan/20 transition-colors duration-300">
                    <benefit.icon className="w-7 h-7 text-led-cyan" />
                  </div>

                  {/* Highlight number */}
                  <div className="text-4xl font-bold text-gradient font-mono mb-3">
                    {benefit.highlight}
                  </div>

                  {/* Title */}
                  <h3 className="text-title text-white mb-3">
                    {benefit.title}
                  </h3>

                  {/* Description */}
                  <p className="text-body text-white/60">
                    {benefit.description}
                  </p>
                </div>

                {/* Border glow */}
                <div className="absolute inset-0 rounded-2xl border border-white/10 group-hover:border-led-cyan/30 transition-colors duration-500" />
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Bottom CTA */}
        <AnimatedSection delay={500} className="mt-12 text-center">
          <a
            href="#solutions"
            className="inline-flex items-center gap-2 text-led-cyan hover:text-white transition-colors group"
          >
            <span>Смотреть все преимущества</span>
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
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
