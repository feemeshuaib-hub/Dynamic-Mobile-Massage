import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  CalendarDays,
  Check,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  ShieldAlert,
} from 'lucide-react';
import {
  BOOKING_CONFIG,
  BOOKING_TREATMENTS,
  BUSINESS_CONFIG,
  TIME_SLOTS,
  buildWhatsAppUrl,
  formatNaira,
  getDefaultDurationForTreatment,
  isLateNightTime,
} from '../config/business';

interface BookingPageProps {
  preselectedService: string | null;
  preselectedLocation: string | null;
  selectionVersion: number;
  onBackHome: () => void;
}

interface BookingFormErrors {
  treatment?: string;
  duration?: string;
  city?: string;
  date?: string;
  time?: string;
  fullName?: string;
  phone?: string;
  address?: string;
}

interface SubmittedBooking {
  reference: string;
  submittedAt: string;
  status: 'Pending Confirmation';
  treatment: string;
  additionalTreatments: string[];
  duration: string;
  city: string;
  appointmentType: 'Home' | 'Hotel';
  dateFormatted: string;
  rawDate: string;
  time: string;
  fullName: string;
  phone: string;
  address: string;
  notes: string;
  depositAmount: number;
  lateNightApplied: boolean;
  lateNightAmount: number;
  totalBeforeDispatch: number;
  summaryText: string;
}

const STORAGE_KEY = 'dmm_booking_requests';

function generateReference(): string {
  const now = new Date();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  return `DMM-${mm}${dd}-${rand}`;
}

export function BookingPage({
  preselectedService,
  preselectedLocation,
  selectionVersion,
  onBackHome,
}: BookingPageProps) {
  const todayStr = new Date().toISOString().split('T')[0];

  const [treatment, setTreatment] = useState<string>(BOOKING_TREATMENTS[0].name);
  const [additionalTreatments, setAdditionalTreatments] = useState<string[]>([]);
  const [duration, setDuration] = useState<string>(
    BOOKING_TREATMENTS[0].defaultDuration ?? '60 Minutes'
  );
  const [city, setCity] = useState<string>(BUSINESS_CONFIG.serviceLocations[0].name);
  const [appointmentType, setAppointmentType] = useState<'Home' | 'Hotel'>('Home');
  const [date, setDate] = useState<string>(todayStr);
  const [time, setTime] = useState<string>('2:00 PM');

  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  const [manualLateNight, setManualLateNight] = useState<boolean>(false);
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedBooking | null>(null);
  const [copiedAccount, setCopiedAccount] = useState<boolean>(false);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);
  const [showAddOns, setShowAddOns] = useState<boolean>(false);

  const detectedLateNight = isLateNightTime(time);
  const lateNightApplied =
    detectedLateNight !== null ? detectedLateNight : manualLateNight;

  const depositAmount = BOOKING_CONFIG.deposit.amountNaira;
  const lateNightAmount = lateNightApplied ? BOOKING_CONFIG.lateNightFee.amountNaira : 0;
  const totalBeforeDispatch = depositAmount + lateNightAmount;

  useEffect(() => {
    if (preselectedService) {
      setTreatment(preselectedService);
      const defaultDur = getDefaultDurationForTreatment(preselectedService);
      if (defaultDur) {
        setDuration(defaultDur);
      }
      setAdditionalTreatments((prev) => prev.filter((item) => item !== preselectedService));
      setSubmitted(null);
    }
    if (preselectedLocation) {
      setCity(preselectedLocation);
      setSubmitted(null);
    }
  }, [preselectedService, preselectedLocation, selectionVersion]);

  const toggleAdditional = (serviceName: string) => {
    setAdditionalTreatments((prev) =>
      prev.includes(serviceName)
        ? prev.filter((item) => item !== serviceName)
        : [...prev, serviceName]
    );
  };

  const handleCopyText = async (text: string, type: 'account' | 'summary') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'account') {
        setCopiedAccount(true);
        window.setTimeout(() => setCopiedAccount(false), 2400);
      } else {
        setCopiedSummary(true);
        window.setTimeout(() => setCopiedSummary(false), 2400);
      }
    } catch {
      if (type === 'account') setCopiedAccount(false);
      else setCopiedSummary(false);
    }
  };

  const validate = (): BookingFormErrors => {
    const next: BookingFormErrors = {};
    if (!treatment) next.treatment = 'Please select your preferred treatment.';
    if (!duration) next.duration = 'Please choose a treatment duration.';
    if (!city) next.city = 'Please choose your city or region.';
    if (!date) next.date = 'Please select a preferred appointment date.';
    if (!time) next.time = 'Please choose a preferred appointment time.';
    if (!fullName.trim()) next.fullName = 'Please enter your full name.';
    if (phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (address.trim().length < 5) {
      next.address = 'Please enter the full address for the appointment.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = document.querySelector('[data-error="true"]');
      if (firstErrorField instanceof HTMLElement) {
        firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setErrors({});
    const reference = generateReference();
    const dateFormatted = new Date(`${date}T12:00:00`).toLocaleDateString('en-NG', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const allTreatments = [treatment, ...additionalTreatments];
    const summaryText = [
      `Hello ${BUSINESS_CONFIG.name},`,
      '',
      `New Booking Request (${reference})`,
      'Status: Pending Confirmation (Awaiting Deposit Proof)',
      '',
      `Treatment(s): ${allTreatments.join(', ')}`,
      `Duration: ${duration}`,
      `City/Region: ${city}`,
      `Appointment Type: ${appointmentType} Visit`,
      `Preferred Date: ${dateFormatted}`,
      `Preferred Time: ${time}`,
      '',
      `Full Name: ${fullName.trim()}`,
      `Phone/WhatsApp: ${phone.trim()}`,
      `Appointment Address: ${address.trim()}`,
      notes.trim() ? `Additional Notes: ${notes.trim()}` : '',
      '',
      `Appointment Deposit: ${formatNaira(depositAmount)}`,
      lateNightApplied
        ? `Late Night Booking Fee: ${formatNaira(lateNightAmount)}`
        : 'Late Night Booking Fee: Not marked as late night (please confirm applicable hours if unsure)',
      `Total Due Before Dispatch: ${formatNaira(totalBeforeDispatch)}`,
      '',
      `Deposit Account: ${BOOKING_CONFIG.deposit.accountName} | ${BOOKING_CONFIG.deposit.bank} | ${BOOKING_CONFIG.deposit.accountNumber}`,
      'I will attach my proof of payment / transfer confirmation for verification.',
    ]
      .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
      .join('\n');

    const record: SubmittedBooking = {
      reference,
      submittedAt: new Date().toISOString(),
      status: 'Pending Confirmation',
      treatment,
      additionalTreatments,
      duration,
      city,
      appointmentType,
      dateFormatted,
      rawDate: date,
      time,
      fullName: fullName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      notes: notes.trim(),
      depositAmount,
      lateNightApplied,
      lateNightAmount,
      totalBeforeDispatch,
      summaryText,
    };

    try {
      const existingRaw = window.localStorage.getItem(STORAGE_KEY);
      const existing = existingRaw ? (JSON.parse(existingRaw) as SubmittedBooking[]) : [];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 10)));
    } catch {
      // Ignore storage quota or private-mode errors
    }

    setSubmitted(record);
    setCopiedSummary(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatDatePreview = (rawDate: string) => {
    if (!rawDate) return 'Select date';
    return new Date(`${rawDate}T12:00:00`).toLocaleDateString('en-NG', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const addOnOptions = BOOKING_TREATMENTS.filter((service) => service.name !== treatment);
  const selectedStandardDuration = getDefaultDurationForTreatment(treatment);

  return (
    <div className="min-h-[80vh] bg-gradient-to-b from-[#FCF9F0] via-white to-[#FAF7F0] pb-20 lg:pb-28">
      {/* Page Top Header */}
      <div className="border-b border-[#EFE6D2] bg-white">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-10 sm:py-14">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-[0.82rem] font-semibold uppercase tracking-[0.1em] text-[#876419] hover:text-[#1A1712] transition-colors cursor-pointer mb-6"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Website</span>
          </button>

          <p className="text-[0.8rem] font-semibold tracking-[0.18em] uppercase text-[#876419] mb-3">
            Appointment Booking
          </p>
          <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.6rem)] font-semibold leading-[1.08] text-[#1A1712] [text-wrap:balance]">
            Reserve Your Moment of Relaxation
          </h1>
          <div className="my-5 h-[1px] w-16 bg-[#C79E43]" aria-hidden="true" />
          <p className="max-w-2xl text-[1rem] sm:text-[1.05rem] leading-[1.7] text-[#4D463A]">
            We bring professional massage and personal care services directly to your home or
            hotel. Available for bookings in Lagos, Abuja, Port Harcourt, Warri, Ibadan, and
            Asaba. Open 24 hours, Monday to Sunday.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 pt-10 lg:pt-12">
        {submitted ? (
          /* Booking Request Confirmation & Pending Payment Stage */
          <div className="mx-auto max-w-4xl space-y-8 animate-reveal">
            <div className="rounded-sm border border-[#C79E43] bg-white p-6 sm:p-8 lg:p-10 shadow-[0_24px_55px_-34px_rgba(92,68,17,0.3)]">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[#EFE6D2]">
                <div>
                  <p className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-[#876419]">
                    Booking Request Received · Pending Confirmation
                  </p>
                  <h2 className="mt-2 font-display text-[clamp(1.9rem,3vw,2.5rem)] font-semibold text-[#1A1712] leading-tight">
                    Your Appointment Is Awaiting Confirmation
                  </h2>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-[#4D463A]">
                    Thank you, <span className="font-semibold text-[#1A1712]">{submitted.fullName}</span>.
                    Payment has not been verified automatically. Please transfer the required deposit
                    and send your proof of payment on WhatsApp so our team can confirm and dispatch
                    your therapist.
                  </p>
                </div>
                <div className="shrink-0 rounded-sm border border-[#DFCBA0] bg-[#FCF9F0] px-4 py-3 text-left sm:text-right">
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#876419]">
                    Reference
                  </p>
                  <p className="mt-0.5 text-[1rem] font-semibold text-[#1A1712] tabular-nums">
                    {submitted.reference}
                  </p>
                </div>
              </div>

              {/* Summary Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-7 border-b border-[#EFE6D2]">
                <div className="space-y-4">
                  <h3 className="font-display text-2xl font-semibold text-[#1A1712]">
                    Appointment Summary
                  </h3>
                  <dl className="space-y-2.5 text-[0.92rem]">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#6E6555]">Treatment(s)</dt>
                      <dd className="font-medium text-[#1A1712] text-right">
                        {[submitted.treatment, ...submitted.additionalTreatments].join(', ')}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#6E6555]">Duration</dt>
                      <dd className="font-medium text-[#1A1712] text-right">{submitted.duration}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#6E6555]">City / Region</dt>
                      <dd className="font-medium text-[#1A1712] text-right">{submitted.city}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#6E6555]">Appointment Type</dt>
                      <dd className="font-medium text-[#1A1712] text-right">
                        {submitted.appointmentType} Visit
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#6E6555]">Date &amp; Time</dt>
                      <dd className="font-medium text-[#1A1712] text-right tabular-nums">
                        {submitted.dateFormatted} · {submitted.time}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#6E6555]">Phone / WhatsApp</dt>
                      <dd className="font-medium text-[#1A1712] text-right tabular-nums">
                        {submitted.phone}
                      </dd>
                    </div>
                    <div className="pt-2 border-t border-[#F3EEE2]">
                      <dt className="text-[#6E6555] mb-1">Full Address</dt>
                      <dd className="font-medium text-[#1A1712] leading-snug">{submitted.address}</dd>
                    </div>
                    {submitted.notes && (
                      <div>
                        <dt className="text-[#6E6555] mb-1">Additional Notes</dt>
                        <dd className="text-[#4D463A] leading-snug">{submitted.notes}</dd>
                      </div>
                    )}
                  </dl>
                </div>

                {/* Deposit & Fee Box */}
                <div className="space-y-4">
                  <h3 className="font-display text-2xl font-semibold text-[#1A1712]">
                    Deposit &amp; Payment Details
                  </h3>
                  <div className="rounded-sm border border-[#DFCBA0] bg-[#FCF9F0] p-5 space-y-3 text-[0.92rem]">
                    <div className="flex justify-between gap-4">
                      <span className="text-[#4D463A]">Appointment Deposit</span>
                      <span className="font-semibold text-[#1A1712] tabular-nums">
                        {formatNaira(submitted.depositAmount)}
                      </span>
                    </div>
                    {submitted.lateNightApplied && (
                      <div className="flex justify-between gap-4">
                        <span className="text-[#4D463A]">Late Night Booking Fee</span>
                        <span className="font-semibold text-[#1A1712] tabular-nums">
                          {formatNaira(submitted.lateNightAmount)}
                        </span>
                      </div>
                    )}
                    <div className="pt-3 border-t border-[#DFCBA0] flex justify-between gap-4 text-[1rem]">
                      <span className="font-semibold text-[#1A1712]">Total Due Before Dispatch</span>
                      <span className="font-semibold text-[#876419] tabular-nums">
                        {formatNaira(submitted.totalBeforeDispatch)}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-sm border border-[#E4D8BD] bg-white p-5 space-y-2.5 text-[0.9rem]">
                    <div className="flex justify-between gap-3">
                      <span className="text-[#6E6555]">Account Name</span>
                      <span className="font-semibold text-[#1A1712]">
                        {BOOKING_CONFIG.deposit.accountName}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-[#6E6555]">Bank</span>
                      <span className="font-semibold text-[#1A1712]">
                        {BOOKING_CONFIG.deposit.bank}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3 pt-1">
                      <span className="text-[#6E6555]">Account Number</span>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-[1.05rem] text-[#1A1712] tabular-nums">
                          {BOOKING_CONFIG.deposit.accountNumber}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyText(BOOKING_CONFIG.deposit.accountNumber, 'account')
                          }
                          className="inline-flex items-center gap-1 rounded-sm border border-[#C79E43] bg-[#FCF9F0] px-2.5 py-1 text-[0.75rem] font-semibold text-[#1A1712] hover:bg-[#F3EEE2] transition-colors cursor-pointer"
                        >
                          {copiedAccount ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#876419]" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5 text-[#876419]" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <p className="text-[0.83rem] leading-relaxed text-[#5A5246]">
                    After transferring your deposit, please send your booking details and payment
                    confirmation screenshot to WhatsApp{' '}
                    <span className="font-semibold text-[#1A1712] tabular-nums">
                      {BUSINESS_CONFIG.contact.whatsappDisplay}
                    </span>{' '}
                    so we can verify payment and confirm dispatch.
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-7 flex flex-col sm:flex-row flex-wrap gap-3.5">
                <a
                  href={buildWhatsAppUrl(submitted.summaryText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-sm px-7 py-4 text-[0.82rem] font-semibold uppercase tracking-[0.08em] gold-cta"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send Booking &amp; Proof on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopyText(submitted.summaryText, 'summary')}
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#C79E43] bg-white px-6 py-4 text-[0.82rem] font-semibold uppercase tracking-[0.08em] text-[#1A1712] hover:bg-[#FAF7F0] transition-colors cursor-pointer"
                >
                  {copiedSummary ? (
                    <>
                      <Check className="h-4 w-4 text-[#876419]" />
                      <span>Summary Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#876419]" />
                      <span>Copy Summary</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="inline-flex items-center justify-center rounded-sm border border-[#E4D8BD] bg-[#FAF7F0] px-5 py-4 text-[0.82rem] font-semibold uppercase tracking-[0.08em] text-[#4D463A] hover:text-[#1A1712] hover:border-[#C79E43] transition-colors cursor-pointer"
                >
                  Edit / New Request
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Two-Column Booking Form + Sticky Live Summary */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <form onSubmit={handleSubmit} noValidate className="lg:col-span-7 space-y-7">
              {/* Step 01: Booking Details */}
              <div className="rounded-sm border border-[#E4D8BD] bg-white p-6 sm:p-8 shadow-[0_18px_42px_-34px_rgba(92,68,17,0.28)]">
                <div className="pb-5 mb-6 border-b border-[#F0E8D6]">
                  <p className="text-[0.76rem] font-semibold uppercase tracking-[0.16em] text-[#876419]">
                    01. Booking Details
                  </p>
                  <h2 className="mt-1 font-display text-[1.85rem] font-semibold text-[#1A1712]">
                    Choose Your Treatment &amp; Schedule
                  </h2>
                </div>

                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="book-treatment"
                      className="block text-[0.86rem] font-semibold text-[#1A1712] mb-2"
                    >
                      Treatment <span className="text-[#A67F24]">*</span>
                    </label>
                    <select
                      id="book-treatment"
                      value={treatment}
                      onChange={(e) => {
                        const next = e.target.value;
                        setTreatment(next);
                        const defaultDur = getDefaultDurationForTreatment(next);
                        if (defaultDur) {
                          setDuration(defaultDur);
                        }
                        setAdditionalTreatments((prev) => prev.filter((item) => item !== next));
                        setErrors((prev) => ({
                          ...prev,
                          treatment: undefined,
                          duration: defaultDur ? undefined : prev.duration,
                        }));
                      }}
                      data-error={errors.treatment ? 'true' : undefined}
                      className="w-full min-h-[50px] rounded-sm border border-[#DFCBA0] bg-[#FCFBF8] px-4 py-3 text-[1rem] text-[#1A1712] focus:border-[#A67F24] focus:bg-white transition-colors"
                    >
                      {BOOKING_TREATMENTS.map((service) => (
                        <option key={service.id} value={service.name}>
                          {service.defaultDuration
                            ? `${service.name} (${service.defaultDuration})`
                            : service.name}
                        </option>
                      ))}
                    </select>
                    {selectedStandardDuration && (
                      <p className="mt-1.5 text-[0.78rem] text-[#6E6555]">
                        Standard treatment duration: {selectedStandardDuration}.
                      </p>
                    )}
                    {errors.treatment && (
                      <p className="mt-1.5 text-[0.82rem] text-[#874319]">{errors.treatment}</p>
                    )}

                    {/* Optional add-on treatments */}
                    <button
                      type="button"
                      onClick={() => setShowAddOns((prev) => !prev)}
                      className="mt-2.5 text-[0.82rem] font-medium text-[#876419] hover:text-[#1A1712] underline underline-offset-4 decoration-[#C79E43]/70 cursor-pointer"
                    >
                      {showAddOns
                        ? 'Hide additional treatments'
                        : '+ Add another treatment to this appointment'}
                    </button>

                    {showAddOns && (
                      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 rounded-sm border border-[#EFE6D2] bg-[#FCF9F0] p-4">
                        {addOnOptions.map((service) => {
                          const checked = additionalTreatments.includes(service.name);
                          return (
                            <label
                              key={service.id}
                              className={`flex items-center gap-3 rounded-sm border px-3.5 py-2.5 text-[0.875rem] cursor-pointer transition-colors ${
                                checked
                                  ? 'border-[#B88E2F] bg-white text-[#1A1712] font-medium'
                                  : 'border-[#E8DEC8] bg-white/60 text-[#4D463A] hover:border-[#C79E43]'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleAdditional(service.name)}
                                className="h-4 w-4 accent-[#9B741E] shrink-0"
                              />
                              <span>
                                {service.defaultDuration
                                  ? `${service.name} (${service.defaultDuration})`
                                  : service.name}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="book-duration"
                        className="block text-[0.86rem] font-semibold text-[#1A1712] mb-2"
                      >
                        Duration <span className="text-[#A67F24]">*</span>
                      </label>
                      <select
                        id="book-duration"
                        value={duration}
                        onChange={(e) => {
                          setDuration(e.target.value);
                          setErrors((prev) => ({ ...prev, duration: undefined }));
                        }}
                        data-error={errors.duration ? 'true' : undefined}
                        className="w-full min-h-[50px] rounded-sm border border-[#DFCBA0] bg-[#FCFBF8] px-4 py-3 text-[1rem] text-[#1A1712] focus:border-[#A67F24] focus:bg-white transition-colors"
                      >
                        {BOOKING_CONFIG.durations.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="book-city"
                        className="block text-[0.86rem] font-semibold text-[#1A1712] mb-2"
                      >
                        City / Region <span className="text-[#A67F24]">*</span>
                      </label>
                      <select
                        id="book-city"
                        value={city}
                        onChange={(e) => {
                          setCity(e.target.value);
                          setErrors((prev) => ({ ...prev, city: undefined }));
                        }}
                        data-error={errors.city ? 'true' : undefined}
                        className="w-full min-h-[50px] rounded-sm border border-[#DFCBA0] bg-[#FCFBF8] px-4 py-3 text-[1rem] text-[#1A1712] focus:border-[#A67F24] focus:bg-white transition-colors"
                      >
                        {BUSINESS_CONFIG.serviceLocations.map((loc) => (
                          <option key={loc.name} value={loc.name}>
                            {loc.name}
                          </option>
                        ))}
                      </select>
                      <p className="mt-1.5 text-[0.78rem] text-[#6E6555]">
                        Subject to confirmation of therapist availability and service arrangements
                        in your selected city.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="book-date"
                        className="block text-[0.86rem] font-semibold text-[#1A1712] mb-2"
                      >
                        Preferred Date <span className="text-[#A67F24]">*</span>
                      </label>
                      <input
                        id="book-date"
                        type="date"
                        min={todayStr}
                        value={date}
                        onChange={(e) => {
                          setDate(e.target.value);
                          setErrors((prev) => ({ ...prev, date: undefined }));
                        }}
                        data-error={errors.date ? 'true' : undefined}
                        className="w-full min-h-[50px] rounded-sm border border-[#DFCBA0] bg-[#FCFBF8] px-4 py-3 text-[1rem] text-[#1A1712] tabular-nums focus:border-[#A67F24] focus:bg-white transition-colors"
                      />
                      {errors.date && (
                        <p className="mt-1.5 text-[0.82rem] text-[#874319]">{errors.date}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="book-time"
                        className="block text-[0.86rem] font-semibold text-[#1A1712] mb-2"
                      >
                        Preferred Time <span className="text-[#A67F24]">*</span>
                      </label>
                      <select
                        id="book-time"
                        value={time}
                        onChange={(e) => {
                          setTime(e.target.value);
                          setErrors((prev) => ({ ...prev, time: undefined }));
                        }}
                        data-error={errors.time ? 'true' : undefined}
                        className="w-full min-h-[50px] rounded-sm border border-[#DFCBA0] bg-[#FCFBF8] px-4 py-3 text-[1rem] text-[#1A1712] tabular-nums focus:border-[#A67F24] focus:bg-white transition-colors"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.time && (
                        <p className="mt-1.5 text-[0.82rem] text-[#874319]">{errors.time}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 02: Customer Information */}
              <div className="rounded-sm border border-[#E4D8BD] bg-white p-6 sm:p-8 shadow-[0_18px_42px_-34px_rgba(92,68,17,0.28)]">
                <div className="pb-5 mb-6 border-b border-[#F0E8D6]">
                  <p className="text-[0.76rem] font-semibold uppercase tracking-[0.16em] text-[#876419]">
                    02. Customer Information
                  </p>
                  <h2 className="mt-1 font-display text-[1.85rem] font-semibold text-[#1A1712]">
                    Where Should We Visit You?
                  </h2>
                </div>

                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="book-name"
                        className="block text-[0.86rem] font-semibold text-[#1A1712] mb-2"
                      >
                        Full Name <span className="text-[#A67F24]">*</span>
                      </label>
                      <input
                        id="book-name"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        placeholder="Enter your full name"
                        data-error={errors.fullName ? 'true' : undefined}
                        className="w-full min-h-[50px] rounded-sm border border-[#DFCBA0] bg-[#FCFBF8] px-4 py-3 text-[1rem] text-[#1A1712] placeholder:text-[#8E8474] focus:border-[#A67F24] focus:bg-white transition-colors"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-[0.82rem] text-[#874319]">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="book-phone"
                        className="block text-[0.86rem] font-semibold text-[#1A1712] mb-2"
                      >
                        Phone / WhatsApp Number <span className="text-[#A67F24]">*</span>
                      </label>
                      <input
                        id="book-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="e.g. +234 707 000 0000"
                        data-error={errors.phone ? 'true' : undefined}
                        className="w-full min-h-[50px] rounded-sm border border-[#DFCBA0] bg-[#FCFBF8] px-4 py-3 text-[1rem] text-[#1A1712] placeholder:text-[#8E8474] focus:border-[#A67F24] focus:bg-white transition-colors tabular-nums"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-[0.82rem] text-[#874319]">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <span className="block text-[0.86rem] font-semibold text-[#1A1712] mb-2">
                      Appointment Setting <span className="text-[#A67F24]">*</span>
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 rounded-sm border border-[#DFCBA0] bg-[#FAF7F0] p-1">
                      {(['Home', 'Hotel'] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setAppointmentType(type)}
                          className={`min-h-[44px] rounded-sm text-[0.9rem] font-semibold transition-colors cursor-pointer ${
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

                  <div>
                    <label
                      htmlFor="book-address"
                      className="block text-[0.86rem] font-semibold text-[#1A1712] mb-2"
                    >
                      Full Address of the Appointment <span className="text-[#A67F24]">*</span>
                    </label>
                    <textarea
                      id="book-address"
                      rows={3}
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value);
                        setErrors((prev) => ({ ...prev, address: undefined }));
                      }}
                      placeholder="Street number, estate or hotel name, room number, and nearest landmark..."
                      data-error={errors.address ? 'true' : undefined}
                      className="w-full rounded-sm border border-[#DFCBA0] bg-[#FCFBF8] px-4 py-3 text-[1rem] text-[#1A1712] placeholder:text-[#8E8474] focus:border-[#A67F24] focus:bg-white transition-colors resize-y"
                    />
                    {errors.address && (
                      <p className="mt-1.5 text-[0.82rem] text-[#874319]">{errors.address}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="book-notes"
                      className="block text-[0.86rem] font-semibold text-[#1A1712] mb-2"
                    >
                      Additional Information / Special Requests{' '}
                      <span className="font-normal text-[#6E6555]">(Optional)</span>
                    </label>
                    <textarea
                      id="book-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share pressure preferences, focus areas, allergies, parking instructions, gate codes, or any other helpful details..."
                      className="w-full rounded-sm border border-[#DFCBA0] bg-[#FCFBF8] px-4 py-3 text-[1rem] text-[#1A1712] placeholder:text-[#8E8474] focus:border-[#A67F24] focus:bg-white transition-colors resize-y"
                    />
                  </div>
                </div>
              </div>

              {/* Step 03: Deposit & Late-Night Fee Notice */}
              <div className="rounded-sm border border-[#E4D8BD] bg-white p-6 sm:p-8 shadow-[0_18px_42px_-34px_rgba(92,68,17,0.28)] space-y-5">
                <div className="pb-4 border-b border-[#F0E8D6]">
                  <p className="text-[0.76rem] font-semibold uppercase tracking-[0.16em] text-[#876419]">
                    03. Deposit &amp; Fees
                  </p>
                  <h2 className="mt-1 font-display text-[1.85rem] font-semibold text-[#1A1712]">
                    Appointment Deposit &amp; Late Night Notice
                  </h2>
                </div>

                <div className="rounded-sm border border-[#DFCBA0] bg-[#FCF9F0] p-4 sm:p-5 text-[0.92rem] leading-relaxed text-[#3D372D]">
                  <p>
                    A{' '}
                    <span className="font-semibold text-[#1A1712] tabular-nums">
                      {BOOKING_CONFIG.deposit.formatted} deposit
                    </span>{' '}
                    is required before a therapist is dispatched to your location. Your booking
                    remains <span className="font-semibold text-[#1A1712]">pending confirmation</span>{' '}
                    until your payment confirmation or proof of payment is verified by our team.
                  </p>
                </div>

                <div className="rounded-sm border border-[#E8DEC8] bg-[#FCFBF8] p-4 sm:p-5 space-y-3">
                  <div className="flex items-start gap-3">
                    <ShieldAlert
                      className="h-5 w-5 text-[#A67F24] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <p className="text-[0.92rem] leading-relaxed text-[#3D372D]">
                      <span className="font-semibold text-[#1A1712]">Late Night Booking Fee:</span>{' '}
                      Late night bookings attract an additional{' '}
                      <span className="font-semibold text-[#1A1712] tabular-nums">
                        {BOOKING_CONFIG.lateNightFee.formatted}
                      </span>{' '}
                      fee. Please confirm applicable late night hours with our team if you are
                      unsure.
                    </p>
                  </div>

                  {detectedLateNight === null ? (
                    <label className="flex items-start gap-3 pt-2 border-t border-[#EFE6D2] cursor-pointer text-[0.88rem] text-[#1A1712]">
                      <input
                        type="checkbox"
                        checked={manualLateNight}
                        onChange={(e) => setManualLateNight(e.target.checked)}
                        className="mt-1 h-4 w-4 accent-[#9B741E] shrink-0"
                      />
                      <span>
                        This appointment falls within late night hours (adds{' '}
                        <span className="font-semibold tabular-nums">
                          {BOOKING_CONFIG.lateNightFee.formatted}
                        </span>{' '}
                        to the summary before dispatch).
                      </span>
                    </label>
                  ) : (
                    detectedLateNight && (
                      <p className="text-[0.86rem] font-semibold text-[#876419] pt-1">
                        Selected time ({time}) includes the{' '}
                        <span className="tabular-nums">
                          {BOOKING_CONFIG.lateNightFee.formatted}
                        </span>{' '}
                        late night booking fee.
                      </p>
                    )
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[54px] inline-flex items-center justify-center rounded-sm px-7 py-4 text-[0.86rem] font-semibold tracking-[0.1em] uppercase gold-cta cursor-pointer"
                >
                  Submit Booking Request
                </button>
              </div>
            </form>

            {/* Right Sticky Summary & Payment Details */}
            <aside className="lg:col-span-5 lg:sticky lg:top-[96px] space-y-6">
              <div className="rounded-sm border border-[#DFCBA0] bg-white p-6 sm:p-7 shadow-[0_22px_50px_-34px_rgba(92,68,17,0.32)] space-y-5">
                <div className="pb-4 border-b border-[#EFE6D2]">
                  <p className="text-[0.76rem] font-semibold uppercase tracking-[0.16em] text-[#876419]">
                    Live Summary
                  </p>
                  <h2 className="mt-1 font-display text-[1.75rem] font-semibold text-[#1A1712]">
                    Your Appointment Overview
                  </h2>
                </div>

                <ul className="space-y-3 text-[0.92rem] text-[#3D372D]">
                  <li className="flex items-start justify-between gap-4">
                    <span className="text-[#6E6555]">Treatment(s)</span>
                    <span className="font-semibold text-[#1A1712] text-right">
                      {[treatment, ...additionalTreatments].join(', ')}
                    </span>
                  </li>
                  <li className="flex items-center justify-between gap-4">
                    <span className="text-[#6E6555]">Duration</span>
                    <span className="font-medium text-[#1A1712]">{duration}</span>
                  </li>
                  <li className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-1.5 text-[#6E6555]">
                      <MapPin className="h-4 w-4 text-[#A67F24]" aria-hidden="true" />
                      <span>Location</span>
                    </span>
                    <span className="font-medium text-[#1A1712]">
                      {city} · {appointmentType}
                    </span>
                  </li>
                  <li className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-1.5 text-[#6E6555]">
                      <CalendarDays className="h-4 w-4 text-[#A67F24]" aria-hidden="true" />
                      <span>Date</span>
                    </span>
                    <span className="font-medium text-[#1A1712] tabular-nums">
                      {formatDatePreview(date)}
                    </span>
                  </li>
                  <li className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-1.5 text-[#6E6555]">
                      <Clock className="h-4 w-4 text-[#A67F24]" aria-hidden="true" />
                      <span>Time</span>
                    </span>
                    <span className="font-medium text-[#1A1712] tabular-nums">{time}</span>
                  </li>
                </ul>

                <div className="pt-4 border-t border-[#EFE6D2] space-y-2.5 text-[0.92rem]">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#6E6555]">Deposit Required</span>
                    <span className="font-semibold text-[#1A1712] tabular-nums">
                      {formatNaira(depositAmount)}
                    </span>
                  </div>
                  {lateNightApplied && (
                    <div className="flex justify-between gap-4">
                      <span className="text-[#6E6555]">Late Night Fee</span>
                      <span className="font-semibold text-[#1A1712] tabular-nums">
                        {formatNaira(lateNightAmount)}
                      </span>
                    </div>
                  )}
                  <div className="pt-3 border-t border-[#DFCBA0] flex justify-between gap-4 text-[1rem]">
                    <span className="font-semibold text-[#1A1712]">Total Before Dispatch</span>
                    <span className="font-semibold text-[#876419] tabular-nums">
                      {formatNaira(totalBeforeDispatch)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Payment Transfer Details */}
              <div className="rounded-sm border border-[#E4D8BD] bg-[#FCF9F0] p-6 sm:p-7 space-y-4">
                <div>
                  <p className="text-[0.76rem] font-semibold uppercase tracking-[0.16em] text-[#876419]">
                    Deposit Payment Details
                  </p>
                  <p className="mt-1.5 text-[0.86rem] leading-relaxed text-[#4D463A]">
                    Transfer the required deposit before dispatch and share your proof of payment
                    after submitting your request.
                  </p>
                </div>

                <dl className="space-y-2.5 text-[0.9rem] border-t border-[#E4D8BD] pt-4">
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#6E6555]">Account Name</dt>
                    <dd className="font-semibold text-[#1A1712]">
                      {BOOKING_CONFIG.deposit.accountName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#6E6555]">Bank</dt>
                    <dd className="font-semibold text-[#1A1712]">{BOOKING_CONFIG.deposit.bank}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-[#6E6555]">Account Number</dt>
                    <dd className="flex items-center gap-2">
                      <span className="font-semibold text-[#1A1712] tabular-nums text-[1rem]">
                        {BOOKING_CONFIG.deposit.accountNumber}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyText(BOOKING_CONFIG.deposit.accountNumber, 'account')
                        }
                        className="inline-flex items-center gap-1 rounded-sm border border-[#C79E43] bg-white px-2.5 py-1 text-[0.75rem] font-semibold text-[#1A1712] hover:bg-[#F3EEE2] transition-colors cursor-pointer"
                      >
                        {copiedAccount ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#876419]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-[#876419]" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </dd>
                  </div>
                </dl>

                <div className="pt-3 border-t border-[#E4D8BD] flex flex-col sm:flex-row gap-2.5">
                  <a
                    href={`https://wa.me/${BUSINESS_CONFIG.contact.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-sm bg-[#15130F] px-4 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-[#F5E9C8] border border-[#C79E43] hover:bg-[#2A2318] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D9B96A]" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={BUSINESS_CONFIG.contact.phoneHref}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-sm border border-[#C79E43] bg-white px-4 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-[#1A1712] hover:bg-[#F3EEE2] transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#A67F24]" aria-hidden="true" />
                    <span>Call Us</span>
                  </a>
                </div>

                <p className="text-center text-[0.82rem] text-[#5A5246]">
                  Or email{' '}
                  <a
                    href={BUSINESS_CONFIG.contact.emailHref}
                    className="font-medium text-[#1A1712] underline underline-offset-4 decoration-[#C79E43] hover:text-[#876419] transition-colors break-all"
                  >
                    {BUSINESS_CONFIG.contact.email}
                  </a>
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
