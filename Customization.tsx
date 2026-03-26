import { AnimatedSection } from '@/components/AnimatedSection';
import { Palette, Lightbulb, Ruler, BadgeCheck } from 'lucide-react';

const customizationOptions = [
  {
    icon: Palette,
    title: 'Цвет корпуса',
    description: 'Любой цвет по RAL — от классического чёрного до фирменного оттенка вашего бренда',
    examples: ['Чёрный матовый', 'Серый антрацит', 'Фирменный цвет'],
  },
  {
    icon: Lightbulb,
    title: 'LED-подсветка',
    description: 'Настраиваемая подсветка с вашим логотипом или цветом бренда',
    examples: ['Белый свет', 'RGB мультиколор', 'Фирменный цвет'],
  },
  {
    icon: Ruler,
    title: 'Размер и объём',
    description: 'От 2,5 до 5 м³ — подберём оптимальный объём под ваши задачи',
    examples: ['2,5 м³', '3,5 м³', '5 м³'],
  },
  {
    icon: BadgeCheck,
    title: 'Брендирование',
    description: 'Нанесение вашего логотипа и названия на корпус контейнера',
    examples: ['Логотип', 'Название ЖК', 'Инструкция'],
  },
];

export function Customization() {
  return (
    <section id="customization" className="relative py-24 lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-led-cyan/5 via-transparent to-led-cyan/5" />
      
      <div className="relative w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block text-led-cyan text-sm font-medium tracking-wider uppercase mb-4">
              Индивидуальная комплектация
            </span>
            <h2 className="text-headline sm:text-display-sm font-bold text-white mb-6">
              Кастомизация
              <br />
              <span className="text-gradient">под ваш бренд</span>
            </h2>
            <p className="text-body-lg text-white/60 max-w-2xl mx-auto">
              Адаптируем контейнеры под фирменный стиль вашего проекта. 
              Цвет, подсветка, брендирование — всё под ваши задачи.
            </p>
          </AnimatedSection>

          {/* Options Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {customizationOptions.map((option, index) => (
              <AnimatedSection key={index} delay={index * 100}>
                <div className="group h-full p-6 rounded-2xl glass hover:bg-white/10 transition-all duration-500 relative">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-led-cyan/10 flex items-center justify-center mb-5 group-hover:bg-led-cyan/20 transition-colors">
                    <option.icon className="w-7 h-7 text-led-cyan" />
                  </div>

                  {/* Title */}
                  <h3 className="text-title text-white mb-3">
                    {option.title}
                  </h3>

                  {/* Description */}
                  <p className="text-body text-white/60 mb-4">
                    {option.description}
                  </p>

                  {/* Examples */}
                  <div className="flex flex-wrap gap-2">
                    {option.examples.map((example, i) => (
                      <span 
                        key={i}
                        className="px-2 py-1 text-xs rounded-full bg-white/5 text-white/50"
                      >
                        {example}
                      </span>
                    ))}
                  </div>

                  {/* Border */}
                  <div className="absolute inset-0 rounded-2xl border border-white/10 group-hover:border-led-cyan/30 transition-colors pointer-events-none" />
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Real Example */}
          <AnimatedSection delay={400}>
            <div className="relative rounded-2xl overflow-hidden glass">
              <div className="grid lg:grid-cols-2">
                {/* Image */}
                <div className="relative h-64 lg:h-auto">
                  <img
                    src="/images/customization-example.jpg"
                    alt="Кастомизация контейнера ДипСистем"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-deep-black/80 lg:bg-gradient-to-r lg:from-transparent lg:to-deep-black" />
                </div>

                {/* Content */}
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <span className="inline-block text-led-cyan text-sm font-medium tracking-wider uppercase mb-4">
                    Пример кастомизации
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Фирменный стиль «ДипСистем»
                  </h3>
                  <p className="text-white/60 mb-6">
                    Корпоративный дизайн с LED-подсветкой логотипа, 
                    фирменными цветами и узнаваемой пиктограммой. 
                    Такой контейнер становится частью бренда.
                  </p>
                  <ul className="space-y-3 mb-8">
                    {[
                      'Чёрный матовый корпус',
                      'Голубая LED-подсветка',
                      'Нанесение логотипа',
                      'Фирменная пиктограмма',
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-white/70">
                        <span className="w-1.5 h-1.5 rounded-full bg-led-cyan" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-led-cyan text-deep-black font-medium hover:bg-led-cyan/90 transition-colors w-fit"
                  >
                    Обсудить кастомизацию
                  </a>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
