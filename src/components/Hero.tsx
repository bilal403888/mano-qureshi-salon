import { ArrowRight, MapPin, MessageCircle, Phone, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { OPENING_HOURS, SALON_INFO, getAttockDayIndex } from '../data/salon';
import { SalonImage } from './SalonImage';

interface HeroProps {
  onRequestAppointment: () => void;
}

export function Hero({ onRequestAppointment }: HeroProps) {
  const todayIndex = getAttockDayIndex();
  const todaySchedule = OPENING_HOURS.find((h) => h.dayIndex === todayIndex) ?? OPENING_HOURS[0];

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#EDE2DC] bg-gradient-to-b from-[#FBF8F5] via-[#FBF8F5] to-[#F7EFEA]"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <div className="mb-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-wide text-[#7A655C] sm:text-sm">
              <span>Women&apos;s Beauty Salon</span>
              <span aria-hidden="true">·</span>
              <span>Kamra Road, Attock</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-[#2D1F1A]">
                <Star className="h-3.5 w-3.5 fill-[#B88E52] text-[#B88E52]" aria-hidden="true" />
                <span className="tabular-nums">{SALON_INFO.googleRating}</span> Google Rating
              </span>
            </div>

            <h1 className="font-serif text-[clamp(2.5rem,4.5vw,3.9rem)] leading-[1.08] font-semibold tracking-tight text-[#2D1F1A] [text-wrap:balance]">
              Timeless Beauty &amp; Personal Care in Attock
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#59443C] sm:text-lg">
              Welcome to <strong className="font-semibold text-[#2D1F1A]">{SALON_INFO.name}</strong>
              —a calm, welcoming space dedicated to women&apos;s hair artistry, luminous bridal and
              party makeup, restorative skincare, and attentive salon grooming.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={SALON_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#2D1F1A] px-6 py-3 text-sm font-medium text-[#FBF8F5] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#4A362E]"
              >
                <MessageCircle className="h-4 w-4 text-[#D6B786]" aria-hidden="true" />
                <span>Book via WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onRequestAppointment}
                className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D4B8A8] bg-white/90 px-6 py-3 text-sm font-medium text-[#2D1F1A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#B88E52] hover:bg-[#F4E4DF]/60"
              >
                <span>Request Appointment</span>
                <ArrowRight className="h-4 w-4 text-[#B88E52]" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#59443C]">
              <a
                href={SALON_INFO.phoneHref}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#2D1F1A]"
              >
                <Phone className="h-4 w-4 text-[#B88E52]" aria-hidden="true" />
                <span className="font-medium tabular-nums">{SALON_INFO.phone}</span>
              </a>
              <a
                href={SALON_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#2D1F1A]"
              >
                <MapPin className="h-4 w-4 text-[#B88E52]" aria-hidden="true" />
                <span>Al Madina Electronic Plaza, Attock</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-3xl border border-[#E6D5CE] bg-[#F4E4DF] shadow-sm sm:min-h-[360px] lg:min-h-[460px]">
              <SalonImage
                src="/src/assets/images/hero_salon_luxury_1796542928251.jpg"
                alt="Warm luxury women's beauty salon styling stations with arched champagne mirrors and blush chairs"
                priority
                fallbackTitle="Mano Qureshi Salon"
                className="h-full w-full object-cover lg:h-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2D1F1A]/35 via-transparent to-transparent"
              />
              <div className="absolute right-4 bottom-4 left-4 rounded-2xl border border-white/25 bg-[#2D1F1A]/75 px-4 py-3 text-[#FBF8F5] backdrop-blur-md sm:right-6 sm:bottom-6 sm:left-auto sm:max-w-xs">
                <p className="text-xs font-medium tracking-wide text-[#D6B786]">
                  Representative Salon Aesthetic
                </p>
                <p className="mt-0.5 text-sm leading-snug text-[#FBF8F5]/95">
                  Hair, Bridal &amp; Party Makeup, Facials, and Nail Care in Attock.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 rounded-2xl border border-[#E6D5CE] bg-white/80 p-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-6">
          <div className="flex flex-col justify-between border-b border-[#EFE3DD] pb-3 sm:border-b-0 sm:pb-0 lg:border-r lg:pr-5">
            <span className="text-xs font-medium tracking-wide text-[#7A655C]">Google Rating</span>
            <p className="mt-1 font-serif text-2xl font-semibold text-[#2D1F1A] tabular-nums">
              {SALON_INFO.googleRating}
            </p>
          </div>

          <div className="flex flex-col justify-between border-b border-[#EFE3DD] pb-3 sm:border-b-0 sm:pb-0 lg:border-r lg:pr-5">
            <span className="text-xs font-medium tracking-wide text-[#7A655C]">
              Hours ({todaySchedule.day})
            </span>
            <p className="mt-1 font-serif text-xl font-semibold text-[#2D1F1A] tabular-nums sm:text-2xl">
              {todaySchedule.hours}
            </p>
          </div>

          <div className="flex flex-col justify-between border-b border-[#EFE3DD] pb-3 sm:border-b-0 sm:pb-0 lg:border-r lg:pr-5">
            <span className="text-xs font-medium tracking-wide text-[#7A655C]">Direct Phone</span>
            <a
              href={SALON_INFO.phoneHref}
              className="mt-1 font-serif text-2xl font-semibold text-[#2D1F1A] tabular-nums transition-colors hover:text-[#B88E52]"
            >
              {SALON_INFO.phone}
            </a>
          </div>

          <div className="flex flex-col justify-between">
            <span className="text-xs font-medium tracking-wide text-[#7A655C]">Location</span>
            <a
              href={SALON_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 font-serif text-xl font-semibold text-[#2D1F1A] transition-colors hover:text-[#B88E52] sm:text-2xl"
            >
              Kamra Road, Attock
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
