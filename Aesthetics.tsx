import { AnimatedSection } from '@/components/AnimatedSection';
import { Sparkles, Moon, Sun, Palette } from 'lucide-react';

const features = [
  {
    icon: Sun,
    title: 'Днём',
    description: 'Незаметен, минималистичен, гармонично вписывается в архитектуру',
  },
  {
    icon: Moon,
    title: 'Ночью',
    description: 'Мягкая LED-подсветка создаёт элегантный акцент в городе',
  },
  {
    icon: Palette,
    title: 'Материалы',
    description: 'Нержавеющая сталь AISI 304/316, закалённое стекло',
  },
  {
    icon: Sparkles,
    title: 'Дизайн',
    description: 'Разработан архитекторами для архитекторов',
  },
];

export function Aesthetics() {
  return (
    <section id="aesthetics" className="relative py-24 lg:py-32">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent" />
      
      <div className="relative w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Content */}
            <div>
              <AnimatedSection>
                <span className="inline-block text-led-cyan text-sm font-medium tracking-wider uppercase mb-4">
                  Эстетика
                </span>
                <h2 className="text-headline sm:text-display-sm font-bold text-white mb-6">
                  Эстетика, которая
                  <br />
                  <span className="text-gradient">усиливает имидж</span>
                </h2>
                <p className="text-body-lg text-white/60 mb-8">
                  Контейнер не должен портить архитектуру. Наше решение — это объект, 
                  который дополняет среду: минималистичный дизайн, премиальные материалы, 
                  мягкая LED-подсветка.
                </p>
              </AnimatedSection>

              {/* Features */}
              <div className="grid sm:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <AnimatedSection key={index} delay={100 + index * 100}>
                    <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors">
                      <div className="w-10 h-10 rounded-lg bg-led-cyan/10 flex items-center justify-center flex-shrink-0">
                        <feature.icon className="w-5 h-5 text-led-cyan" />
                      </div>
                      <div>
                        <h4 className="text-white font-medium mb-1">{feature.title}</h4>
                        <p className="text-sm text-white/50">{feature.description}</p>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>

              <AnimatedSection delay={500} className="mt-8">
                <a
                  href="#gallery"
                  className="inline-flex items-center gap-2 text-led-cyan hover:text-white transition-colors group"
                >
                  <span>Смотреть галерею</span>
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

            {/* Visual - Real Image */}
            <AnimatedSection delay={200} className="relative">
              <div className="relative aspect-[4/3] max-w-lg mx-auto rounded-2xl overflow-hidden">
                {/* Glow effect */}
                <div className="absolute -inset-4 bg-led-cyan/20 rounded-3xl blur-[60px] -z-10" />
                
                {/* Real image from project */}
                <img
                  src="/images/project-4.jpg"
                  alt="Контейнеры ДипСистем в жилом комплексе"
                  className="w-full h-full object-cover rounded-2xl"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-deep-black/50 via-transparent to-transparent rounded-2xl" />

                {/* Floating badge */}
                <div className="absolute bottom-4 left-4 px-4 py-2 rounded-full glass">
                  <span className="text-sm text-white">ЖК «Скандинавия»</span>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-led-cyan/10 border border-led-cyan/30 flex items-center justify-center animate-float">
                <Sparkles className="w-6 h-6 text-led-cyan" />
              </div>
              
              <div className="absolute -bottom-4 -left-4 w-12 h-12 rounded-full bg-steel/10 border border-steel/30 flex items-center justify-center animate-float" style={{ animationDelay: '1s' }}>
                <Moon className="w-5 h-5 text-steel" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
