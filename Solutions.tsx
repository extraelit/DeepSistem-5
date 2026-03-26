import { AnimatedSection } from '@/components/AnimatedSection';
import { Building2, Home, Briefcase, Trees } from 'lucide-react';

const solutions = [
  {
    icon: Building2,
    title: 'Города и администрации',
    description: 'Муниципальные программы, общественные пространства, парки, набережные. Снижение бюджетных расходов на 30–40%.',
    stats: 'Экономия 30-40%',
    image: 'city',
  },
  {
    icon: Home,
    title: 'Жилые комплексы',
    description: 'Премиум- и бизнес-класс, компактные дворы. Повышение привлекательности объекта недвижимости.',
    stats: 'Премиум-класс',
    image: 'residential',
  },
  {
    icon: Briefcase,
    title: 'Бизнес-центры',
    description: 'Офисные кварталы, деловые районы. Статусное решение для корпоративной среды.',
    stats: 'Статусность',
    image: 'business',
  },
  {
    icon: Trees,
    title: 'Парки и набережные',
    description: 'Зоны отдыха, туристические локации. Эстетика без компромиссов.',
    stats: 'Эстетика',
    image: 'park',
  },
];

export function Solutions() {
  return (
    <section id="solutions" className="relative py-24 lg:py-32">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block text-led-cyan text-sm font-medium tracking-wider uppercase mb-4">
            Решения
          </span>
          <h2 className="text-headline sm:text-display-sm font-bold text-white mb-6">
            Решение для
            <br />
            <span className="text-gradient">любой городской среды</span>
          </h2>
          <p className="text-body-lg text-white/60 max-w-2xl mx-auto">
            Адаптируем систему под ваши задачи — от муниципальных программ до премиальных ЖК
          </p>
        </AnimatedSection>

        {/* Solutions Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {solutions.map((solution, index) => (
            <AnimatedSection key={index} delay={index * 100}>
              <div className="group relative h-full overflow-hidden rounded-2xl glass hover:bg-white/10 transition-all duration-500">
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                  index === 0 ? 'from-blue-500/10' :
                  index === 1 ? 'from-green-500/10' :
                  index === 2 ? 'from-purple-500/10' :
                  'from-emerald-500/10'
                } to-transparent`} />
                
                <div className="relative p-6">
                  {/* Icon and stats */}
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-led-cyan/10 flex items-center justify-center group-hover:bg-led-cyan/20 transition-colors">
                      <solution.icon className="w-6 h-6 text-led-cyan" />
                    </div>
                    <span className="text-xs font-medium text-led-cyan bg-led-cyan/10 px-3 py-1 rounded-full">
                      {solution.stats}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-title text-white mb-3">
                    {solution.title}
                  </h3>

                  {/* Description */}
                  <p className="text-body text-white/60">
                    {solution.description}
                  </p>

                  {/* Hover link */}
                  <div className="mt-5 pt-5 border-t border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="inline-flex items-center gap-2 text-sm text-led-cyan">
                      Подробнее
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  </div>
                </div>

                {/* Border */}
                <div className="absolute inset-0 rounded-2xl border border-white/10 group-hover:border-led-cyan/30 transition-colors duration-500 pointer-events-none" />
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection delay={500} className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-led-cyan text-deep-black font-medium hover:bg-led-cyan/90 transition-colors"
          >
            Решение для моего проекта
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
