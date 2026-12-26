import { BUSINESS_CONFIG, SERVICES, buildWhatsAppUrl } from '../config/business';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  onSelectService: (serviceName: string) => void;
  onSelectLocation: (locationName: string) => void;
}

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Service Locations', href: '#locations' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Customer Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export function Footer({ onSelectService, onSelectLocation }: FooterProps) {
  const year = new Date().getFullYear();
  const quickWhatsApp = buildWhatsAppUrl(
    'Hello Dynamic Mobile Massage, I would like to inquire about booking an appointment.'
  );

  return (
    <footer className="bg-[#15130F] text-[#F5F0E5] border-t border-[#3A3122]">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#home" className="inline-flex items-center gap-3 group">
              <div className="h-12 w-[72px] shrink-0 overflow-hidden rounded-sm border border-[#B88E2F]/50 bg-[#1F1B14]">
                <ResilientImage
                  src={BUSINESS_CONFIG.heroImage}
                  alt="Dynamic Mobile Massage logo visual"
                  className="h-full w-full object-cover object-left"
                  containerClassName="h-full w-full"
                  fallbackTitle="DMM"
                />
              </div>
              <div>
                <p className="font-display text-2xl font-semibold leading-tight text-white group-hover:text-[#D9B96A] transition-colors">
                  {BUSINESS_CONFIG.name}
                </p>
                <p className="text-[0.8rem] italic font-display text-[#D9B96A]">
                  {BUSINESS_CONFIG.tagline}
                </p>
              </div>
            </a>

            <p className="max-w-sm text-[0.9rem] leading-relaxed text-[#C9C0B0]">
              Professional mobile massage and personal care services delivered directly to your
              home or hotel. Appointment-based visits across Lagos State, Abuja, Ogun State,
              and Ibadan.
            </p>

            <div className="pt-1 text-[0.85rem] text-[#C9C0B0]">
              <p className="font-medium text-[#EBD8A5]">Operating Hours</p>
              <p className="mt-1">
                {BUSINESS_CONFIG.operatingHours.hours} · {BUSINESS_CONFIG.operatingHours.days}
              </p>
            </div>
          </div>

          {/* Quick navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xl font-semibold text-white mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-[0.875rem] text-[#C9C0B0]">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-[#D9B96A] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xl font-semibold text-white mb-4">Our Services</h3>
            <ul className="space-y-2.5 text-[0.875rem] text-[#C9C0B0]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.name)}
                    className="text-left hover:text-[#D9B96A] transition-colors cursor-pointer"
                  >
                    {service.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations & contact */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="font-display text-xl font-semibold text-white mb-4">
                Service Locations
              </h3>
              <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-[0.875rem] text-[#C9C0B0]">
                {BUSINESS_CONFIG.serviceLocations.map((loc) => (
                  <li key={loc.name}>
                    <button
                      type="button"
                      onClick={() => onSelectLocation(loc.name)}
                      className="text-left hover:text-[#D9B96A] transition-colors cursor-pointer"
                    >
                      {loc.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#2E271C] pt-5 space-y-2 text-[0.85rem] text-[#C9C0B0]">
              <p>
                <span className="text-[#EBD8A5]">WhatsApp:</span>{' '}
                <a
                  href={quickWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D9B96A] underline underline-offset-4 decoration-[#D9B96A]/40 transition-colors"
                >
                  {BUSINESS_CONFIG.contact.whatsappDisplay}
                </a>
              </p>
              <p>
                <span className="text-[#EBD8A5]">Phone:</span>{' '}
                {BUSINESS_CONFIG.contact.phoneDisplay}
              </p>
              <p>
                <span className="text-[#EBD8A5]">Email:</span>{' '}
                {BUSINESS_CONFIG.contact.emailDisplay}
              </p>
            </div>

            <div className="space-y-1.5 text-[0.8rem] text-[#B3A896]">
              <p className="font-medium text-[#EBD8A5]">Social Media</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                {BUSINESS_CONFIG.contact.socialLinks.map((social) =>
                  social.url ? (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#D9B96A] transition-colors"
                    >
                      {social.label}
                    </a>
                  ) : (
                    <span key={social.label} title={social.handle}>
                      {social.label}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-7 border-t border-[#2E271C] flex flex-col sm:flex-row items-center justify-between gap-4 text-[0.8rem] text-[#A89D8B]">
          <p>
            &copy; {year} {BUSINESS_CONFIG.name}. All rights reserved.
          </p>
          <p>Mobile &amp; Appointment-Based Service · Home &amp; Hotel Visits Only</p>
        </div>
      </div>
    </footer>
  );
}
