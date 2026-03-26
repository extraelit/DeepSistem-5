import { Phone, Mail, MapPin } from 'lucide-react';

const footerLinks = {
  product: [
    { label: 'Технология', href: '#how-it-works' },
    { label: 'Преимущества', href: '#benefits' },
    { label: 'Галерея', href: '#gallery' },
  ],
  solutions: [
    { label: 'Для городов', href: '#solutions' },
    { label: 'Для ЖК', href: '#solutions' },
    { label: 'Для бизнеса', href: '#solutions' },
  ],
  company: [
    { label: 'О нас', href: '#why-us' },
    { label: 'Проекты', href: '#projects' },
    { label: 'Контакты', href: '#contact' },
  ],
};

export function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative py-16 border-t border-white/5">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-12">
            {/* Logo and description */}
            <div className="lg:col-span-2">
              <a href="#" className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-premium flex items-center justify-center">
                  <span className="text-deep-black font-bold text-sm">DS</span>
                </div>
                <span className="text-white font-semibold text-lg">
                  Дип<span className="text-led-cyan">Систем</span>
                </span>
              </a>
              <p className="text-white/50 text-sm mb-6 max-w-xs">
                Производитель подземных систем накопления отходов премиум-класса. 
                Собственное производство, 25+ лет службы, экономия до 40%.
              </p>
              
              {/* Contact info */}
              <div className="space-y-3">
                <a href="tel:+79882237288" className="flex items-center gap-2 text-sm text-white/50 hover:text-led-cyan transition-colors">
                  <Phone className="w-4 h-4" />
                  <span>+7 (988) 223-72-88</span>
                </a>
                <a href="mailto:extraelit@bk.ru" className="flex items-center gap-2 text-sm text-white/50 hover:text-led-cyan transition-colors">
                  <Mail className="w-4 h-4" />
                  <span>extraelit@bk.ru</span>
                </a>
                <div className="flex items-start gap-2 text-sm text-white/50">
                  <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Республика Дагестан, г. Махачкала,<br />ул. М. Гаджиева, 4, этаж 4</span>
                </div>
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-white font-medium mb-4">Продукт</h4>
              <ul className="space-y-3">
                {footerLinks.product.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-sm text-white/50 hover:text-white transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-medium mb-4">Решения</h4>
              <ul className="space-y-3">
                {footerLinks.solutions.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-sm text-white/50 hover:text-white transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-medium mb-4">Компания</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-sm text-white/50 hover:text-white transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/40">
              © 2024 ДипСистем. Все права защищены.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-white/40 hover:text-white transition-colors">
                Политика конфиденциальности
              </a>
              <a href="#" className="text-sm text-white/40 hover:text-white transition-colors">
                Пользовательское соглашение
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
