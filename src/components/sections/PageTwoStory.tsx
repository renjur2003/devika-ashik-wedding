import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, BookOpen, Maximize2, X } from 'lucide-react';
import { weddingData } from '../../data/weddingData';
import { FloralDivider, CornerOrnament } from '../common/DecorativeMotifs';

interface PageTwoStoryProps {
  onContinueToCeremony: () => void;
}

export const PageTwoStory: React.FC<PageTwoStoryProps> = ({ onContinueToCeremony }) => {
  const [selectedPhoto, setSelectedPhoto] = useState<{ src: string; title: string; subtitle: string } | null>(null);

  const featuredMoment = {
    title: 'Devika & Ashish',
    subtitle: 'Stepping Into Forever Together',
    image: '/images/couple-02-maroon-saree.jpg',
    objectPos: 'object-top',
  };

  return (
    <section
      id="story-section"
      className="relative w-full py-20 px-4 sm:px-6 text-[#242D23] overflow-hidden"
      style={{
        background: 'linear-gradient(165deg, #EEF3EB 0%, #FAF6EE 55%, #F7ECE9 100%)',
      }}
    >
      {/* Soft Botanical Silk Ambient Glows */}
      <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-[#8FA88B]/18 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-[#E8A598]/22 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full border border-[#C5A869]/15 pointer-events-none" />

      <div className="max-w-4xl w-full mx-auto relative z-10">

        {/* Simple Minimal Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 space-y-2"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 border border-[#C5A869]/45 shadow-sm text-[#364B33] text-xs font-sans tracking-[0.2em] uppercase font-bold">
            <BookOpen className="w-3.5 h-3.5 text-[#B8566B]" />
            <span>Chapter 02 • Our Journey</span>
          </div>

          <h2 className="font-editorial text-3xl sm:text-5xl text-[#263824] font-semibold tracking-wide">
            From Schoolmates to Soulmates
          </h2>

          <p className="font-calligraphy text-3xl sm:text-4xl text-[#B8566B] pt-0.5">
            Two hearts. One journey. A lifetime of love.
          </p>

          <FloralDivider className="mt-2 opacity-75" color="#7D9879" />
        </motion.div>

        {/* Simple, Modern Editorial Split Card — Single Middle Image + Matching Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[2rem] bg-[#FFFDF9]/95 backdrop-blur-md border border-[#C5A869]/50 shadow-[0_24px_60px_rgba(54,75,51,0.12)] p-6 sm:p-10 overflow-hidden"
        >
          {/* Top Pastel Silk Accent Bar */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#8FA88B] via-[#C5A869] to-[#E8A598] opacity-85" />
          <div className="absolute top-4 left-3.5 opacity-55 pointer-events-none"><CornerOrnament position="top-left" size={24} color="#C5A869" /></div>
          <div className="absolute top-4 right-3.5 opacity-55 pointer-events-none"><CornerOrnament position="top-right" size={24} color="#C5A869" /></div>
          <div className="absolute bottom-3 left-3.5 opacity-55 pointer-events-none"><CornerOrnament position="bottom-left" size={24} color="#C5A869" /></div>
          <div className="absolute bottom-3 right-3.5 opacity-55 pointer-events-none"><CornerOrnament position="bottom-right" size={24} color="#C5A869" /></div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left: Single Middle Image in Clean Arch Frame */}
            <div className="md:col-span-5 flex justify-center">
              <div
                onClick={() =>
                  setSelectedPhoto({
                    src: featuredMoment.image,
                    title: featuredMoment.title,
                    subtitle: featuredMoment.subtitle,
                  })
                }
                className="relative w-full max-w-[300px] aspect-[4/5] rounded-t-[150px] rounded-b-2xl overflow-hidden bg-[#F6F8F5] border-2 border-[#C5A869]/60 shadow-[0_18px_40px_rgba(184,86,107,0.16)] cursor-pointer group"
              >
                <img
                  src={featuredMoment.image}
                  alt={featuredMoment.title}
                  loading="eager"
                  decoding="async"
                  className={`w-full h-full object-cover ${featuredMoment.objectPos} transition-transform duration-700 group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-50 group-hover:opacity-25 transition-opacity" />

                <div className="absolute top-4 right-4 p-2 rounded-full bg-white/90 backdrop-blur-md text-[#263824] opacity-0 group-hover:opacity-100 transition-opacity shadow">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>

                <div className="absolute bottom-3 inset-x-0 text-center pointer-events-none">
                  <span className="px-3 py-1 rounded-full bg-black/35 backdrop-blur-sm text-[10px] tracking-widest uppercase font-sans text-white font-semibold">
                    Tap to view photo
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Simple Matching Story Text */}
            <div className="md:col-span-7 text-center md:text-left space-y-5 px-1 sm:px-2">
              <div className="inline-flex items-center gap-2 text-xs font-sans tracking-[0.22em] uppercase text-[#B8566B] font-bold">
                <Heart className="w-3.5 h-3.5 fill-[#B8566B] text-[#B8566B]" />
                <span>{featuredMoment.subtitle}</span>
              </div>

              <h3 className="font-editorial text-2xl sm:text-3xl text-[#263824] font-semibold leading-snug">
                Dressed in Tradition, United for Life
              </h3>

              <div className="space-y-3 font-romantic text-lg sm:text-xl text-[#2F372E]/90 leading-relaxed italic md:border-l-2 md:border-[#E8A598]/60 md:pl-5">
                <p>
                  "Before forever, there was a classroom — little glances, shared smiles, and a quiet bond that grew stronger through every season of life."
                </p>
                <p>
                  "Now, wrapped in festive warmth and the blessings of our families, we step hand in hand into a lifetime of love and togetherness."
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
                <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#EEF3EB] to-[#FBF2F0] border border-[#C5A869]/45 text-xs font-sans font-bold tracking-wider uppercase text-[#364B33]">
                  {weddingData.date.gregorian} • Guruvayur
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Transition Button to Page 3 */}
        <div className="mt-10 text-center">
          <button
            onClick={onContinueToCeremony}
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#5F7D5B] to-[#749170] hover:from-[#526E4E] hover:to-[#668262] text-white font-sans text-xs tracking-wider uppercase font-bold shadow-[0_8px_22px_rgba(95,125,91,0.32)] hover:shadow-lg transition-all inline-flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Proceed to Ceremony &amp; Invitation</span>
          </button>
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-5 right-5 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-xl max-h-[85vh] flex flex-col items-center"
            >
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                className="max-h-[75vh] w-auto rounded-2xl shadow-2xl border-2 border-white/20 object-contain"
              />
              <div className="mt-3 text-center text-white">
                <h4 className="font-editorial text-2xl text-[#E5C992]">{selectedPhoto.title}</h4>
                <p className="font-romantic italic text-sm text-white/80">{selectedPhoto.subtitle}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
