import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, Calculator } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image - real project photo */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt="ДипСистем - Углублённые контейнеры в жилом комплексе"
          className="w-full h-full object-cover object-center"
        />
        {/* Dark gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-deep-black/70 via-deep-black/40 to-deep-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-black/60 via-transparent to-deep-black/60" />
      </div>

      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 212, 255, 0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 212, 255, 0.03) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>
      
      {/* Glowing orb effect */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-led-cyan/10 rounded-full blur-[120px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-led-cyan/5 rounded-full blur-[100px] animate-pulse pointer-events-none" style={{ animationDelay: '1s' }} />

      {/* Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12 xl:px-20 pt-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 transition-all duration-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-led-cyan animate-pulse" />
            <span className="text-sm text-white/80">Премиум-класс инфраструктуры</span>
          </div>

          {/* Main Headline */}
          <h1
            className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 transition-all duration-700 delay-100 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Современный город
            <br />
            <span className="text-gradient">не может выглядеть как свалка</span>
          </h1>

          {/* Subheadline */}
          <p
            className={`text-lg sm:text-xl text-white/70 max-w-2xl mx-auto mb-4 transition-all duration-700 delay-200 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Подземные системы накопления отходов премиум-класса. 
            Герметичность, эстетика, экономия до 40%.
          </p>

          {/* Description */}
          <p
            className={`text-sm text-white/50 max-w-xl mx-auto mb-10 transition-all duration-700 delay-300 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Инфраструктурное решение нового поколения для городов, девелоперов и общественных пространств. 
            25+ лет службы. Нулевой визуальный шум.
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 transition-all duration-700 delay-400 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <Button
              size="lg"
              onClick={() => scrollToSection('#contact')}
              className="bg-led-cyan text-deep-black hover:bg-led-cyan/90 font-semibold px-8 py-6 text-base group shadow-glow hover:shadow-glow-lg transition-all duration-300"
            >
              <Calculator className="w-5 h-5 mr-2" />
              Рассчитать экономику проекта
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection('#solutions')}
              className="border-white/20 text-white hover:bg-white/5 hover:border-white/40 px-8 py-6 text-base"
            >
              Смотреть решения
            </Button>
          </div>

          {/* Stats */}
          <div
            className={`grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto transition-all duration-700 delay-500 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {[
              { value: '40%', label: 'Экономия' },
              { value: '25+', label: 'Лет службы' },
              { value: '5×', label: 'Реже вывоз' },
              { value: '100%', label: 'Герметичность' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-led-cyan font-mono mb-1">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-white/50">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <button
          onClick={() => scrollToSection('#problem-solution')}
          className="p-2 rounded-full border border-white/20 text-white/50 hover:text-white hover:border-white/40 transition-colors"
        >
          <ChevronDown className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
