import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SALON_INFO, SALON_SERVICES, buildWhatsAppUrl } from '../data/salon';

interface ContactBookingSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

interface FormValues {
  fullName: string;
  phone: string;
  service: string;
  preferredDay: string;
  preferredTime: string;
  notes: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  service?: string;
  preferredDay?: string;
}

const TIME_WINDOWS = [
  'Morning (9:30 AM – 12:30 PM)',
  'Afternoon (12:30 PM – 4:00 PM)',
  'Evening (4:00 PM – 7:00 PM)',
];

export function ContactBookingSection({
  selectedService,
  onServiceChange,
}: ContactBookingSectionProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    phone: '',
    service: selectedService || SALON_SERVICES[0].name,
    preferredDay: '',
    preferredTime: TIME_WINDOWS[1],
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setValues((prev) => ({ ...prev, service: selectedService }));
      setSubmittedMessage(null);
    }
  }, [selectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = values.fullName.trim();
    const digitsOnly = values.phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid phone number (10 to 15 digits, e.g., 03105999916).';
    }

    if (!values.service) {
      nextErrors.service = 'Please select a salon service.';
    }

    if (values.preferredDay) {
      const chosen = new Date(`${values.preferredDay}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (chosen < today) {
        nextErrors.preferredDay = 'Please choose today or an upcoming date.';
      }
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const dateLine = values.preferredDay ? values.preferredDay : 'Flexible / Earliest Available';
    const notesLine = values.notes.trim() ? `\nNotes: ${values.notes.trim()}` : '';

    const message = [
      `Assalam-o-Alaikum Mano Qureshi Salon,`,
      `I would like to request an appointment:`,
      `Name: ${values.fullName.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Service: ${values.service}`,
      `Preferred Date: ${dateLine}`,
      `Preferred Time: ${values.preferredTime}${notesLine}`,
    ].join('\n');

    setSubmittedMessage(message);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const todayIso = new Date().toISOString().split('T')[0];

  return (
    <section id="contact" className="bg-[#FBF8F5] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-[#B88E52] uppercase">
            Contact &amp; Appointment Request
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-tight font-semibold text-[#2D1F1A] [text-wrap:balance]">
            Visit Us in Attock or Request Your Appointment
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#59443C]">
            Appointment requests are coordinated directly with our team on WhatsApp or by phone.
            Complete the request form below to prepare your booking details for WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 rounded-3xl border border-[#E6D5CE] bg-[#F7EFEA] p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#2D1F1A]">
                Salon Information
              </h3>
              <p className="mt-1 text-sm text-[#7A655C]">
                Direct channels for enquiries, directions, and appointments.
              </p>
            </div>

            <div className="space-y-5 border-t border-[#E6D5CE] pt-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#B88E52]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#7A655C] uppercase">
                    Address
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#2D1F1A]">
                    {SALON_INFO.address}
                  </p>
                  <a
                    href={SALON_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#2D1F1A] underline decoration-[#B88E52] underline-offset-4 transition-colors hover:text-[#B88E52]"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-[#B88E52]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#7A655C] uppercase">
                    Phone
                  </p>
                  <a
                    href={SALON_INFO.phoneHref}
                    className="mt-1 inline-block text-base font-semibold text-[#2D1F1A] tabular-nums transition-colors hover:text-[#B88E52]"
                  >
                    {SALON_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MessageCircle className="mt-1 h-5 w-5 shrink-0 text-[#B88E52]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#7A655C] uppercase">
                    WhatsApp Booking
                  </p>
                  <a
                    href={SALON_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2D1F1A] underline decoration-[#B88E52] underline-offset-4 transition-colors hover:text-[#B88E52]"
                  >
                    <span>Chat on WhatsApp</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Instagram className="mt-1 h-5 w-5 shrink-0 text-[#B88E52]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#7A655C] uppercase">
                    Instagram
                  </p>
                  <a
                    href={SALON_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2D1F1A] underline decoration-[#B88E52] underline-offset-4 transition-colors hover:text-[#B88E52]"
                  >
                    <span>{SALON_INFO.instagramHandle}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-[#E6D5CE] pt-5 sm:flex-row">
              <a
                href={SALON_INFO.phoneHref}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-[#D4B8A8] bg-white px-4 py-2.5 text-xs font-semibold text-[#2D1F1A] whitespace-nowrap transition-colors hover:bg-[#F4E4DF]/60"
              >
                <Phone className="h-4 w-4 text-[#B88E52]" aria-hidden="true" />
                <span>Call Now</span>
              </a>
              <a
                href={SALON_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#2D1F1A] px-4 py-2.5 text-xs font-semibold text-[#FBF8F5] whitespace-nowrap transition-colors hover:bg-[#4A362E]"
              >
                <MapPin className="h-4 w-4 text-[#D6B786]" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-[#E6D5CE] bg-white p-6 sm:p-8 lg:col-span-7">
            {submittedMessage ? (
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-semibold tracking-widest text-[#B88E52] uppercase">
                    Request Prepared
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#2D1F1A]">
                    Send Your Request via WhatsApp
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#59443C]">
                    Your appointment request is not confirmed yet. Copy the prepared details below
                    and send them in our official WhatsApp chat so our team can confirm your slot.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E6D5CE] bg-[#FBF8F5] p-4">
                  <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#2D1F1A]">
                    {submittedMessage}
                  </pre>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(submittedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#2D1F1A] px-6 py-3 text-sm font-medium text-[#FBF8F5] whitespace-nowrap transition-colors hover:bg-[#4A362E]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D6B786]" aria-hidden="true" />
                    <span>Open WhatsApp Chat</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D4B8A8] bg-white px-5 py-3 text-sm font-medium text-[#2D1F1A] whitespace-nowrap transition-colors hover:bg-[#F4E4DF]/60"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#B88E52]" aria-hidden="true" />
                        <span>Details Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[#B88E52]" aria-hidden="true" />
                        <span>Copy Request Details</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedMessage(null)}
                    className="inline-flex min-h-[44px] cursor-pointer items-center justify-center px-3 py-2 text-sm font-medium text-[#7A655C] underline-offset-4 hover:text-[#2D1F1A] hover:underline"
                  >
                    Edit Form
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#2D1F1A]">
                    Prepare an Appointment Request
                  </h3>
                  <p className="mt-1 text-sm text-[#7A655C]">
                    Fill in your details below and continue to WhatsApp to confirm availability.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold tracking-wide text-[#2D1F1A]"
                    >
                      Full Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={values.fullName}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, fullName: e.target.value }));
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="e.g., Ayesha Khan"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'booking-name-error' : undefined}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DFCFC7] bg-[#FBF8F5] px-3.5 py-2.5 text-sm text-[#2D1F1A] placeholder:text-[#9A857C] focus:border-[#B88E52] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p id="booking-name-error" className="mt-1.5 text-xs text-[#9B2C2C]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-semibold tracking-wide text-[#2D1F1A]"
                    >
                      Phone / WhatsApp Number <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      value={values.phone}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, phone: e.target.value }));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="e.g., 0310 5999916"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DFCFC7] bg-[#FBF8F5] px-3.5 py-2.5 text-sm text-[#2D1F1A] tabular-nums placeholder:text-[#9A857C] focus:border-[#B88E52] focus:outline-none"
                    />
                    {errors.phone && (
                      <p id="booking-phone-error" className="mt-1.5 text-xs text-[#9B2C2C]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-xs font-semibold tracking-wide text-[#2D1F1A]"
                  >
                    Service Requested <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="booking-service"
                    value={values.service}
                    onChange={(e) => {
                      const nextService = e.target.value;
                      setValues((prev) => ({ ...prev, service: nextService }));
                      onServiceChange(nextService);
                      if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
                    }}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? 'booking-service-error' : undefined}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DFCFC7] bg-[#FBF8F5] px-3.5 py-2.5 text-sm text-[#2D1F1A] focus:border-[#B88E52] focus:outline-none"
                  >
                    {SALON_SERVICES.map((service) => (
                      <option key={service.id} value={service.name}>
                        {service.name}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p id="booking-service-error" className="mt-1.5 text-xs text-[#9B2C2C]">
                      {errors.service}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-semibold tracking-wide text-[#2D1F1A]"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      min={todayIso}
                      value={values.preferredDay}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, preferredDay: e.target.value }));
                        if (errors.preferredDay) {
                          setErrors((prev) => ({ ...prev, preferredDay: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.preferredDay)}
                      aria-describedby={errors.preferredDay ? 'booking-date-error' : undefined}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DFCFC7] bg-[#FBF8F5] px-3.5 py-2.5 text-sm text-[#2D1F1A] focus:border-[#B88E52] focus:outline-none"
                    />
                    {errors.preferredDay && (
                      <p id="booking-date-error" className="mt-1.5 text-xs text-[#9B2C2C]">
                        {errors.preferredDay}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-time"
                      className="block text-xs font-semibold tracking-wide text-[#2D1F1A]"
                    >
                      Preferred Time Window
                    </label>
                    <select
                      id="booking-time"
                      value={values.preferredTime}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, preferredTime: e.target.value }))
                      }
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DFCFC7] bg-[#FBF8F5] px-3.5 py-2.5 text-sm text-[#2D1F1A] focus:border-[#B88E52] focus:outline-none"
                    >
                      {TIME_WINDOWS.map((windowLabel) => (
                        <option key={windowLabel} value={windowLabel}>
                          {windowLabel}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-semibold tracking-wide text-[#2D1F1A]"
                  >
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={values.notes}
                    onChange={(e) => setValues((prev) => ({ ...prev, notes: e.target.value }))}
                    placeholder="Share event details, hair/skin preferences, or any questions..."
                    className="mt-1.5 w-full rounded-xl border border-[#DFCFC7] bg-[#FBF8F5] px-3.5 py-2.5 text-sm text-[#2D1F1A] placeholder:text-[#9A857C] focus:border-[#B88E52] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#2D1F1A] px-7 py-3 text-sm font-medium text-[#FBF8F5] whitespace-nowrap transition-colors hover:bg-[#4A362E]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D6B786]" aria-hidden="true" />
                    <span>Prepare WhatsApp Request</span>
                  </button>

                  <p className="text-xs text-[#7A655C]">
                    Confirmed directly via WhatsApp by our salon team.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
