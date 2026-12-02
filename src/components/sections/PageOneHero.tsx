import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, BookmarkPlus, ArrowRight } from 'lucide-react';
import { weddingData } from '../../data/weddingData';
import { GaneshaMotif, GlowingNilavilakku, KeralaThaliDivider, MullappooKurutholaAccent, CornerOrnament } from '../common/DecorativeMotifs';
import { getGoogleCalendarUrl } from '../../utils/calendarHelper';

interface PageOneHeroProps {
  onExploreStory: () => void;
  onExploreCeremony: () => void;
}

export const PageOneHero: React.FC<PageOneHeroProps> = ({
  onExploreStory,
  onExploreCeremony,
}) => {
  const { date, venues, tagline, secondaryTagline } = weddingData;

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center pt-14 pb-12 sm:py-16 px-4 sm:px-8 bg-wedding-pattern text-[#2A1F18] overflow-hidden select-none">
      {/* Main Kerala Kasavu Silk & Temple Heritage Card */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-5xl bg-patrika-watermark border border-[#C59B38]/70 shadow-[0_24px_65px_rgba(42,31,24,0.14)] overflow-hidden"
      >
        {/* Top & Bottom Authentic Woven Kerala Kasavu Zari Borders */}
        <div className="kasavu-zari-strip w-full" />

        <div className="relative p-5 sm:p-10 md:p-12">
          {/* Inner hairline rule */}
          <div className="absolute inset-2.5 sm:inset-4 border border-[#C59B38]/35 pointer-events-none" />
          <div className="hidden sm:block absolute top-4 left-4 pointer-events-none">
            <MullappooKurutholaAccent />
          </div>
          <div className="hidden sm:block absolute top-4 right-4 pointer-events-none">
            <MullappooKurutholaAccent flip />
          </div>
          <div className="sm:hidden absolute top-4 left-4 opacity-70 pointer-events-none">
            <CornerOrnament position="top-left" size={24} color="#B08B3E" />
          </div>
          <div className="sm:hidden absolute top-4 right-4 opacity-70 pointer-events-none">
            <CornerOrnament position="top-right" size={24} color="#B08B3E" />
          </div>
          <div className="absolute bottom-4 left-4 opacity-70 pointer-events-none">
            <CornerOrnament position="bottom-left" size={26} color="#B08B3E" />
          </div>
          <div className="absolute bottom-4 right-4 opacity-70 pointer-events-none">
            <CornerOrnament position="bottom-right" size={26} color="#B08B3E" />
          </div>

          {/* Asymmetric 2-Column Editorial Grid */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 items-center">
            {/* LEFT: Kerala Temple-Arch Framed Single Portrait (Saree & Mundu-Jubba) */}
            <div className="md:col-span-6 flex justify-center">
              <div className="w-full max-w-[320px] sm:max-w-[385px] bg-[#FBF7EC] p-3 sm:p-4 border-2 border-[#C59B38]/70 shadow-[0_14px_34px_rgba(42,31,24,0.12)] rounded-t-[160px] rounded-b-sm">
                <div className="relative w-full aspect-[4/4.6] overflow-hidden border border-[#C59B38]/45 rounded-t-[146px] rounded-b-sm">
                  <img
                    src="/images/couple-02-maroon-saree.jpg"
                    alt="Devika & Ashish"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="flex items-center justify-center gap-2 mt-2.5">
                  <span className="h-[1px] w-6 bg-[#C59B38]/70" />
                  <p className="font-romantic italic text-xs sm:text-sm text-[#7A1C24] font-semibold tracking-wide">
                    Devika &amp; Ashish
                  </p>
                  <span className="h-[1px] w-6 bg-[#C59B38]/70" />
                </div>
              </div>
            </div>

            {/* RIGHT: Kerala Kalyana Patrika Typography */}
            <div className="md:col-span-6 text-center md:text-left space-y-4 sm:space-y-5 md:pl-2">
              {/* Glowing Nilavilakku + Ganesha Auspicious Header */}
              <div className="inline-flex md:flex items-center justify-center md:justify-start gap-2 text-[#7A1C24]">
                <GlowingNilavilakku size={18} />
                <GaneshaMotif size={18} color="#7A1C24" />
                <span className="text-[10px] sm:text-[11px] font-sans tracking-[0.2em] uppercase font-bold">
                  With The Blessings of Lord Guruvayurappan
                </span>
              </div>

              {/* Names */}
              <div>
                <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#2A1F18] font-semibold tracking-wide leading-[1.1]">
                  Devika
                  <span className="font-calligraphy text-4xl sm:text-5xl lg:text-6xl text-[#7A1C24] mx-2.5 font-normal">
                    &amp;
                  </span>
                  Ashish
                </h1>
                <p className="font-editorial text-lg sm:text-xl text-[#8A6518] mt-2 tracking-wide font-medium">
                  {tagline}
                </p>
                <p className="font-romantic italic text-sm sm:text-base text-[#5C4A3E] mt-0.5">
                  {secondaryTagline}
                </p>
              </div>

              {/* Golden Kerala Thali & Jasmine Divider */}
              <KeralaThaliDivider className="md:justify-start !py-1" />

              {/* Date, Malayalam Date & Muhurtham Details */}
              <div className="space-y-1.5 text-sm text-[#2A1F18]">
                <div className="flex items-center justify-center md:justify-start gap-2 font-editorial text-lg sm:text-xl font-bold text-[#2A1F18]">
                  <Calendar className="w-4 h-4 text-[#7A1C24] shrink-0" />
                  <span>
                    {date.dayOfWeek}, {date.gregorian}
                  </span>
                </div>
                <p className="text-[11px] font-sans tracking-[0.18em] uppercase text-[#2D4F2E] font-bold">
                  Malayalam Date: {date.malayalam}
                </p>
                <div className="flex items-center justify-center md:justify-start gap-2 text-xs sm:text-sm font-sans text-[#5C4A3E]">
                  <Clock className="w-3.5 h-3.5 text-[#B08B3E] shrink-0" />
                  <span>
                    Muhurtham: <strong className="text-[#7A1C24]">6:30 AM – 7:00 AM</strong>
                  </span>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-2 text-xs sm:text-sm font-sans text-[#5C4A3E]">
                  <MapPin className="w-3.5 h-3.5 text-[#B08B3E] shrink-0" />
                  <span>
                    {venues.thalikettu.name}, {venues.thalikettu.location}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
                <button
                  onClick={onExploreCeremony}
                  className="px-6 py-2.5 bg-[#7A1C24] hover:bg-[#5E141B] text-[#FFFDF7] font-sans text-xs tracking-[0.18em] uppercase font-bold transition-colors flex items-center gap-2 cursor-pointer border border-[#C59B38]/60"
                >
                  <span>View Invitation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={onExploreStory}
                  className="px-5 py-2.5 bg-[#FBF7EC] hover:bg-[#F2E9D5] text-[#2A1F18] border border-[#C59B38]/75 font-sans text-xs tracking-[0.16em] uppercase font-bold transition-colors cursor-pointer"
                >
                  Our Story
                </button>

                <a
                  href={getGoogleCalendarUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-sans text-[#2D4F2E] hover:text-[#7A1C24] font-bold underline underline-offset-4 ml-1"
                >
                  <BookmarkPlus className="w-3.5 h-3.5" />
                  <span>Save Date</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="kasavu-zari-strip w-full" />
      </motion.div>
    </section>
  );
};
