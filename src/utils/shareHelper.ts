import { weddingData } from '../data/weddingData';

export const getShareUrl = (): string => {
  if (typeof window !== 'undefined') {
    return `${window.location.origin}/`;
  }
  return '';
};

export const getShareMessage = (): string => {
  const url = getShareUrl();
  return (
    `With the blessings of Lord Guruvayurappan and our parents, we warmly invite you and your family to celebrate our wedding and bless us as we step into forever together. ✨\n\n` +
    `🪷 *${weddingData.bride.name.toUpperCase()} WEDS ${weddingData.groom.name.toUpperCase()}* 🪷\n` +
    `_${weddingData.tagline}_\n\n` +
    `🎉 *WEDDING CEREMONY*\n` +
    `📅 ${weddingData.date.dayOfWeek}, ${weddingData.date.gregorian}\n` +
    `⏰ Thalikettu: 6:30 AM – 7:00 AM (${weddingData.venues.thalikettu.name}, ${weddingData.venues.thalikettu.location})\n` +
    `🍛 Sadhya: 10:30 AM – 11:30 AM (${weddingData.venues.celebration.name}, ${weddingData.venues.celebration.location})\n\n` +
    `💌 *View Our Digital Invitation:*\n` +
    `${url}\n\n` +
    `Your presence, love, and blessings would mean so much to us. ❤️\n\n` +
    `With love & gratitude,\n` +
    `*${weddingData.bride.name} & ${weddingData.groom.name}*`
  );
};

export const getWhatsAppShareUrl = (): string => {
  return `https://wa.me/?text=${encodeURIComponent(getShareMessage())}`;
};

export const shareInvitationWithImage = async (): Promise<'shared' | 'copied'> => {
  const title = `🪷 DEVIKA WEDS ASHISH 🪷`;
  const text = getShareMessage();

  if (typeof navigator !== 'undefined' && navigator.share) {
    try {
      // Sharing text + link lets WhatsApp/social apps render the rich OG image preview card at the top
      await navigator.share({ title, text });
      return 'shared';
    } catch {
      // User cancelled or share failed; fall through to clipboard copy
    }
  }

  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    await navigator.clipboard.writeText(text);
  }
  return 'copied';
};
