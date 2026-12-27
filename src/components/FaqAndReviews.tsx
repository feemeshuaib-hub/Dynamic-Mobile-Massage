import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { CUSTOMER_REVIEWS, FAQ_ITEMS, buildWhatsAppUrl } from '../config/business';

export function ReviewsSection() {
  const reviewInviteUrl = buildWhatsAppUrl(
    'Hello Dynamic Mobile Massage, I would like to share feedback about my recent appointment.'
  );

  return (
    <section id="reviews" className="bg-[#FAF7F0] py-20 lg:py-28 border-b border-[#EFE6D2]">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-[0.8rem] font-semibold tracking-[0.18em] uppercase text-[#876419] mb-3">
              Customer Reviews
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.12] text-[#1A1712]">
              Client Feedback &amp; Experiences
            </h2>
            <p className="mt-4 text-[0.98rem] leading-[1.7] text-[#4D463A]">
              Read verified feedback shared directly by Dynamic Mobile Massage clients following
              their appointments.
            </p>
          </div>

          <a
            href={reviewInviteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#C79E43] bg-white px-5 py-3 text-[0.8rem] font-semibold uppercase tracking-[0.08em] text-[#1A1712] hover:bg-[#FCF9F0] transition-colors self-start md:self-auto whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4 text-[#A67F24]" aria-hidden="true" />
            <span>Share Your Experience</span>
          </a>
        </div>

        {CUSTOMER_REVIEWS.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
            {CUSTOMER_REVIEWS.map((review, index) => {
              const spanClass =
                CUSTOMER_REVIEWS.length === 5
                  ? index < 3
                    ? 'md:col-span-3 lg:col-span-2'
                    : index === 3
                      ? 'md:col-span-3 lg:col-span-3'
                      : 'md:col-span-6 lg:col-span-3'
                  : 'md:col-span-3 lg:col-span-2';

              return (
                <figure
                  key={review.id}
                  className={`flex flex-col justify-between bg-white border border-[#E4D8BD] rounded-sm p-7 sm:p-8 transition-shadow duration-200 hover:shadow-[0_16px_36px_-26px_rgba(92,68,17,0.3)] ${spanClass}`}
                >
                  <div>
                    <p className="text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-[#876419] mb-4">
                      {review.service}
                    </p>
                    <blockquote className="font-display text-[1.35rem] leading-[1.55] text-[#1A1712] italic">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="mt-6 pt-5 border-t border-[#F0E8D6] flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-[0.92rem] text-[#1A1712]">
                        {review.clientName}
                      </p>
                      <p className="text-[0.8rem] text-[#6E6555] mt-0.5">
                        Customer Review
                        {review.location ? (
                          <>
                            <span aria-hidden="true" className="mx-1.5 text-[#B88E2F]">·</span>
                            <span>{review.location}</span>
                          </>
                        ) : null}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {['Lagos', 'Abuja', 'Port Harcourt, Warri, Ibadan & Asaba'].map((area, index) => (
              <div
                key={area}
                className="flex flex-col justify-between bg-white border border-dashed border-[#D8C496] rounded-sm p-7 min-h-[220px]"
              >
                <div>
                  <p className="text-[0.78rem] font-semibold tracking-[0.14em] uppercase text-[#876419]">
                    Review Slot 0{index + 1}
                  </p>
                  <p className="mt-4 font-display text-[1.35rem] italic leading-[1.5] text-[#6E6555]">
                    Reserved for verified feedback from a real client appointment.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#F2E9D5] text-[0.8rem] text-[#6E6555]">
                  <span>Genuine client testimonial pending</span>
                  <span aria-hidden="true" className="mx-1.5 text-[#B88E2F]">·</span>
                  <span>{area}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section id="faq" className="bg-white py-20 lg:py-28 border-b border-[#EFE6D2]">
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl mb-12">
          <p className="text-[0.8rem] font-semibold tracking-[0.18em] uppercase text-[#876419] mb-3">
            Frequently Asked Questions
          </p>
          <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.12] text-[#1A1712]">
            Everything to Know Before Your Visit
          </h2>
        </div>

        <div className="divide-y divide-[#E4D8BD] border-t border-b border-[#E4D8BD]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-6 py-5 sm:py-6 text-left cursor-pointer group"
                >
                  <span className="font-display text-[1.35rem] sm:text-[1.5rem] font-semibold text-[#1A1712] group-hover:text-[#876419] transition-colors">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 text-[#A67F24] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="pb-6 pr-8 text-[0.96rem] leading-[1.7] text-[#4D463A]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
