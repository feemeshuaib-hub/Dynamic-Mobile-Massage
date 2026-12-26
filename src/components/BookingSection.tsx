import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, MessageCircle } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  SERVICES,
  TIME_SLOTS,
  buildWhatsAppUrl,
  isWhatsAppConfigured,
} from '../config/business';

interface BookingSectionProps {
  preselectedService: string | null;
  preselectedLocation: string | null;
  selectionVersion: number;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  services?: string;
  location?: string;
  date?: string;
  time?: string;
}

export function BookingSection({
  preselectedService,
  preselectedLocation,
  selectionVersion,
}: BookingSectionProps) {
  const todayStr = new Date().toISOString().split('T')[0];

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>(['All Kinds of Massage']);
  const [location, setLocation] = useState<string>(BUSINESS_CONFIG.serviceLocations[0].name);
  const [appointmentType, setAppointmentType] = useState<'Home' | 'Hotel'>('Home');
  const [date, setDate] = useState(todayStr);
  const [time, setTime] = useState('2:00 PM');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setSelectedServices((prev) =>
        prev.includes(preselectedService) ? prev : [...prev, preselectedService]
      );
    }
    if (preselectedLocation) {
      setLocation(preselectedLocation);
    }
  }, [preselectedService, preselectedLocation, selectionVersion]);

  const toggleService = (serviceName: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceName)
        ? prev.filter((item) => item !== serviceName)
        : [...prev, serviceName]
    );
    setErrors((prev) => ({ ...prev, services: undefined }));
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (selectedServices.length === 0) {
      next.services = 'Please select at least one service.';
    }
    if (!location) {
      next.location = 'Please choose your preferred location.';
    }
    if (!date) {
      next.date = 'Please select a preferred appointment date.';
    }
    if (!time) {
      next.time = 'Please choose a preferred appointment time.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedSummary(null);
      return;
    }

    setErrors({});
    const formattedDate = new Date(`${date}T12:00:00`).toLocaleDateString('en-NG', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const summary = [
      `Hello ${BUSINESS_CONFIG.name},`,
      '',
      'I would like to request an appointment with the details below:',
      '',
      `Name: ${fullName.trim()}`,
      `Phone: ${phone.trim()}`,
      `Service(s): ${selectedServices.join(', ')}`,
      `Location: ${location}`,
      `Appointment Type: ${appointmentType} Appointment`,
      `Preferred Date: ${formattedDate}`,
      `Preferred Time: ${time}`,
      message.trim() ? `Additional Message: ${message.trim()}` : '',
      '',
      'Please confirm availability. Thank you.',
    ]
      .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
      .join('\n');

    setPreparedSummary(summary);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const whatsappConfigured = isWhatsAppConfigured();
  const whatsappLink = preparedSummary ? buildWhatsAppUrl(preparedSummary) : '';

  return (
    <section
      id="booking"
      className="bg-gradient-to-b from-[#FAF7F0] to-white py-20 lg:py-28 border-b border-[#EFE6D2]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-start">
          {/* Editorial lead column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-[0.8rem] font-semibold tracking-[0.18em] uppercase text-[#876419] mb-3">
                Appointment Request
              </p>
              <h2 className="font-display text-[clamp(2.2rem,3.6vw,3.2rem)] font-semibold leading-[1.1] text-[#1A1712] [text-wrap:balance]">
                Your Relaxation Starts Here.
              </h2>
              <div className="my-5 h-[1px] w-16 bg-[#C79E43]" aria-hidden="true" />
              <p className="text-[0.98rem] leading-[1.7] text-[#4D463A]">
                Complete the form to prepare a formatted WhatsApp booking request. You can select
                more than one service for your home or hotel visit.
              </p>
            </div>

            <div className="border-t border-[#E4D8BD] pt-6 space-y-4 text-[0.9rem] text-[#4D463A]">
              <div>
                <p className="font-semibold text-[#1A1712]">Operating Hours</p>
                <p className="mt-0.5 text-[#6E6555]">
                  {BUSINESS_CONFIG.operatingHours.hours} · {BUSINESS_CONFIG.operatingHours.days}
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#1A1712]">Mobile Service Areas</p>
                <p className="mt-0.5 text-[#6E6555]">
                  Lagos State · Abuja · Ogun State · Ibadan
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#1A1712]">Direct WhatsApp Booking</p>
                <p className="mt-0.5 text-[#6E6555]">
                  {BUSINESS_CONFIG.contact.whatsappDisplay}
                </p>
              </div>
            </div>

            {!whatsappConfigured && (
              <p className="text-[0.82rem] leading-relaxed text-[#6E6555] bg-[#FCF9F0] border border-[#E4D8BD] rounded-sm p-4">
                Owner setup note: Update <span className="font-semibold text-[#1A1712]">whatsappNumber</span> in{' '}
                <code className="text-[#876419]">src/config/business.ts</code> to route bookings
                straight to your live WhatsApp line. Until then, the form still generates a complete
                ready-to-send message.
              </p>
            )}
          </div>

          {/* Interactive Booking Form */}
          <div className="lg:col-span-7 bg-white border border-[#E4D8BD] rounded-sm p-6 sm:p-8 lg:p-10 shadow-[0_22px_50px_-34px_rgba(92,68,17,0.3)]">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-[0.82rem] font-semibold text-[#1A1712] mb-2"
                  >
                    Full Name <span className="text-[#A67F24]">*</span>
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder="Your full name"
                    className="w-full rounded-sm border border-[#DFCBA0] bg-[#FCFBF8] px-4 py-3 text-[0.9375rem] text-[#1A1712] placeholder:text-[#8E8474] focus:border-[#A67F24] focus:bg-white transition-colors"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-[0.8rem] text-[#874319]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-[0.82rem] font-semibold text-[#1A1712] mb-2"
                  >
                    Phone Number <span className="text-[#A67F24]">*</span>
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="Your phone or WhatsApp number"
                    className="w-full rounded-sm border border-[#DFCBA0] bg-[#FCFBF8] px-4 py-3 text-[0.9375rem] text-[#1A1712] placeholder:text-[#8E8474] focus:border-[#A67F24] focus:bg-white transition-colors"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-[0.8rem] text-[#874319]">{errors.phone}</p>
                  )}
                </div>
              </div>

              {/* Multi-service selector */}
              <fieldset>
                <legend className="text-[0.82rem] font-semibold text-[#1A1712] mb-2.5">
                  Preferred Service(s) <span className="text-[#A67F24]">*</span>{' '}
                  <span className="font-normal text-[#6E6555]">(Select one or more)</span>
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SERVICES.map((service) => {
                    const checked = selectedServices.includes(service.name);
                    return (
                      <label
                        key={service.id}
                        className={`flex items-center gap-3 rounded-sm border px-3.5 py-2.5 text-[0.875rem] cursor-pointer transition-colors ${
                          checked
                            ? 'border-[#B88E2F] bg-[#FCF9F0] text-[#1A1712] font-medium'
                            : 'border-[#E8DEC8] bg-white text-[#4D463A] hover:border-[#C79E43]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleService(service.name)}
                          className="h-4 w-4 accent-[#9B741E] shrink-0"
                        />
                        <span>{service.name}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.services && (
                  <p className="mt-1.5 text-[0.8rem] text-[#874319]">{errors.services}</p>
                )}
              </fieldset>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="booking-location"
                    className="block text-[0.82rem] font-semibold text-[#1A1712] mb-2"
                  >
                    Preferred Location <span className="text-[#A67F24]">*</span>
                  </label>
                  <select
                    id="booking-location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full rounded-sm border border-[#DFCBA0] bg-[#FCFBF8] px-4 py-3 text-[0.9375rem] text-[#1A1712] focus:border-[#A67F24] focus:bg-white transition-colors"
                  >
                    {BUSINESS_CONFIG.serviceLocations.map((loc) => (
                      <option key={loc.name} value={loc.name}>
                        {loc.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-[0.82rem] font-semibold text-[#1A1712] mb-2">
                    Appointment Type <span className="text-[#A67F24]">*</span>
                  </span>
                  <div className="grid grid-cols-2 gap-1 rounded-sm border border-[#DFCBA0] bg-[#FAF7F0] p-1">
                    {(['Home', 'Hotel'] as const).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setAppointmentType(type)}
                        className={`py-2 text-[0.85rem] font-semibold rounded-sm transition-colors cursor-pointer ${
                          appointmentType === type
                            ? 'bg-[#1A1712] text-[#F5E9C8]'
                            : 'text-[#4D463A] hover:text-[#1A1712]'
                        }`}
                      >
                        {type} Visit
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-[0.82rem] font-semibold text-[#1A1712] mb-2"
                  >
                    Preferred Date <span className="text-[#A67F24]">*</span>
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={todayStr}
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      setErrors((prev) => ({ ...prev, date: undefined }));
                    }}
                    className="w-full rounded-sm border border-[#DFCBA0] bg-[#FCFBF8] px-4 py-3 text-[0.9375rem] text-[#1A1712] tabular-nums focus:border-[#A67F24] focus:bg-white transition-colors"
                  />
                  {errors.date && (
                    <p className="mt-1.5 text-[0.8rem] text-[#874319]">{errors.date}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-time"
                    className="block text-[0.82rem] font-semibold text-[#1A1712] mb-2"
                  >
                    Preferred Time <span className="text-[#A67F24]">*</span>
                  </label>
                  <select
                    id="booking-time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full rounded-sm border border-[#DFCBA0] bg-[#FCFBF8] px-4 py-3 text-[0.9375rem] text-[#1A1712] tabular-nums focus:border-[#A67F24] focus:bg-white transition-colors"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-message"
                  className="block text-[0.82rem] font-semibold text-[#1A1712] mb-2"
                >
                  Additional Message <span className="font-normal text-[#6E6555]">(Optional)</span>
                </label>
                <textarea
                  id="booking-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your area, hotel name, or any personal comfort preferences..."
                  className="w-full rounded-sm border border-[#DFCBA0] bg-[#FCFBF8] px-4 py-3 text-[0.9375rem] text-[#1A1712] placeholder:text-[#8E8474] focus:border-[#A67F24] focus:bg-white transition-colors resize-y"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 rounded-sm px-7 py-4 text-[0.85rem] font-semibold tracking-[0.09em] uppercase gold-cta cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Prepare WhatsApp Appointment Request</span>
              </button>
            </form>

            {/* Prepared WhatsApp message preview & direct send */}
            {preparedSummary && (
              <div
                aria-live="polite"
                className="mt-8 rounded-sm border border-[#C79E43] bg-[#FCF9F0] p-5 sm:p-6 space-y-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-[#876419]">
                      Ready to Send
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#1A1712]">
                      Your Appointment Message
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[#C79E43] bg-white px-3.5 py-2 text-[0.78rem] font-semibold text-[#1A1712] hover:bg-[#F3EEE2] transition-colors shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#876419]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#876419]" />
                        <span>Copy Text</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="whitespace-pre-wrap font-sans text-[0.875rem] leading-relaxed text-[#383228] bg-white border border-[#E8DEC8] rounded-sm p-4">
                  {preparedSummary}
                </pre>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#15130F] px-6 py-3.5 text-[0.8125rem] font-semibold tracking-[0.08em] uppercase text-[#F5E9C8] border border-[#C79E43] hover:bg-[#2A2318] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D9B96A]" aria-hidden="true" />
                    <span>Open &amp; Send on WhatsApp</span>
                  </a>
                  <span className="text-[0.8rem] text-[#6E6555]">
                    {whatsappConfigured
                      ? 'Opens directly with Dynamic Mobile Massage on WhatsApp.'
                      : 'Opens WhatsApp with your formatted appointment text ready to send.'}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
