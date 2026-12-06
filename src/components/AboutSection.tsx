import { MapPin, Star } from 'lucide-react';
import { SALON_INFO } from '../data/salon';
import { SalonImage } from './SalonImage';

export function AboutSection() {
  return (
    <section id="about" className="border-b border-[#EDE2DC] bg-[#FBF8F5] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-3xl border border-[#E6D5CE] bg-[#F4E4DF]">
              <SalonImage
                src="/src/assets/images/service_facial_skincare_1796542929346.jpg"
                alt="Serene skincare and facial treatment ritual on natural stone with rose quartz roller and blush towels"
                fallbackTitle="Skincare & Beauty Care"
                className="h-full w-full object-cover lg:h-full"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-semibold tracking-widest text-[#B88E52] uppercase">
              About Us
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-tight font-semibold text-[#2D1F1A] [text-wrap:balance]">
              Dedicated to Women&apos;s Beauty, Comfort &amp; Care
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#59443C]">
              <p>
                Located in the heart of Attock on Kamra Road,{' '}
                <strong className="font-semibold text-[#2D1F1A]">{SALON_INFO.name}</strong> is a
                women&apos;s beauty salon designed around attentive, personalized service. Whether
                you are preparing for your wedding day, attending a family celebration, or taking
                time for routine self-care, every visit begins with listening closely to what suits
                your features, hair texture, and personal style.
              </p>
              <p>
                From tailored haircuts, dimensional hair coloring, and nourishing hair spa sessions
                to bridal makeup, soothing facials, manicure and pedicure care, and gentle waxing
                and threading, our services bring together everyday grooming and occasion beauty
                under one welcoming roof.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#EAE0DA] pt-7 sm:grid-cols-2">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#2D1F1A]">
                  <Star className="h-4 w-4 fill-[#B88E52] text-[#B88E52]" aria-hidden="true" />
                  <span className="tabular-nums">{SALON_INFO.googleRating} Google Rating</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#7A655C]">
                  Appreciated by women across Attock for thoughtful makeup, hair care, and warm
                  hospitality.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#2D1F1A]">
                  <MapPin className="h-4 w-4 text-[#B88E52]" aria-hidden="true" />
                  <span>Convenient Kamra Road Location</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#7A655C]">
                  1st Floor, Al Madina Electronic Plaza, Opposite Quaid-e-Azam Road, Darul Islam
                  Colony, Attock.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
