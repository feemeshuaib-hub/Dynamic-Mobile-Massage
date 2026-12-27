import {
  ArrowRight,
  CalendarCheck,
  HeartHandshake,
  Home,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  HOW_IT_WORKS_STEPS,
  WHY_CHOOSE_ITEMS,
} from '../config/business';

interface LocationsSectionProps {
  onSelectLocation: (locationName: string) => void;
}

const WHY_ICONS = [ShieldCheck, Sparkles, Home, CalendarCheck, HeartHandshake];

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28 border-b border-[#EFE6D2]">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-[0.8rem] font-semibold tracking-[0.18em] uppercase text-[#876419] mb-3">
              About Us
            </p>
            <h2 className="font-display text-[clamp(2.1rem,3.6vw,3.1rem)] font-semibold leading-[1.1] text-[#1A1712] [text-wrap:balance]">
              Your Comfort Is Our Priority.
            </h2>
            <div className="mt-6 h-[1px] w-16 bg-[#C79E43]" aria-hidden="true" />
          </div>

          <div className="lg:col-span-7 space-y-5 text-[1rem] leading-[1.78] text-[#4D463A]">
            <p>
              Dynamic Mobile Massage brings professional massage and personal care services
              directly to you, whether you are unwinding at home or resting in a hotel room. Every
              appointment is arranged around your schedule so you can enjoy calm, unhurried care
              without travelling through traffic or waiting in crowded rooms.
            </p>
            <p>
              Appointments are coordinated personally by the owner, working alongside a reliable
              professional team whenever needed. From thoughtful hygiene and preparation to
              respectful, personalised attention, our focus stays simple: dependable service,
              genuine comfort, and a deeply relaxing experience every time we visit.
            </p>

            <div className="pt-6 mt-6 border-t border-[#EFE6D2] grid grid-cols-2 lg:grid-cols-[0.85fr_0.95fr_1.45fr_1.05fr] gap-6 lg:gap-7">
              <div>
                <p className="font-display text-[1.5rem] font-semibold leading-tight text-[#1A1712]">
                  Home
                </p>
                <p className="mt-1 text-[0.8125rem] leading-snug text-[#6E6555]">
                  Private Residence Visits
                </p>
              </div>
              <div>
                <p className="font-display text-[1.5rem] font-semibold leading-tight text-[#1A1712]">
                  Hotel
                </p>
                <p className="mt-1 text-[0.8125rem] leading-snug text-[#6E6555]">
                  Discreet Hotel Visits
                </p>
              </div>
              <div>
                <p className="font-display text-[1.5rem] font-semibold leading-tight text-[#1A1712] sm:whitespace-nowrap">
                  Service Coverage
                </p>
                <p className="mt-1 text-[0.8125rem] leading-snug text-[#6E6555]">
                  Lagos · Abuja · Port Harcourt · Warri · Ibadan · Asaba
                </p>
              </div>
              <div>
                <p className="font-display text-[1.5rem] font-semibold leading-tight text-[#1A1712] tabular-nums">
                  24/7
                </p>
                <p className="mt-1 text-[0.8125rem] leading-snug text-[#6E6555]">
                  Available Around the Clock
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhyChooseSection() {
  return (
    <section id="why-us" className="bg-white py-20 lg:py-28 border-b border-[#EFE6D2]">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl mb-14">
          <p className="text-[0.8rem] font-semibold tracking-[0.18em] uppercase text-[#876419] mb-3">
            Why Choose Us
          </p>
          <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.12] text-[#1A1712]">
            Designed Around Privacy, Hygiene &amp; Calm
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E4D8BD]">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = WHY_ICONS[idx] || Sparkles;
            return (
              <div
                key={item.title}
                className="p-7 sm:p-8 border-r border-b border-[#E4D8BD] bg-white hover:bg-[#FCF9F0] transition-colors"
              >
                <Icon className="h-6 w-6 text-[#A67F24] mb-5" strokeWidth={1.6} aria-hidden="true" />
                <h3 className="font-display text-[1.55rem] font-semibold text-[#1A1712] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-[1.68] text-[#4D463A]">
                  {item.description}
                </p>
              </div>
            );
          })}

          {/* Architectural summary tile keeping 2x3 grid balanced */}
          <div className="p-7 sm:p-8 border-r border-b border-[#E4D8BD] bg-[#15130F] text-[#F5F0E5] flex flex-col justify-between">
            <div>
              <p className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-[#D9B96A]">
                Brand Promise
              </p>
              <p className="mt-4 font-display text-[1.7rem] italic leading-[1.35] text-white">
                &ldquo;{BUSINESS_CONFIG.tagline}&rdquo;
              </p>
            </div>
            <p className="mt-6 text-[0.85rem] text-[#C9C0B0]">
              {BUSINESS_CONFIG.operatingHours.hours} · {BUSINESS_CONFIG.operatingHours.days}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-[#FAF7F0] py-20 lg:py-24 border-b border-[#EFE6D2]">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl mb-14">
          <p className="text-[0.8rem] font-semibold tracking-[0.18em] uppercase text-[#876419] mb-3">
            How It Works
          </p>
          <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.12] text-[#1A1712]">
            Simple, Effortless Appointment Process
          </h2>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <li key={item.step} className="relative pt-6 border-t border-[#C79E43]">
              <span className="font-display text-[2.25rem] font-semibold text-[#A67F24] leading-none tabular-nums">
                {item.step}
              </span>
              <h3 className="mt-4 font-display text-[1.45rem] font-semibold text-[#1A1712] leading-snug">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[0.92rem] leading-[1.65] text-[#4D463A]">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function LocationsSection({ onSelectLocation }: LocationsSectionProps) {
  return (
    <section id="locations" className="bg-[#15130F] text-[#F5F0E5] py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-[0.8rem] font-semibold tracking-[0.18em] uppercase text-[#D9B96A] mb-3">
              Our Service Locations
            </p>
            <h2 className="font-display text-[clamp(2.1rem,3.6vw,3.1rem)] font-semibold leading-[1.12] text-white [text-wrap:balance]">
              Mobile Massage Services Across Multiple Cities
            </h2>
            <p className="mt-4 text-[0.98rem] leading-[1.7] text-[#C9C0B0]">
              We bring professional massage and personal care services directly to your home or
              hotel. Available for bookings in Lagos, Abuja, Port Harcourt, Warri, Ibadan, and
              Asaba. These are mobile service locations, not physical branches or offices for walk
              in visits.
            </p>
          </div>
          <p className="text-[0.85rem] text-[#EBD8A5] shrink-0">
            {BUSINESS_CONFIG.operatingHours.hours} · {BUSINESS_CONFIG.operatingHours.days}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BUSINESS_CONFIG.serviceLocations.map((location) => (
            <div
              key={location.name}
              className="flex flex-col justify-between rounded-sm border border-[#3C3323] bg-[#1C1913] p-6 sm:p-7 hover:border-[#C79E43] transition-colors"
            >
              <div>
                <div className="flex items-center gap-2 text-[#D9B96A] mb-4">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="text-[0.75rem] font-semibold uppercase tracking-[0.14em]">
                    Mobile Coverage
                  </span>
                </div>
                <h3 className="font-display text-[1.85rem] font-semibold text-white leading-tight">
                  {location.name}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-[1.65] text-[#C9C0B0]">
                  {location.summary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectLocation(location.name)}
                className="mt-7 pt-4 border-t border-[#2E271C] inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-[#EBD8A5] hover:text-white transition-colors cursor-pointer"
              >
                <span>Request in {location.name.replace(' State', '')}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#D9B96A]" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
