import { AnimatedSection } from '@/components/AnimatedSection';
import { MapPin, Calendar, TrendingDown, ArrowRight } from 'lucide-react';

const projects = [
  {
    name: 'ЖК «Скандинавия»',
    location: 'Москва',
    year: '2024',
    containers: 24,
    saving: '38%',
    description: 'Премиальный жилой комплекс бизнес-класса с современным благоустройством',
    tags: ['Жилой комплекс', 'Премиум'],
    image: '/images/project-1.jpg',
  },
  {
    name: 'ЖК «Береговой»',
    location: 'Санкт-Петербург',
    year: '2023',
    containers: 16,
    saving: '42%',
    description: 'Комплекс апартаментов у воды с ландшафтным дизайном',
    tags: ['Жилой комплекс', 'Набережная'],
    image: '/images/project-2.jpg',
  },
  {
    name: 'Микрорайон «Новые Ватутинки»',
    location: 'Московская область',
    year: '2024',
    containers: 48,
    saving: '35%',
    description: 'Крупномасштабный проект с комплексным подходом к благоустройству',
    tags: ['Микрорайон', 'Масштабный проект'],
    image: '/images/project-3.jpg',
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative py-24 lg:py-32">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block text-led-cyan text-sm font-medium tracking-wider uppercase mb-4">
            Реализованные проекты
          </span>
          <h2 className="text-headline sm:text-display-sm font-bold text-white mb-6">
            Уже работает
            <br />
            <span className="text-gradient">в лучших проектах</span>
          </h2>
          <p className="text-body-lg text-white/60 max-w-2xl mx-auto">
            Реальные кейсы с измеримыми результатами экономии и повышения качества среды
          </p>
        </AnimatedSection>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <AnimatedSection key={index} delay={index * 150}>
              <div className="group relative h-full rounded-2xl glass overflow-hidden hover:bg-white/10 transition-all duration-500">
                {/* Real project image */}
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-deep-black/20 to-transparent" />
                  
                  {/* Tags */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 text-xs font-medium bg-deep-black/60 backdrop-blur-sm text-white/80 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-title text-white mb-2 group-hover:text-led-cyan transition-colors">
                    {project.name}
                  </h3>
                  
                  <p className="text-body text-white/60 mb-4">
                    {project.description}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-4 text-sm text-white/50 mb-4">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{project.year}</span>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div>
                      <div className="text-2xl font-bold text-led-cyan font-mono">
                        {project.containers}
                      </div>
                      <div className="text-xs text-white/50">контейнеров</div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-led-cyan">
                        <TrendingDown className="w-4 h-4" />
                        <span className="text-xl font-bold font-mono">{project.saving}</span>
                      </div>
                      <div className="text-xs text-white/50">экономия</div>
                    </div>
                  </div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-led-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                
                {/* Border */}
                <div className="absolute inset-0 rounded-2xl border border-white/10 group-hover:border-led-cyan/30 transition-colors pointer-events-none" />
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection delay={500} className="mt-12 text-center">
          <a
            href="#gallery"
            className="inline-flex items-center gap-2 text-led-cyan hover:text-white transition-colors group"
          >
            <span>Смотреть все проекты</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
