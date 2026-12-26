import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS, type ServiceCategory } from '../config/business';
import { ResilientImage } from './ResilientImage';

const GALLERY_FILTERS: ServiceCategory[] = ['All', 'Massage', 'Hands & Feet', 'Skin & Body'];

export function GallerySection() {
  const [filter, setFilter] = useState<ServiceCategory>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const items =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  const activeItem = activeIndex !== null ? items[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, items.length]);

  const handleFilterChange = (next: ServiceCategory) => {
    setFilter(next);
    setActiveIndex(null);
  };

  return (
    <section id="gallery" className="bg-white py-20 lg:py-28 border-b border-[#EFE6D2]">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-[0.8rem] font-semibold tracking-[0.18em] uppercase text-[#876419] mb-3">
              Gallery
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.12] text-[#1A1712]">
              A Glimpse of Calm &amp; Care
            </h2>
            <p className="mt-4 text-[0.98rem] leading-[1.7] text-[#4D463A]">
              Explore our massage, foot care, manicure, facial, and body care preparations.
              Select any photograph to view closer details.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery images"
            className="inline-flex flex-wrap items-center gap-1 rounded-sm border border-[#E4D8BD] bg-[#FAF7F0] p-1 self-start lg:self-auto"
          >
            {GALLERY_FILTERS.map((category) => {
              const isActive = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(category)}
                  className={`px-3.5 py-2 text-[0.8rem] font-semibold whitespace-nowrap rounded-sm transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#1A1712] text-[#F5E9C8]'
                      : 'text-[#4D463A] hover:text-[#1A1712] hover:bg-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6 ${
            items.length === 4 || items.length === 8 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
          }`}
        >
          {items.map((item, idx) => {
            const useContain = item.fit === 'contain' || item.id === 'gallery-massage';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group flex flex-col h-full relative overflow-hidden rounded-md border border-[#E4D8BD] bg-white text-left cursor-pointer transition-shadow duration-200 hover:shadow-[0_18px_40px_-24px_rgba(92,68,17,0.34)]"
              >
                <ResilientImage
                  src={item.image}
                  srcSet={item.srcSet}
                  sizes={
                    items.length === 4 || items.length === 8
                      ? '(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw'
                      : '(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw'
                  }
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  alt={item.alt}
                  fallbackTitle={item.title}
                  containerClassName={`w-full aspect-[4/3] ${
                    useContain ? 'bg-[#FCF9F0] p-1.5' : ''
                  }`}
                  className={
                    useContain
                      ? 'w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]'
                      : `w-full h-full object-cover ${item.objectPosition ?? 'object-center'} transition-transform duration-500 group-hover:scale-[1.05]`
                  }
                />
                <div className="flex-1 p-5 bg-white border-t border-[#EFE6D2]">
                  <p className="text-[0.75rem] font-medium text-[#876419]">{item.category}</p>
                  <h3 className="mt-1 font-display text-[1.35rem] font-semibold text-[#1A1712] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.84rem] leading-relaxed text-[#5A5246]">
                    {item.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#15130F]/92 p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-white rounded-sm overflow-hidden border border-[#C79E43]"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close gallery view"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#15130F]/80 text-white hover:bg-[#15130F] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative bg-[#FCF9F0]">
              <ResilientImage
                src={activeItem.image}
                srcSet={activeItem.srcSet}
                sizes="(max-width: 900px) 92vw, 860px"
                width={activeItem.width}
                height={activeItem.height}
                loading="eager"
                decoding="async"
                alt={activeItem.alt}
                fallbackTitle={activeItem.title}
                containerClassName="w-full aspect-[4/3] sm:aspect-[16/10] max-h-[70vh]"
                className="w-full h-full object-contain bg-[#15130F]"
              />

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null ? null : (prev - 1 + items.length) % items.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#15130F]/80 text-white hover:bg-[#15130F] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length))
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#15130F]/80 text-white hover:bg-[#15130F] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-5 sm:p-6 bg-white border-t border-[#EFE6D2]">
              <div>
                <p className="text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-[#876419]">
                  {activeItem.category}
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#1A1712]">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-[0.9rem] text-[#4D463A]">{activeItem.caption}</p>
              </div>
              <p className="text-[0.8rem] text-[#6E6555] tabular-nums shrink-0">
                {activeIndex + 1} / {items.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
