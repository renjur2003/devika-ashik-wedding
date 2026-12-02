import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, MapPin, Heart, Phone, Navigation, Send, MessageCircle, CheckCircle2, User, Users, Share2, Copy, Check } from 'lucide-react';
import { weddingData } from '../../data/weddingData';
import { GaneshaMotif, GlowingNilavilakku, KeralaParaMotif, KeralaThaliDivider, MullappooKurutholaAccent, CornerOrnament } from '../common/DecorativeMotifs';
import { triggerRoyalConfetti } from '../../utils/confettiExplosion';
import { doorSound } from '../../utils/doorSound';
import { getShareUrl, getWhatsAppShareUrl, shareInvitationWithImage } from '../../utils/shareHelper';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPassed: boolean;
}

export const PageThreeCeremony: React.FC = () => {
  const { bride, groom, date, venues, contact, sharingHappiness } = weddingData;

  const targetEpoch = Date.parse(date.isoDateTimeIST);

  const calculateTimeLeft = (): TimeLeft => {
    const now = Date.now();
    const diff = targetEpoch - now;
    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isPassed: true };
    }
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((diff % (1000 * 60)) / 1000),
      isPassed: false,
    };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());
  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, [targetEpoch]);

  const [guestName, setGuestName] = useState('');
  const [guestCount, setGuestCount] = useState('1');
  const [attending, setAttending] = useState('yes');
  const [blessingMessage, setBlessingMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [hasSentLove, setHasSentLove] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleShareInvitation = async () => {
    const result = await shareInvitationWithImage();
    if (result === 'copied') {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(getShareUrl());
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleRSVPSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    setSubmitted(true);
    triggerRoyalConfetti();
  };

  const handleSendLove = () => {
    setHasSentLove(true);
    doorSound.playTempleBell();
    triggerRoyalConfetti();
  };

  const generateWhatsAppMessage = () => {
    const text =
      `*Wedding Attendance Reply for Devika & Ashish (26.12.2026)*\n` +
      `👤 Guest Name: ${guestName || 'Well-wisher'}\n` +
      `👥 Attending: ${attending === 'yes' ? 'Joyfully Attending' : 'Sending Blessings from Afar'}\n` +
      `🔢 Number of Guests: ${guestCount}\n` +
      (blessingMessage ? `💌 Message: "${blessingMessage}"` : '');
    return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section
      id="ceremony-section"
      className="relative w-full py-16 sm:py-24 px-4 sm:px-8 bg-ceremony-pattern text-[#2A1F18] overflow-hidden"
    >
      <div className="max-w-4xl w-full mx-auto relative z-10 space-y-12">
        {/* OFFICIAL KERALA VIVAHA PATRIKA CARD */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85 }}
          className="relative bg-patrika-watermark border border-[#C59B38]/75 shadow-[0_24px_65px_rgba(42,31,24,0.14)] overflow-hidden"
        >
          <div className="kasavu-zari-strip w-full" />

          <div className="relative p-7 sm:p-12 md:p-14">
            <div className="absolute inset-2.5 sm:inset-4 border border-[#C59B38]/30 pointer-events-none" />
            <div className="hidden sm:block absolute top-4 left-4 pointer-events-none"><MullappooKurutholaAccent /></div>
            <div className="hidden sm:block absolute top-4 right-4 pointer-events-none"><MullappooKurutholaAccent flip /></div>
            <div className="sm:hidden absolute top-4 left-4 opacity-75 pointer-events-none"><CornerOrnament position="top-left" size={24} color="#B08B3E" /></div>
            <div className="sm:hidden absolute top-4 right-4 opacity-75 pointer-events-none"><CornerOrnament position="top-right" size={24} color="#B08B3E" /></div>
            <div className="absolute bottom-4 left-4 opacity-75 pointer-events-none"><CornerOrnament position="bottom-left" size={28} color="#B08B3E" /></div>
            <div className="absolute bottom-4 right-4 opacity-75 pointer-events-none"><CornerOrnament position="bottom-right" size={28} color="#B08B3E" /></div>

            {/* Sacred Nilavilakku, Para & Ganesha Header */}
            <div className="text-center space-y-2 mb-6">
              <div className="flex items-center justify-center gap-3 sm:gap-5">
                <GlowingNilavilakku size={26} />
                <KeralaParaMotif size={36} />
                <GaneshaMotif size={48} color="#7A1C24" />
                <KeralaParaMotif size={36} />
                <GlowingNilavilakku size={26} />
              </div>
              <p className="text-[11px] sm:text-xs font-sans tracking-[0.26em] uppercase text-[#7A1C24] font-bold">
                WITH THE BLESSINGS OF OUR PARENTS
              </p>
            </div>

            <KeralaThaliDivider className="my-3" />

            {/* Bride & Groom Lineage */}
            <div className="text-center space-y-4 my-6">
              <div className="space-y-1">
                <h3 className="font-editorial text-3xl sm:text-4xl text-[#2A1F18] font-semibold tracking-wide">
                  {bride.name}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#3A2C23]">
                  <span className="font-bold text-[#7A1C24]">Daughter of: </span>
                  {bride.parents}
                </p>
              </div>

              <div className="flex items-center justify-center gap-4 py-1">
                <div className="h-[1px] w-16 sm:w-24 bg-[#C59B38]/75" />
                <span className="font-calligraphy text-3xl sm:text-4xl text-[#7A1C24]">weds</span>
                <div className="h-[1px] w-16 sm:w-24 bg-[#C59B38]/75" />
              </div>

              <div className="space-y-1">
                <h3 className="font-editorial text-3xl sm:text-4xl text-[#2A1F18] font-semibold tracking-wide">
                  {groom.name}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#3A2C23]">
                  <span className="font-bold text-[#7A1C24]">Son of: </span>
                  {groom.parents}
                </p>
              </div>
            </div>

            {/* Date & Muhurtham Strip */}
            <div className="my-7 py-5 border-y-2 border-[#C59B38]/55 text-center space-y-1.5 bg-[#FBF7EC]">
              <div className="flex items-center justify-center gap-2 text-[#2A1F18]">
                <Calendar className="w-4 h-4 text-[#7A1C24]" />
                <span className="font-editorial text-lg sm:text-xl font-bold tracking-wider uppercase">
                  {date.dayOfWeek.toUpperCase()}, {date.gregorian.toUpperCase()}
                </span>
              </div>
              <p className="font-sans text-xs text-[#2D4F2E] font-bold tracking-widest uppercase">
                Malayalam Date: {date.malayalam}
              </p>
            </div>

            {/* Two Typographic Venue Columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-0 my-6">
              <div className="sm:pr-6 sm:border-r sm:border-[#C59B38]/35 text-center sm:text-left space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-sans tracking-[0.2em] uppercase font-bold text-[#7A1C24]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>THALIKETTU CEREMONY</span>
                </div>
                <p className="font-editorial text-lg text-[#2A1F18] font-semibold">
                  {venues.thalikettu.name}
                </p>
                <p className="font-sans text-xs text-[#5C4A3E]">{venues.thalikettu.location}</p>
                <p className="font-sans text-xs text-[#7A1C24] font-semibold">Time: 6:30 AM – 7:00 AM</p>
                <a
                  href={venues.thalikettu.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pt-2 inline-flex items-center gap-1.5 text-xs font-sans text-[#2D4F2E] hover:text-[#7A1C24] font-bold underline underline-offset-4"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Directions (Google Maps)</span>
                </a>
              </div>

              <div className="sm:pl-8 text-center sm:text-left space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-sans tracking-[0.2em] uppercase font-bold text-[#2D4F2E]">
                  <Heart className="w-3.5 h-3.5" />
                  <span>WEDDING CELEBRATION</span>
                </div>
                <p className="font-editorial text-lg text-[#2A1F18] font-semibold">
                  {venues.celebration.name}
                </p>
                <p className="font-sans text-xs text-[#5C4A3E]">{venues.celebration.location}</p>
                <p className="font-sans text-xs text-[#5C4A3E] font-medium">Wedding Feast (Sadhya)</p>
                <p className="font-sans text-xs text-[#7A1C24] font-semibold">Time: 10:30 AM – 11:30 AM</p>
                <a
                  href={venues.celebration.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pt-2 inline-flex items-center gap-1.5 text-xs font-sans text-[#2D4F2E] hover:text-[#7A1C24] font-bold underline underline-offset-4"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Directions (Google Maps)</span>
                </a>
              </div>
            </div>

            {/* Contact Footer */}
            <div className="mt-6 pt-4 border-t border-[#C59B38]/35 flex flex-col sm:flex-row items-center justify-between text-xs font-sans text-[#3A2C23] gap-2">
              <a
                href={`tel:${contact.phone}`}
                className="flex items-center gap-1.5 text-[#2A1F18] hover:text-[#7A1C24] font-bold"
              >
                <Phone className="w-3.5 h-3.5 text-[#7A1C24]" />
                <span>Contact: {contact.phoneFormatted}</span>
              </a>
              <span className="font-romantic italic text-sm text-[#5C4A3E] font-medium">
                {sharingHappiness}
              </span>
            </div>
          </div>

          <div className="kasavu-zari-strip w-full" />
        </motion.div>

        {/* CLASSIC INLINE COUNTDOWN STRIP */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-[#FFFDF7] border border-[#C59B38]/65 p-7 sm:p-10 shadow-[0_18px_45px_rgba(42,31,24,0.10)] text-center"
        >
          <p className="text-[11px] font-sans tracking-[0.25em] uppercase text-[#7A1C24] font-bold mb-1">
            Counting Down To Forever
          </p>
          <h3 className="font-editorial text-2xl sm:text-3xl text-[#2A1F18] font-semibold">
            Until The Auspicious Muhurtham
          </h3>

          <div className="grid grid-cols-4 max-w-md mx-auto my-6 divide-x divide-[#C59B38]/40">
            {[
              { label: 'Days', val: timeLeft.days },
              { label: 'Hours', val: timeLeft.hours },
              { label: 'Mins', val: timeLeft.minutes },
              { label: 'Secs', val: timeLeft.seconds },
            ].map((c) => (
              <div key={c.label} className="px-2 py-2 flex flex-col items-center">
                <span className="font-editorial text-2xl sm:text-4xl font-semibold text-[#2A1F18]">
                  {String(c.val).padStart(2, '0')}
                </span>
                <span className="text-[10px] font-sans tracking-widest uppercase text-[#7A1C24] mt-1 font-bold">
                  {c.label}
                </span>
              </div>
            ))}
          </div>

          <a
            href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Devika+%26+Ashish+Wedding&dates=20261226T010000Z/20261226T020000Z&details=Wedding+of+Devika+and+Ashish.+Thalikettu+at+Sree+Krishna+Temple,+Guruvayur+and+Celebration+at+Celebration+Convention+Centre,+Anthikad.&location=Sree+Krishna+Temple,+Guruvayur"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 border border-[#C59B38]/75 bg-[#FBF7EC] hover:bg-[#7A1C24] text-[#2A1F18] hover:text-white text-xs font-sans tracking-wider uppercase transition-colors font-bold"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Add to Calendar</span>
          </a>
        </motion.div>

        {/* ATTENDANCE SLIP & CONTACT */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-[#FFFDF7] border border-[#C59B38]/65 p-7 sm:p-10 shadow-[0_18px_45px_rgba(42,31,24,0.10)] text-center space-y-6"
        >
          <div>
            <span className="text-[11px] font-sans tracking-[0.25em] uppercase text-[#7A1C24] font-bold block mb-1">
              Join Our Celebration
            </span>
            <h3 className="font-editorial text-2xl sm:text-3xl text-[#2A1F18] font-semibold">
              Your Presence Makes Our Day Complete
            </h3>
            <p className="font-romantic italic text-base text-[#5C4A3E] mt-1">
              "We would be delighted to celebrate this special moment with you."
            </p>
          </div>

          {/* Quick Contact Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto">
            <a
              href={`tel:${contact.phone}`}
              className="flex items-center justify-center gap-2 p-3 border border-[#C59B38]/60 bg-[#FBF7EC] hover:bg-[#F1E8D8] text-[#2A1F18] text-xs sm:text-sm font-sans font-bold transition-colors"
            >
              <Phone className="w-4 h-4 text-[#7A1C24]" />
              <span>Call Family ({contact.phoneFormatted})</span>
            </a>

            <a
              href={`https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
                'Hello! We are looking forward to attending the wedding of Devika & Ashish on 26 December 2026.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-3 border border-[#25D366]/45 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#128C7E] text-xs sm:text-sm font-sans font-bold transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>Message on WhatsApp</span>
            </a>
          </div>

          {/* Attendance Form */}
          <div className="max-w-lg mx-auto text-left pt-2">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <form onSubmit={handleRSVPSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-sans tracking-wider uppercase text-[#5C4A3E] font-bold mb-1">
                      Your Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#B08B3E] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="e.g. Anand &amp; Family"
                        className="w-full pl-10 pr-4 py-2.5 border-0 border-b-2 border-[#C59B38]/55 bg-transparent focus:bg-[#FBF7EC]/40 focus:outline-none focus:border-[#7A1C24] text-base sm:text-sm transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-sans tracking-wider uppercase text-[#5C4A3E] font-bold mb-1">
                        Will You Attend?
                      </label>
                      <select
                        value={attending}
                        onChange={(e) => setAttending(e.target.value)}
                        className="w-full px-3 py-2.5 border-0 border-b-2 border-[#C59B38]/55 bg-transparent focus:bg-[#FBF7EC]/40 focus:outline-none focus:border-[#7A1C24] text-base sm:text-sm transition-colors"
                      >
                        <option value="yes">Joyfully Attending</option>
                        <option value="remote">Blessings From Afar</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-sans tracking-wider uppercase text-[#5C4A3E] font-bold mb-1">
                        Number of Guests
                      </label>
                      <div className="relative">
                        <Users className="w-4 h-4 text-[#B08B3E] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="number"
                          min="1"
                          max="10"
                          value={guestCount}
                          onChange={(e) => setGuestCount(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 border-0 border-b-2 border-[#C59B38]/55 bg-transparent focus:bg-[#FBF7EC]/40 focus:outline-none focus:border-[#7A1C24] text-base sm:text-sm transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-sans tracking-wider uppercase text-[#5C4A3E] font-bold mb-1">
                      Warm Blessings / Wishes (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={blessingMessage}
                      onChange={(e) => setBlessingMessage(e.target.value)}
                      placeholder="Write a warm note for Devika &amp; Ashish..."
                      className="w-full px-3 py-2.5 border-0 border-b-2 border-[#C59B38]/55 bg-transparent focus:bg-[#FBF7EC]/40 focus:outline-none focus:border-[#7A1C24] text-base sm:text-sm transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#7A1C24] hover:bg-[#5E141B] text-white font-sans text-xs tracking-[0.2em] uppercase font-bold shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer border border-[#C59B38]/60"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Confirm Attendance</span>
                  </button>
                </form>
              ) : (
                <div className="text-center py-4 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#FBF7EC] border border-[#C59B38]/60 text-[#7A1C24] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-editorial text-2xl text-[#2A1F18]">Thank You, {guestName}!</h4>
                  <p className="font-romantic italic text-base text-[#5C4A3E]">
                    Your attendance reply has been recorded. We look forward to celebrating with you!
                  </p>
                  <a
                    href={generateWhatsAppMessage()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#25D366] text-white font-sans text-xs tracking-wider uppercase font-semibold shadow-md transition-colors hover:bg-[#1EBE5D]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp to Family</span>
                  </a>
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Send Love & Share Invitation */}
          <div className="pt-5 border-t border-[#C59B38]/35 text-center space-y-4">
            <button
              onClick={handleSendLove}
              className="inline-flex items-center gap-2 px-6 py-2.5 border border-[#7A1C24]/50 bg-[#FBF7EC] hover:bg-[#7A1C24] text-[#7A1C24] hover:text-white text-xs font-sans font-bold tracking-wider uppercase transition-colors cursor-pointer"
            >
              <Heart className={`w-4 h-4 ${hasSentLove ? 'fill-current' : ''}`} />
              <span>{hasSentLove ? 'Love & Blessings Sent! ❤️' : 'Send Love to Devika & Ashish'}</span>
            </button>

            <div className="pt-3 border-t border-[#C59B38]/20">
              <p className="text-[11px] font-sans tracking-[0.2em] uppercase text-[#5C4A3E] font-bold mb-3">
                Share This Wedding Invitation
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={handleShareInvitation}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#7A1C24] hover:bg-[#5E141B] text-[#FFFDF7] border border-[#C59B38]/60 text-xs font-sans font-bold tracking-wider uppercase transition-colors cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share Invitation</span>
                </button>

                <a
                  href={getWhatsAppShareUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#128C7E] border border-[#25D366]/45 text-xs font-sans font-bold tracking-wider uppercase transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FBF7EC] hover:bg-[#F1E8D8] text-[#2A1F18] border border-[#C59B38]/60 text-xs font-sans font-bold tracking-wider uppercase transition-colors cursor-pointer"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-[#2D4F2E]" /> : <Copy className="w-3.5 h-3.5 text-[#8A6518]" />}
                  <span>{copiedLink ? 'Link Copied!' : 'Copy Link'}</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Footer Credits */}
        <footer className="text-center pt-6 pb-4">
          <p className="font-editorial text-xl text-[#2A1F18] font-semibold">
            Devika <span className="font-calligraphy text-2xl text-[#7A1C24]">&amp;</span> Ashish
          </p>
          <p className="font-sans text-[11px] tracking-widest uppercase text-[#2D4F2E] font-bold mt-1">
            26 . 12 . 2026 • Guruvayur &amp; Anthikad
          </p>
          <p className="font-romantic italic text-xs text-[#5C4A3E] mt-2">
            {weddingData.sharingHappiness}
          </p>
        </footer>
      </div>
    </section>
  );
};
