import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navItems = [
  { label: 'Технология', href: '#how-it-works' },
  { label: 'Преимущества', href: '#benefits' },
  { label: 'Решения', href: '#solutions' },
  { label: 'Проекты', href: '#projects' },
  { label: 'Галерея', href: '#gallery' },
  { label: 'О компании', href: '#why-us' },
  { label: 'Контакты', href: '#contact' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-deep-black/80 backdrop-blur-xl border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-premium flex items-center justify-center">
              <span className="text-deep-black font-bold text-sm">DS</span>
            </div>
            <span className="text-white font-semibold text-lg tracking-tight">
              Дип<span className="text-led-cyan">Систем</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="text-sm text-white/70 hover:text-white transition-colors duration-300 relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-led-cyan transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:+79882237288" className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors">
              <Phone className="w-4 h-4" />
              <span>+7 (988) 223-72-88</span>
            </a>
            <Button
              onClick={() => scrollToSection('#contact')}
              className="bg-led-cyan text-deep-black hover:bg-led-cyan/90 font-medium px-6"
            >
              Консультация
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-deep-black/95 backdrop-blur-xl border-t border-white/5">
          <nav className="flex flex-col p-4">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="py-3 text-left text-white/70 hover:text-white transition-colors border-b border-white/5"
              >
                {item.label}
              </button>
            ))}
            <div className="py-4 border-b border-white/5">
              <a href="tel:+79882237288" className="flex items-center gap-2 text-white/70">
                <Phone className="w-4 h-4" />
                <span>+7 (988) 223-72-88</span>
              </a>
            </div>
            <Button
              onClick={() => scrollToSection('#contact')}
              className="mt-4 bg-led-cyan text-deep-black hover:bg-led-cyan/90 font-medium"
            >
              Консультация
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
