import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { weddingData } from '../../data/weddingData';
import { CornerOrnament, GlowingNilavilakku, KeralaThaliDivider } from '../common/DecorativeMotifs';

interface PageTwoStoryProps {
  onContinueToCeremony: () => void;
}

export const PageTwoStory: React.FC<PageTwoStoryProps> = ({ onContinueToCeremony }) => {
  return (
    <section
      id="story-section"
      className="relative w-full py-16 sm:py-24 px-4 sm:px-8 bg-botanical-pattern text-[#2A1F18] overflow-hidden"
    >
      {/* Kerala Kasavu Heritage Story Card (No Repeated Photo) */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.85 }}
        className="relative z-10 max-w-5xl mx-auto bg-patrika-watermark border border-[#C59B38]/70 shadow-[0_20px_55px_rgba(42,31,24,0.12)] overflow-hidden"
      >
        <div className="kasavu-zari-strip w-full" />

        <div className="relative p-7 sm:p-12 md:p-14">
          <div className="absolute inset-2.5 sm:inset-4 border border-[#C59B38]/30 pointer-events-none" />
          <div className="absolute top-4 left-4 opacity-65 pointer-events-none">
            <CornerOrnament position="top-left" size={24} color="#B08B3E" />
          </div>
          <div className="absolute bottom-4 right-4 opacity-65 pointer-events-none">
            <CornerOrnament position="bottom-right" size={24} color="#B08B3E" />
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
            {/* Left Column: Heading & Chapter */}
            <div className="md:col-span-5 text-center md:text-left space-y-3 md:border-r md:border-[#C59B38]/35 md:pr-8">
              <div className="inline-flex items-center gap-2 text-[11px] font-sans tracking-[0.26em] uppercase text-[#7A1C24] font-bold">
                <GlowingNilavilakku size={16} />
                <span>Chapter II • Our Story</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#2A1F18] font-semibold leading-tight">
                From Schoolmates to Soulmates
              </h2>
              <p className="font-calligraphy text-3xl text-[#8A6518] pt-1">
                Two hearts, one journey.
              </p>
              <p className="text-xs font-sans tracking-[0.2em] uppercase text-[#2D4F2E] font-bold pt-2">
                {weddingData.date.gregorian} • Guruvayur
              </p>
            </div>

            {/* Right Column: Letterpress Story Note */}
            <div className="md:col-span-7 text-center md:text-left space-y-5">
              <div className="space-y-4 font-romantic text-lg sm:text-xl text-[#3A2C23] leading-relaxed italic">
                <p>
                  "Before forever, there was a classroom — little glances, shared smiles, and a quiet bond that grew stronger through every season of life."
                </p>
                <p>
                  "Surrounded by the blessings of our families, we step hand in hand into a lifetime of love and togetherness."
                </p>
              </div>

              <KeralaThaliDivider className="md:justify-start !py-0.5" />

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#C59B38]/30">
                <span className="font-editorial text-xl sm:text-2xl text-[#7A1C24] font-semibold tracking-wide whitespace-nowrap pt-3">
                  — Devika <span className="font-calligraphy text-2xl sm:text-3xl font-normal">&amp;</span> Ashish
                </span>

                <button
                  onClick={onContinueToCeremony}
                  className="mt-2 sm:mt-3 inline-flex items-center gap-2 text-xs font-sans tracking-[0.18em] uppercase font-bold text-[#7A1C24] hover:text-[#2D4F2E] transition-colors cursor-pointer"
                >
                  <span>Proceed to Ceremony &amp; Invitation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="kasavu-zari-strip w-full" />
      </motion.div>
    </section>
  );
};
