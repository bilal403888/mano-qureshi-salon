import { Clock, MessageCircle, Phone } from 'lucide-react';
import { OPENING_HOURS, SALON_INFO, getAttockDayIndex } from '../data/salon';

export function HoursSection() {
  const todayIndex = getAttockDayIndex();

  return (
    <section id="hours" className="border-b border-[#EDE2DC] bg-[#F7EFEA] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-widest text-[#B88E52] uppercase">
              Opening Hours
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-tight font-semibold text-[#2D1F1A] [text-wrap:balance]">
              Open Seven Days a Week in Attock
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#59443C]">
              We welcome appointments throughout the week, with extended Sunday hours until 7:30 PM
              for weekend occasions and family schedules.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={SALON_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#2D1F1A] px-5 py-2.5 text-sm font-medium text-[#FBF8F5] whitespace-nowrap transition-colors hover:bg-[#4A362E]"
              >
                <MessageCircle className="h-4 w-4 text-[#D6B786]" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>

              <a
                href={SALON_INFO.phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#D4B8A8] bg-white px-5 py-2.5 text-sm font-medium text-[#2D1F1A] whitespace-nowrap transition-colors hover:bg-[#F4E4DF]/60"
              >
                <Phone className="h-4 w-4 text-[#B88E52]" aria-hidden="true" />
                <span className="tabular-nums">{SALON_INFO.phone}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-[#E6D5CE] bg-[#FBF8F5] p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[#EAE0DA] pb-4">
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-[#B88E52]" aria-hidden="true" />
                  <h3 className="font-serif text-2xl font-semibold text-[#2D1F1A]">
                    Weekly Schedule
                  </h3>
                </div>
                <span className="text-xs font-medium text-[#7A655C]">Attock Local Time</span>
              </div>

              <dl className="mt-2 divide-y divide-[#EFE3DD]">
                {OPENING_HOURS.map((item) => {
                  const isToday = item.dayIndex === todayIndex;
                  return (
                    <div
                      key={item.day}
                      className={`flex items-center justify-between gap-4 py-3.5 ${
                        isToday ? 'font-semibold text-[#2D1F1A]' : 'text-[#59443C]'
                      }`}
                    >
                      <dt className="flex items-center gap-2.5 text-sm sm:text-base">
                        <span>{item.day}</span>
                        {isToday && (
                          <span className="text-xs font-semibold text-[#B88E52]">
                            · Today
                          </span>
                        )}
                      </dt>
                      <dd className="text-sm tabular-nums sm:text-base">{item.hours}</dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
