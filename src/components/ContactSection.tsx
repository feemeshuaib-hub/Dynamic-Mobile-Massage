import { useState, type FormEvent } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/business';

export function ContactSection() {
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sentMessage, setSentMessage] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !contactInfo.trim() || !body.trim()) {
      setError('Please complete your name, phone number, and message.');
      return;
    }
    setError(null);
    const composed = [
      `Hello ${BUSINESS_CONFIG.name},`,
      '',
      `Inquiry from: ${name.trim()}`,
      `Contact: ${contactInfo.trim()}`,
      subject.trim() ? `Subject: ${subject.trim()}` : '',
      '',
      body.trim(),
    ]
      .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
      .join('\n');

    setSentMessage(composed);
  };

  const quickWhatsAppHref = buildWhatsAppUrl(
    'Hello Dynamic Mobile Massage, I would like to make an inquiry.'
  );

  return (
    <section id="contact" className="bg-[#FAF7F0] py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-start">
          {/* Business contact details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-[0.8rem] font-semibold tracking-[0.18em] uppercase text-[#876419] mb-3">
                Contact Us
              </p>
              <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.12] text-[#1A1712]">
                Arrange Your Visit Directly
              </h2>
              <p className="mt-4 text-[0.98rem] leading-[1.7] text-[#4D463A]">
                We are a mobile business operating strictly by appointment, visiting clients in
                their homes and hotels. Reach out to check availability or arrange more than one
                service.
              </p>
            </div>

            <dl className="divide-y divide-[#E4D8BD] border-t border-b border-[#E4D8BD]">
              <div className="flex items-start gap-4 py-4">
                <MessageCircle className="h-5 w-5 text-[#A67F24] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-[0.82rem] font-semibold text-[#1A1712]">WhatsApp Booking</dt>
                  <dd className="mt-0.5 text-[0.92rem] text-[#4D463A]">
                    <a
                      href={quickWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 decoration-[#C79E43] hover:text-[#876419] transition-colors"
                    >
                      {BUSINESS_CONFIG.contact.whatsappDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-4">
                <Phone className="h-5 w-5 text-[#A67F24] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-[0.82rem] font-semibold text-[#1A1712]">Phone Contact</dt>
                  <dd className="mt-0.5 text-[0.92rem] text-[#4D463A]">
                    <a
                      href={BUSINESS_CONFIG.contact.phoneHref}
                      className="underline underline-offset-4 decoration-[#C79E43] hover:text-[#876419] transition-colors tabular-nums"
                    >
                      {BUSINESS_CONFIG.contact.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-4">
                <Mail className="h-5 w-5 text-[#A67F24] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-[0.82rem] font-semibold text-[#1A1712]">Email</dt>
                  <dd className="mt-0.5 text-[0.92rem] text-[#4D463A]">
                    <a
                      href={BUSINESS_CONFIG.contact.emailHref}
                      className="underline underline-offset-4 decoration-[#C79E43] hover:text-[#876419] transition-colors break-all"
                    >
                      {BUSINESS_CONFIG.contact.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-4">
                <MapPin className="h-5 w-5 text-[#A67F24] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-[0.82rem] font-semibold text-[#1A1712]">Service Locations</dt>
                  <dd className="mt-0.5 text-[0.92rem] text-[#4D463A]">
                    Lagos · Abuja · Port Harcourt · Warri · Ibadan · Asaba (Home &amp; Hotel Appointments)
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-4">
                <Clock className="h-5 w-5 text-[#A67F24] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-[0.82rem] font-semibold text-[#1A1712]">Operating Hours</dt>
                  <dd className="mt-0.5 text-[0.92rem] text-[#4D463A]">
                    {BUSINESS_CONFIG.operatingHours.hours} · {BUSINESS_CONFIG.operatingHours.days}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Quick Inquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#E4D8BD] rounded-sm p-6 sm:p-8 lg:p-10">
            <h3 className="font-display text-[1.9rem] font-semibold text-[#1A1712] mb-2">
              Send a Quick Message
            </h3>
            <p className="text-[0.9rem] text-[#6E6555] mb-6">
              Have a question about locations, group visits, or scheduling? Leave your message
              below and forward it cleanly through WhatsApp.
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[0.82rem] font-semibold text-[#1A1712] mb-2"
                  >
                    Your Name <span className="text-[#A67F24]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-sm border border-[#DFCBA0] bg-[#FCFBF8] px-4 py-3 text-[0.9375rem] text-[#1A1712] placeholder:text-[#8E8474] focus:border-[#A67F24] focus:bg-white transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-info"
                    className="block text-[0.82rem] font-semibold text-[#1A1712] mb-2"
                  >
                    Phone Number <span className="text-[#A67F24]">*</span>
                  </label>
                  <input
                    id="contact-info"
                    type="tel"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="Your phone or WhatsApp number"
                    className="w-full rounded-sm border border-[#DFCBA0] bg-[#FCFBF8] px-4 py-3 text-[0.9375rem] text-[#1A1712] placeholder:text-[#8E8474] focus:border-[#A67F24] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[0.82rem] font-semibold text-[#1A1712] mb-2"
                >
                  Subject <span className="font-normal text-[#6E6555]">(Optional)</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g., Hotel appointment inquiry in Abuja"
                  className="w-full rounded-sm border border-[#DFCBA0] bg-[#FCFBF8] px-4 py-3 text-[0.9375rem] text-[#1A1712] placeholder:text-[#8E8474] focus:border-[#A67F24] focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-body"
                  className="block text-[0.82rem] font-semibold text-[#1A1712] mb-2"
                >
                  Message <span className="text-[#A67F24]">*</span>
                </label>
                <textarea
                  id="contact-body"
                  rows={4}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Write your question or inquiry here..."
                  className="w-full rounded-sm border border-[#DFCBA0] bg-[#FCFBF8] px-4 py-3 text-[0.9375rem] text-[#1A1712] placeholder:text-[#8E8474] focus:border-[#A67F24] focus:bg-white transition-colors resize-y"
                />
              </div>

              {error && <p className="text-[0.84rem] text-[#874319]">{error}</p>}

              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-sm px-7 py-3.5 text-[0.8125rem] font-semibold uppercase tracking-[0.09em] gold-cta cursor-pointer"
              >
                Prepare Inquiry Message
              </button>
            </form>

            {sentMessage && (
              <div
                aria-live="polite"
                className="mt-6 rounded-sm border border-[#C79E43] bg-[#FCF9F0] p-5 space-y-3"
              >
                <p className="text-[0.85rem] font-semibold text-[#1A1712]">
                  Your inquiry is ready to send via WhatsApp.
                </p>
                <a
                  href={buildWhatsAppUrl(sentMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#15130F] px-5 py-3 text-[0.8rem] font-semibold uppercase tracking-[0.08em] text-[#F5E9C8] border border-[#C79E43] hover:bg-[#2A2318] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#D9B96A]" aria-hidden="true" />
                  <span>Send Message on WhatsApp</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
