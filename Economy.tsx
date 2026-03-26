import { AnimatedSection } from '@/components/AnimatedSection';
import { CountUp } from '@/components/CountUp';
import { Calculator, TrendingDown, Clock, Package } from 'lucide-react';

const stats = [
  {
    icon: TrendingDown,
    value: 40,
    suffix: '%',
    label: 'Экономия на эксплуатации',
    description: 'Снижение операционных затрат',
  },
  {
    icon: Clock,
    value: 5,
    suffix: '×',
    label: 'Реже вывоз',
    description: 'По сравнению с обычными контейнерами',
  },
  {
    icon: Package,
    value: 25,
    suffix: '+',
    label: 'Лет службы',
    description: 'Без капитального ремонта',
  },
  {
    icon: Calculator,
    value: 5,
    suffix: ' м³',
    label: 'Объём ёмкости',
    description: 'Максимальная вместимость',
  },
];

export function Economy() {
  return (
    <section id="economy" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-led-cyan/5 rounded-full blur-[150px]" />
      
      <div className="relative w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block text-led-cyan text-sm font-medium tracking-wider uppercase mb-4">
            Экономика
          </span>
          <h2 className="text-headline sm:text-display-sm font-bold text-white mb-6">
            Экономика, которая
            <br />
            <span className="text-gradient">работает на вас</span>
          </h2>
          <p className="text-body-lg text-white/60 max-w-2xl mx-auto">
            Инвестиция в подземные контейнеры окупается за 2–3 года за счёт снижения операционных затрат
          </p>
        </AnimatedSection>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto mb-16">
          {stats.map((stat, index) => (
            <AnimatedSection key={index} delay={index * 100}>
              <div className="group relative p-6 rounded-2xl glass text-center hover:bg-white/10 transition-all duration-500">
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-led-cyan/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-led-cyan/20 transition-colors">
                  <stat.icon className="w-6 h-6 text-led-cyan" />
                </div>

                {/* Number */}
                <div className="text-4xl sm:text-5xl font-bold text-gradient font-mono mb-2">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </div>

                {/* Label */}
                <div className="text-white font-medium mb-1">{stat.label}</div>
                <div className="text-sm text-white/50">{stat.description}</div>

                {/* Border glow on hover */}
                <div className="absolute inset-0 rounded-2xl border border-white/10 group-hover:border-led-cyan/30 transition-colors pointer-events-none" />
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Comparison Table */}
        <AnimatedSection delay={500}>
          <div className="max-w-3xl mx-auto">
            <h3 className="text-title text-white text-center mb-8">
              Сравнение затрат
            </h3>
            
            <div className="rounded-2xl overflow-hidden glass">
              {/* Header */}
              <div className="grid grid-cols-3 gap-4 p-4 bg-white/5 border-b border-white/10">
                <div className="text-white/60 text-sm">Статья расходов</div>
                <div className="text-white/60 text-sm text-center">Традиционные</div>
                <div className="text-led-cyan text-sm text-center">Наше решение</div>
              </div>
              
              {/* Rows */}
              {[
                { name: 'Частота вывоза', old: 'Ежедневно', new: '1–2 раза в неделю', saving: '60–70%' },
                { name: 'Транспорт (рейсов/мес)', old: '30', new: '8', saving: '73%' },
                { name: 'Обслуживание', old: 'Частый ремонт', new: 'Минимальное', saving: '80%' },
                { name: 'Персонал', old: 'Постоянный контроль', new: 'Автоматизация', saving: '50%' },
              ].map((row, index) => (
                <div
                  key={index}
                  className="grid grid-cols-3 gap-4 p-4 border-b border-white/5 last:border-b-0 hover:bg-white/5 transition-colors"
                >
                  <div className="text-white text-sm">{row.name}</div>
                  <div className="text-white/50 text-sm text-center">{row.old}</div>
                  <div className="text-center">
                    <span className="text-led-cyan text-sm">{row.new}</span>
                    <span className="text-led-cyan/60 text-xs ml-2">(-{row.saving})</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection delay={600} className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-led-cyan text-deep-black font-medium hover:bg-led-cyan/90 transition-colors shadow-glow hover:shadow-glow-lg"
          >
            <Calculator className="w-5 h-5" />
            Получить расчёт экономии
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
