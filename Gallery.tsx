import { useState } from 'react';
import { AnimatedSection } from '@/components/AnimatedSection';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const galleryImages = [
  {
    src: '/images/project-1.jpg',
    title: 'ЖК «Скандинавия»',
    description: '24 контейнера, бизнес-класс',
    category: 'Жилые комплексы',
  },
  {
    src: '/images/project-2.jpg',
    title: 'ЖК «Береговой»',
    description: '16 контейнеров, набережная',
    category: 'Жилые комплексы',
  },
  {
    src: '/images/project-3.jpg',
    title: 'Микрорайон «Новые Ватутинки»',
    description: '48 контейнеров, масштабный проект',
    category: 'Микрорайоны',
  },
  {
    src: '/images/project-4.jpg',
    title: 'ЖК «Скандинавия» — детали',
    description: 'Интеграция в ландшафт',
    category: 'Детали',
  },
  {
    src: '/images/container-led.jpg',
    title: 'LED-подсветка',
    description: 'Ночная эстетика',
    category: 'Кастомизация',
  },
  {
    src: '/images/container-detail.jpg',
    title: 'Детали корпуса',
    description: 'Премиальные материалы',
    category: 'Детали',
  },
  {
    src: '/images/production.jpg',
    title: 'Производство',
    description: 'Собственное производство',
    category: 'Производство',
  },
  {
    src: '/images/solution-after.jpg',
    title: 'До и после',
    description: 'Трансформация пространства',
    category: 'Сравнение',
  },
];

const categories = ['Все', 'Жилые комплексы', 'Микрорайоны', 'Кастомизация', 'Детали', 'Производство'];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState('Все');

  const filteredImages = activeCategory === 'Все' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    const newIndex = direction === 'prev' 
      ? (selectedImage - 1 + filteredImages.length) % filteredImages.length
      : (selectedImage + 1) % filteredImages.length;
    setSelectedImage(newIndex);
  };

  return (
    <section id="gallery" className="relative py-24 lg:py-32">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <AnimatedSection className="text-center mb-12">
          <span className="inline-block text-led-cyan text-sm font-medium tracking-wider uppercase mb-4">
            Галерея
          </span>
          <h2 className="text-headline sm:text-display-sm font-bold text-white mb-6">
            Реальные проекты
            <br />
            <span className="text-gradient">и кастомизация</span>
          </h2>
          <p className="text-body-lg text-white/60 max-w-2xl mx-auto">
            Фотографии реализованных объектов и примеры индивидуальной комплектации
          </p>
        </AnimatedSection>

        {/* Category Filter */}
        <AnimatedSection delay={100} className="mb-10">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category
                    ? 'bg-led-cyan text-deep-black'
                    : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredImages.map((image, index) => (
            <AnimatedSection key={index} delay={index * 50}>
              <div
                onClick={() => openLightbox(index)}
                className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer"
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-black/90 via-deep-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-xs text-led-cyan uppercase tracking-wider">{image.category}</span>
                  <h4 className="text-white font-medium mt-1">{image.title}</h4>
                  <p className="text-sm text-white/60">{image.description}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div 
          className="fixed inset-0 z-50 bg-deep-black/95 backdrop-blur-xl flex items-center justify-center"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); navigateImage('prev'); }}
            className="absolute left-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); navigateImage('next'); }}
            className="absolute right-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div 
            className="max-w-5xl max-h-[80vh] px-20"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filteredImages[selectedImage].src}
              alt={filteredImages[selectedImage].title}
              className="max-w-full max-h-[70vh] object-contain rounded-lg"
            />
            <div className="mt-4 text-center">
              <span className="text-xs text-led-cyan uppercase tracking-wider">
                {filteredImages[selectedImage].category}
              </span>
              <h4 className="text-white text-xl font-medium mt-1">
                {filteredImages[selectedImage].title}
              </h4>
              <p className="text-white/60">{filteredImages[selectedImage].description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
