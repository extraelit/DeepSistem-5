import { useState } from 'react';
import { AnimatedSection } from '@/components/AnimatedSection';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';

const objectTypes = [
  'Город / муниципалитет',
  'Жилой комплекс',
  'Бизнес-центр',
  'Парк / общественное пространство',
  'Другое',
];

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    objectType: '',
    city: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-led-cyan/10 via-transparent to-transparent" />
      
      <div className="relative w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left side - Info */}
            <div>
              <AnimatedSection>
                <span className="inline-block text-led-cyan text-sm font-medium tracking-wider uppercase mb-4">
                  Контакты
                </span>
                <h2 className="text-headline sm:text-display-sm font-bold text-white mb-6">
                  Начните трансформацию
                  <br />
                  <span className="text-gradient">городской среды</span>
                </h2>
                <p className="text-body-lg text-white/60 mb-10">
                  Получите бесплатную консультацию и расчёт экономики для вашего проекта. 
                  Наш специалист свяжется с вами в течение 2 часов.
                </p>
              </AnimatedSection>

              {/* Contact info */}
              <AnimatedSection delay={200}>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-led-cyan/10 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-led-cyan" />
                    </div>
                    <div>
                      <div className="text-white/50 text-sm">Телефон</div>
                      <a href="tel:+79882237288" className="text-white hover:text-led-cyan transition-colors text-lg">
                        +7 (988) 223-72-88
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-led-cyan/10 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-led-cyan" />
                    </div>
                    <div>
                      <div className="text-white/50 text-sm">Email</div>
                      <a href="mailto:extraelit@bk.ru" className="text-white hover:text-led-cyan transition-colors text-lg">
                        extraelit@bk.ru
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-led-cyan/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-led-cyan" />
                    </div>
                    <div>
                      <div className="text-white/50 text-sm">Адрес</div>
                      <span className="text-white text-lg">
                        Республика Дагестан, г. Махачкала,<br />
                        ул. М. Гаджиева, 4, этаж 4
                      </span>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>

            {/* Right side - Form */}
            <AnimatedSection delay={300}>
              <div className="p-6 sm:p-8 rounded-2xl glass">
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-led-cyan/20 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-8 h-8 text-led-cyan" />
                    </div>
                    <h3 className="text-title text-white mb-2">Заявка отправлена!</h3>
                    <p className="text-white/60">Мы свяжемся с вами в течение 2 часов</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <Label htmlFor="name" className="text-white/70 mb-2 block">Ваше имя</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Иван Иванов"
                        required
                        className="bg-deep-graphite border-white/10 text-white placeholder:text-white/30 focus:border-led-cyan"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <Label htmlFor="phone" className="text-white/70 mb-2 block">Телефон</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+7 (___) ___-__-__"
                          required
                          className="bg-deep-graphite border-white/10 text-white placeholder:text-white/30 focus:border-led-cyan"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-white/70 mb-2 block">Email</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="email@example.com"
                          className="bg-deep-graphite border-white/10 text-white placeholder:text-white/30 focus:border-led-cyan"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <Label htmlFor="objectType" className="text-white/70 mb-2 block">Тип объекта</Label>
                        <select
                          id="objectType"
                          name="objectType"
                          value={formData.objectType}
                          onChange={handleChange}
                          required
                          className="w-full h-10 px-3 rounded-md bg-deep-graphite border border-white/10 text-white focus:border-led-cyan focus:outline-none"
                        >
                          <option value="">Выберите тип</option>
                          {objectTypes.map((type, index) => (
                            <option key={index} value={type}>{type}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <Label htmlFor="city" className="text-white/70 mb-2 block">Город</Label>
                        <Input
                          id="city"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          placeholder="Махачкала"
                          required
                          className="bg-deep-graphite border-white/10 text-white placeholder:text-white/30 focus:border-led-cyan"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-white/70 mb-2 block">Комментарий (опционально)</Label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Расскажите о вашем проекте..."
                        rows={3}
                        className="w-full px-3 py-2 rounded-md bg-deep-graphite border border-white/10 text-white placeholder:text-white/30 focus:border-led-cyan focus:outline-none resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-led-cyan text-deep-black hover:bg-led-cyan/90 font-semibold py-6"
                    >
                      <Send className="w-5 h-5 mr-2" />
                      Получить консультацию
                    </Button>

                    <p className="text-xs text-white/40 text-center">
                      Нажимая кнопку, вы соглашаетесь с{' '}
                      <a href="#" className="text-led-cyan hover:underline">политикой конфиденциальности</a>
                    </p>
                  </form>
                )}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
