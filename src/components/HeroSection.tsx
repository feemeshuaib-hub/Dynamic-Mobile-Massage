import { ArrowRight } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#FCF9F0] via-white to-white border-b border-[#EFE6D2]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12 xl:gap-14">
          {/* Editorial Headline & CTAs */}
          <div className="order-2 lg:order-1 lg:col-span-5 animate-reveal">
            <p className="text-[0.8rem] font-semibold tracking-[0.18em] uppercase text-[#876419] mb-4">
              Home &amp; Hotel Mobile Service
            </p>

            <h1 className="font-display text-[clamp(2.6rem,4.5vw,4rem)] font-semibold leading-[1.06] tracking-[-0.015em] text-[#1A1712] [text-wrap:balance]">
              Relax. Rejuvenate. Feel Renewed.
            </h1>

            <div className="my-6 h-[1px] w-16 bg-[#C79E43]" aria-hidden="true" />

            <p className="max-w-[46ch] text-[1rem] sm:text-[1.0625rem] leading-[1.7] text-[#4D463A]">
              Experience professional massage and personal care services in the comfort of your
              home or hotel. Your comfort, relaxation, and satisfaction are our priority.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2 rounded-sm px-7 py-3.5 text-[0.8125rem] font-semibold tracking-[0.08em] uppercase whitespace-nowrap gold-cta cursor-pointer"
              >
                <span>Book an Appointment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-sm border border-[#C79E43] bg-white px-6 py-3.5 text-[0.8125rem] font-semibold tracking-[0.08em] uppercase text-[#1A1712] whitespace-nowrap hover:bg-[#FAF7F0] hover:border-[#876419] transition-colors"
              >
                Explore Our Services
              </a>
            </div>

            <div className="mt-9 pt-6 border-t border-[#EFE6D2] space-y-2 text-[0.875rem] text-[#6E6555]">
              <p className="font-medium text-[#1A1712]">
                <span className="text-[#876419]">Service Areas:</span>{' '}
                Lagos <span aria-hidden="true" className="text-[#B88E2F] mx-1.5">·</span>{' '}
                Abuja <span aria-hidden="true" className="text-[#B88E2F] mx-1.5">·</span>{' '}
                Port Harcourt <span aria-hidden="true" className="text-[#B88E2F] mx-1.5">·</span>{' '}
                Warri <span aria-hidden="true" className="text-[#B88E2F] mx-1.5">·</span>{' '}
                Ibadan <span aria-hidden="true" className="text-[#B88E2F] mx-1.5">·</span>{' '}
                Asaba
              </p>
              <p className="font-semibold text-[#1A1712]">
                <span className="text-[#876419]">Availability:</span>{' '}
                Open 24 Hours <span aria-hidden="true" className="text-[#B88E2F] mx-1.5">·</span>{' '}
                7 Days a Week
              </p>
            </div>
          </div>

          {/* Primary Provided Hero Artwork — Preserved Uncropped & Unobstructed */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="rounded-sm bg-white p-2 sm:p-3 border border-[#DFCBA0] shadow-[0_24px_55px_-28px_rgba(92,68,17,0.32)]">
              <div className="border border-[#EFE6D2] overflow-hidden bg-[#FCF9F0]">
                <ResilientImage
                  src={BUSINESS_CONFIG.heroImage}
                  srcSet={BUSINESS_CONFIG.heroImageSrcSet}
                  sizes={BUSINESS_CONFIG.heroImageSizes}
                  width={BUSINESS_CONFIG.heroImageWidth}
                  height={BUSINESS_CONFIG.heroImageHeight}
                  alt={BUSINESS_CONFIG.heroImageAlt}
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  className="w-full h-auto block object-contain"
                  containerClassName="w-full aspect-[3/2] bg-[#FCF9F0]"
                  fallbackTitle={BUSINESS_CONFIG.name}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
