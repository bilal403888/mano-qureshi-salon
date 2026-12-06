import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { SALON_SERVICES, type ServiceCategory } from '../data/salon';

const CATEGORIES: { label: string; value: ServiceCategory }[] = [
  { label: 'All Services', value: 'All' },
  { label: 'Hair Care', value: 'Hair' },
  { label: 'Makeup', value: 'Makeup' },
  { label: 'Skin & Nails', value: 'Skin & Nails' },
];

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');

  const visibleServices =
    activeCategory === 'All'
      ? SALON_SERVICES
      : SALON_SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="border-b border-[#EDE2DC] bg-[#F7EFEA] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-[#B88E52] uppercase">
              Our Services
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-tight font-semibold text-[#2D1F1A] [text-wrap:balance]">
              Tailored Salon Care for Every Occasion
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#59443C]">
              Explore our full menu of women&apos;s hair, makeup, skincare, and grooming services.
              Reach out on WhatsApp for consultation details and tailored service guidance.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter salon services"
            className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-[#E5D5CE] bg-[#FBF8F5] p-1 self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category.value;
              return (
                <button
                  key={category.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.value)}
                  className={`min-h-[38px] cursor-pointer rounded-xl px-4 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#2D1F1A] text-[#FBF8F5]'
                      : 'text-[#59443C] hover:bg-[#F4E4DF]/70 hover:text-[#2D1F1A]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-2xl border border-[#E6D5CE] bg-[#FBF8F5] p-6 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#7A655C]">
                  <span className="font-semibold tracking-wider text-[#B88E52] tabular-nums">
                    {service.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="mr-auto font-medium">{service.category}</span>
                </div>

                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#2D1F1A]">
                  {service.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#59443C]">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#EFE3DD] pt-4">
                  {service.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#59443C]"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B88E52]"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectService(service.name)}
                  className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-between rounded-xl border border-[#DFCFC7] bg-white px-4 py-2.5 text-xs font-semibold text-[#2D1F1A] whitespace-nowrap transition-colors duration-150 hover:border-[#B88E52] hover:bg-[#F4E4DF]/60"
                >
                  <span>Request This Service</span>
                  <ArrowUpRight className="h-4 w-4 text-[#B88E52]" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
