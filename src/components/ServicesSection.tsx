import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, type ServiceCategory } from '../config/business';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onBookService: (serviceName: string) => void;
}

const CATEGORIES: ServiceCategory[] = ['All', 'Massage', 'Hands & Feet', 'Skin & Body'];

export function ServicesSection({ onBookService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');

  const visibleServices =
    activeCategory === 'All'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="bg-[#FAF7F0] py-20 lg:py-28 border-b border-[#EFE6D2]">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-[0.8rem] font-semibold tracking-[0.18em] uppercase text-[#876419] mb-3">
              Our Services
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.12] text-[#1A1712] [text-wrap:balance]">
              Tailored Massage &amp; Personal Care at Your Doorstep
            </h2>
            <p className="mt-4 text-[0.98rem] leading-[1.7] text-[#4D463A]">
              Choose a single session or combine multiple treatments for an unhurried home or
              hotel appointment prepared to your schedule.
            </p>
          </div>

          {/* Interactive category filter */}
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-sm border border-[#E4D8BD] bg-white p-1 self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-[0.8rem] font-semibold whitespace-nowrap rounded-sm transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#1A1712] text-[#F5E9C8]'
                      : 'text-[#4D463A] hover:text-[#1A1712] hover:bg-[#FAF7F0]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service cards grid with marquee featured massage card */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {visibleServices.map((service) => {
            const isFeatured =
              service.featured && (activeCategory === 'All' || activeCategory === 'Massage');

            return (
              <article
                key={service.id}
                className={`group flex flex-col bg-white border border-[#E4D8BD] rounded-sm overflow-hidden transition-shadow duration-200 hover:shadow-[0_18px_40px_-24px_rgba(92,68,17,0.3)] ${
                  isFeatured ? 'md:col-span-2 lg:grid lg:grid-cols-12 lg:items-stretch' : ''
                }`}
              >
                <div
                  className={`overflow-hidden ${
                    isFeatured ? 'lg:col-span-5 bg-[#FCF9F0]' : 'w-full'
                  }`}
                >
                  <ResilientImage
                    src={service.image}
                    srcSet={service.srcSet}
                    sizes={
                      isFeatured
                        ? '(max-width: 1023px) 100vw, 32vw'
                        : '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw'
                    }
                    width={service.width}
                    height={service.height}
                    loading="lazy"
                    decoding="async"
                    alt={service.alt}
                    fallbackTitle={service.name}
                    containerClassName={
                      isFeatured
                        ? 'w-full aspect-[4/5] sm:aspect-[4/4] lg:aspect-auto lg:h-full lg:min-h-[430px] lg:max-h-[500px] bg-[#FCF9F0]'
                        : 'w-full aspect-[4/3]'
                    }
                    className={
                      isFeatured
                        ? 'w-full h-full object-cover object-[center_46%] transition-transform duration-500 group-hover:scale-[1.03]'
                        : `w-full h-full object-cover ${service.objectPosition ?? 'object-center'} transition-transform duration-500 group-hover:scale-[1.04]`
                    }
                  />
                </div>

                <div
                  className={`flex flex-col flex-1 justify-between p-6 sm:p-7 ${
                    isFeatured ? 'lg:col-span-7 lg:p-10' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <p className="text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-[#876419]">
                        {service.category}
                      </p>
                      {service.defaultDuration ? (
                        <p className="text-[0.78rem] font-medium text-[#6E6555] tabular-nums whitespace-nowrap">
                          {service.defaultDuration}
                        </p>
                      ) : null}
                    </div>

                    <h3
                      className={`font-display font-semibold text-[#1A1712] leading-[1.18] ${
                        isFeatured ? 'text-[2rem] lg:text-[2.2rem]' : 'text-[1.6rem]'
                      }`}
                    >
                      {service.name}
                    </h3>

                    <p className="mt-3 text-[0.9375rem] leading-[1.65] text-[#4D463A]">
                      {service.shortDescription}
                    </p>

                    <p className="mt-3 text-[0.83rem] text-[#6E6555]">{service.detailNote}</p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#F0E8D6]">
                    <button
                      type="button"
                      onClick={() => onBookService(service.name)}
                      className="inline-flex items-center gap-2 text-[0.8125rem] font-semibold uppercase tracking-[0.09em] text-[#1A1712] hover:text-[#876419] transition-colors cursor-pointer"
                    >
                      <span>Book Now</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#B88E2F] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
