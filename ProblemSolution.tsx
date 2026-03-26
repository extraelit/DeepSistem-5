import { AnimatedSection } from '@/components/AnimatedSection';
import { X, Check, Trash2, Shield, Eye, Wind } from 'lucide-react';

const problems = [
  { icon: Trash2, text: 'Визуальный шум в городе' },
  { icon: Wind, text: 'Запахи и разлёт мусора' },
  { icon: Eye, text: 'Привлечение животных' },
  { icon: X, text: 'Ежедневный вывоз' },
];

const solutions = [
  { icon: Check, text: 'Минималистичный дизайн' },
  { icon: Shield, text: '100% герметичность' },
  { icon: Check, text: 'Защита от вредителей' },
  { icon: Check, text: 'Вывоз 1–2 раза в неделю' },
];

export function ProblemSolution() {
  return (
    <section id="problem-solution" className="relative py-24 lg:py-32">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block text-led-cyan text-sm font-medium tracking-wider uppercase mb-4">
            Проблема и решение
          </span>
          <h2 className="text-headline sm:text-display-sm font-bold text-white mb-6">
            Городская среда достойна
            <br />
            <span className="text-gradient">лучшего решения</span>
          </h2>
          <p className="text-body-lg text-white/60 max-w-2xl mx-auto">
            Традиционные контейнеры создают визуальный шум, привлекают животных, 
            распространяют запахи. Наше решение убирает проблему под землю.
          </p>
        </AnimatedSection>

        {/* Comparison Cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-10 max-w-5xl mx-auto">
          {/* Problem Card - with real image */}
          <AnimatedSection delay={100}>
            <div className="relative h-full rounded-2xl overflow-hidden bg-gradient-to-br from-red-950/30 to-deep-charcoal border border-red-500/20">
              <div className="absolute -top-4 left-8 px-4 py-1 rounded-full bg-red-500/20 border border-red-500/30 z-10">
                <span className="text-red-400 text-sm font-medium">Традиционные контейнеры</span>
              </div>
              
              {/* Real problem image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="/images/problem-before.jpg" 
                  alt="Проблема традиционных контейнеров"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal via-transparent to-transparent" />
              </div>
              
              <div className="p-6 pt-2">
                <div className="space-y-4">
                  {problems.map((problem, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center flex-shrink-0">
                        <problem.icon className="w-5 h-5 text-red-400" />
                      </div>
                      <span className="text-white/70">{problem.text}</span>
                    </div>
                  ))}
                </div>

                {/* Visual representation */}
                <div className="mt-6 p-4 rounded-xl bg-red-950/20 border border-red-500/10">
                  <div className="flex items-end gap-2 h-20">
                    <div className="w-8 bg-red-500/40 rounded-t" style={{ height: '80%' }} />
                    <div className="w-8 bg-red-500/30 rounded-t" style={{ height: '60%' }} />
                    <div className="w-8 bg-red-500/50 rounded-t" style={{ height: '90%' }} />
                    <div className="w-8 bg-red-500/20 rounded-t" style={{ height: '40%' }} />
                    <div className="flex-1" />
                    <div className="text-right">
                      <div className="text-red-400 font-mono text-2xl font-bold">Высокие</div>
                      <div className="text-red-400/60 text-sm">затраты</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Solution Card - with real image */}
          <AnimatedSection delay={200}>
            <div className="relative h-full rounded-2xl overflow-hidden bg-gradient-to-br from-led-cyan/10 to-deep-charcoal border border-led-cyan/30">
              <div className="absolute -top-4 left-8 px-4 py-1 rounded-full bg-led-cyan/20 border border-led-cyan/40 z-10">
                <span className="text-led-cyan text-sm font-medium">Наше решение</span>
              </div>
              
              {/* Real solution image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="/images/solution-after.jpg" 
                  alt="Углублённые контейнеры ДипСистем"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal via-transparent to-transparent" />
              </div>
              
              <div className="p-6 pt-2">
                <div className="space-y-4">
                  {solutions.map((solution, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-led-cyan/10 flex items-center justify-center flex-shrink-0">
                        <solution.icon className="w-5 h-5 text-led-cyan" />
                      </div>
                      <span className="text-white">{solution.text}</span>
                    </div>
                  ))}
                </div>

                {/* Visual representation */}
                <div className="mt-6 p-4 rounded-xl bg-led-cyan/5 border border-led-cyan/10">
                  <div className="flex items-end gap-2 h-20">
                    <div className="w-8 bg-led-cyan/40 rounded-t" style={{ height: '30%' }} />
                    <div className="w-8 bg-led-cyan/30 rounded-t" style={{ height: '25%' }} />
                    <div className="w-8 bg-led-cyan/50 rounded-t" style={{ height: '35%' }} />
                    <div className="w-8 bg-led-cyan/20 rounded-t" style={{ height: '20%' }} />
                    <div className="flex-1" />
                    <div className="text-right">
                      <div className="text-led-cyan font-mono text-2xl font-bold">-40%</div>
                      <div className="text-led-cyan/60 text-sm">затрат</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Key difference highlight */}
        <AnimatedSection delay={300} className="mt-12 text-center">
          <div className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl glass">
            <div className="text-right">
              <div className="text-white/50 text-sm">На поверхности</div>
              <div className="text-white font-semibold">Только эстетика</div>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div className="text-left">
              <div className="text-white/50 text-sm">Под землёй</div>
              <div className="text-led-cyan font-semibold">Вся инфраструктура</div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
