import { AnimatedSection } from '@/components/AnimatedSection';
import { Factory, Award, Wrench, Users, Shield, Clock } from 'lucide-react';

const reasons = [
  {
    icon: Factory,
    title: 'Собственное производство',
    description: 'Полный цикл: от проектирования до сборки. Контроль качества на каждом этапе.',
  },
  {
    icon: Award,
    title: '25+ лет опыта',
    description: 'Команда, создававшая инфраструктурные решения для крупнейших проектов.',
  },
  {
    icon: Shield,
    title: 'Гарантия и сервис',
    description: '5 лет гарантии на оборудование. Сервисное обслуживание на весь срок.',
  },
  {
    icon: Users,
    title: 'Индивидуальный подход',
    description: 'Адаптируем решение под ваш ландшафт, архитектуру и требования.',
  },
  {
    icon: Clock,
    title: 'Быстрые сроки',
    description: 'От консультации до запуска — от 14 дней. Чёткое соблюдение дедлайнов.',
  },
  {
    icon: Wrench,
    title: 'Полное сопровождение',
    description: 'Помогаем на всех этапах: от аудита до постгарантийного обслуживания.',
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="relative py-24 lg:py-32">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-16">
            {/* Content */}
            <div>
              <AnimatedSection>
                <span className="inline-block text-led-cyan text-sm font-medium tracking-wider uppercase mb-4">
                  О компании
                </span>
                <h2 className="text-headline sm:text-display-sm font-bold text-white mb-6">
                  Почему крупнейшие проекты
                  <br />
                  <span className="text-gradient">выбирают нас</span>
                </h2>
                <p className="text-body-lg text-white/60">
                  Мы не перепродаём оборудование — мы создаём инфраструктуру, которая работает десятилетия.
                  Собственное производство, опытная команда, полный цикл сопровождения.
                </p>
              </AnimatedSection>
            </div>

            {/* Production Image */}
            <AnimatedSection delay={200} className="relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <div className="absolute -inset-4 bg-led-cyan/10 rounded-3xl blur-[40px] -z-10" />
                <img
                  src="/images/production.jpg"
                  alt="Производство ДипСистем"
                  className="w-full h-full object-cover rounded-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-black/60 via-transparent to-transparent rounded-2xl" />
                <div className="absolute bottom-4 left-4 px-4 py-2 rounded-full glass">
                  <span className="text-sm text-white">Собственное производство</span>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Reasons Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reasons.map((reason, index) => (
              <AnimatedSection key={index} delay={index * 100}>
                <div className="group h-full p-6 rounded-2xl glass hover:bg-white/10 transition-all duration-500 relative">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-led-cyan/10 flex items-center justify-center mb-5 group-hover:bg-led-cyan/20 transition-colors">
                    <reason.icon className="w-6 h-6 text-led-cyan" />
                  </div>

                  {/* Title */}
                  <h3 className="text-title text-white mb-3">
                    {reason.title}
                  </h3>

                  {/* Description */}
                  <p className="text-body text-white/60">
                    {reason.description}
                  </p>

                  {/* Border */}
                  <div className="absolute inset-0 rounded-2xl border border-white/10 group-hover:border-led-cyan/30 transition-colors pointer-events-none" />
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Trust badges */}
          <AnimatedSection delay={600} className="mt-16">
            <div className="flex flex-wrap items-center justify-center gap-8">
              {[
                { value: '500+', label: 'Установленных контейнеров' },
                { value: '50+', label: 'Реализованных проектов' },
                { value: '25+', label: 'Лет на рынке' },
              ].map((badge, index) => (
                <div key={index} className="text-center px-8 py-4 rounded-xl glass">
                  <div className="text-2xl font-bold text-gradient font-mono mb-1">{badge.value}</div>
                  <div className="text-sm text-white/50">{badge.label}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
