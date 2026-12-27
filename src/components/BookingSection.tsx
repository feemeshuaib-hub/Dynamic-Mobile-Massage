import { ArrowRight, MessageCircle, ShieldAlert } from 'lucide-react';
import { BOOKING_CONFIG, BUSINESS_CONFIG } from '../config/business';

interface BookingSectionProps {
  onOpenBookingPage: () => void;
}

export function BookingSection({ onOpenBookingPage }: BookingSectionProps) {
  return (
    <section
      id="booking"
      className="bg-gradient-to-b from-[#FAF7F0] to-white py-20 lg:py-28 border-b border-[#EFE6D2]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="rounded-sm border border-[#DFCBA0] bg-white p-7 sm:p-10 lg:p-14 shadow-[0_24px_55px_-34px_rgba(92,68,17,0.3)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-[0.8rem] font-semibold tracking-[0.18em] uppercase text-[#876419]">
                Appointment Booking
              </p>
              <h2 className="font-display text-[clamp(2.2rem,3.6vw,3.2rem)] font-semibold leading-[1.08] text-[#1A1712] [text-wrap:balance]">
                Reserve Your Moment of Relaxation
              </h2>
              <div className="h-[1px] w-16 bg-[#C79E43]" aria-hidden="true" />
              <p className="max-w-2xl text-[0.98rem] sm:text-[1.03rem] leading-[1.72] text-[#4D463A]">
                Book professional massage and personal care services at your home or hotel using
                our dedicated booking page. Choose your treatment, preferred duration, city, date,
                and time in minutes.
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={onOpenBookingPage}
                  className="inline-flex items-center justify-center gap-2.5 rounded-sm px-7 py-4 text-[0.82rem] font-semibold uppercase tracking-[0.09em] gold-cta cursor-pointer"
                >
                  <span>Proceed to Booking Page</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={`https://wa.me/${BUSINESS_CONFIG.contact.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#C79E43] bg-white px-6 py-4 text-[0.82rem] font-semibold uppercase tracking-[0.08em] text-[#1A1712] hover:bg-[#FAF7F0] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#A67F24]" aria-hidden="true" />
                  <span>Book via WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-sm border border-[#E4D8BD] bg-[#FCF9F0] p-6 sm:p-7 space-y-4">
              <div>
                <p className="text-[0.76rem] font-semibold uppercase tracking-[0.16em] text-[#876419]">
                  Before You Book
                </p>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-[#3D372D]">
                  A <span className="font-semibold text-[#1A1712] tabular-nums">{BOOKING_CONFIG.deposit.formatted} deposit</span>{' '}
                  is required before a therapist is dispatched to your location.
                </p>
              </div>

              <div className="border-t border-[#E4D8BD] pt-4 flex items-start gap-2.5 text-[0.88rem] leading-relaxed text-[#4D463A]">
                <ShieldAlert className="h-4 w-4 text-[#A67F24] mt-0.5 shrink-0" aria-hidden="true" />
                <p>
                  Late night bookings attract an additional{' '}
                  <span className="font-semibold text-[#1A1712] tabular-nums">
                    {BOOKING_CONFIG.lateNightFee.formatted}
                  </span>{' '}
                  fee.
                </p>
              </div>

              <div className="border-t border-[#E4D8BD] pt-4 text-[0.85rem] text-[#6E6555] space-y-1">
                <p className="font-semibold text-[#1A1712]">Service Locations</p>
                <p>Lagos · Abuja · Port Harcourt · Warri · Ibadan · Asaba</p>
              </div>

              <div className="border-t border-[#E4D8BD] pt-4 text-[0.85rem] text-[#6E6555]">
                <p className="font-semibold text-[#1A1712]">Availability</p>
                <p>{BUSINESS_CONFIG.operatingHours.hours} · {BUSINESS_CONFIG.operatingHours.days}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
