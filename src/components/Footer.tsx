import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SALON_INFO } from '../data/salon';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#2D1F1A] text-[#FBF8F5]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#home" className="font-serif text-2xl font-semibold tracking-tight text-[#FBF8F5]">
              {SALON_INFO.name}
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#E3D3CB]">
              Women&apos;s beauty salon in Attock offering bridal and party makeup, hairstyling,
              hair coloring, facials, manicure, pedicure, and hair spa services.
            </p>
            <p className="mt-4 text-xs text-[#D6B786] tabular-nums">
              Google Rating: {SALON_INFO.googleRating}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-[#FBF8F5]">Navigation</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#E3D3CB]">
              <li>
                <a href="#about" className="transition-colors hover:text-[#D6B786]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-[#D6B786]">
                  Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition-colors hover:text-[#D6B786]">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#hours" className="transition-colors hover:text-[#D6B786]">
                  Opening Hours
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-[#D6B786]">
                  Contact &amp; Booking
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-serif text-lg font-semibold text-[#FBF8F5]">Visit &amp; Connect</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#E3D3CB]">{SALON_INFO.address}</p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <a
                href={SALON_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Mano Qureshi Salon on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#59443C] text-[#FBF8F5] transition-colors hover:border-[#D6B786] hover:text-[#D6B786]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SALON_INFO.phoneHref}
                aria-label={`Call Mano Qureshi Salon at ${SALON_INFO.phone}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#59443C] text-[#FBF8F5] transition-colors hover:border-[#D6B786] hover:text-[#D6B786]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SALON_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Mano Qureshi Salon on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#59443C] text-[#FBF8F5] transition-colors hover:border-[#D6B786] hover:text-[#D6B786]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SALON_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Mano Qureshi Salon on Google Maps"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#59443C] text-[#FBF8F5] transition-colors hover:border-[#D6B786] hover:text-[#D6B786]"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#4A362E] pt-6 text-xs text-[#C7B2A8] sm:flex-row sm:items-center">
          <p>
            &copy; {year} {SALON_INFO.name}. Attock, Pakistan.
          </p>
          <p>Appointment requests are coordinated via WhatsApp or phone.</p>
        </div>
      </div>
    </footer>
  );
}
