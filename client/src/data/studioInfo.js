export const STUDIO_INFO = {
  brand: 'akmusic.com',
  shortName: 'AK Music',
  tagline: 'Music Studio • Video Production • Music Academy',
  address: 'Chota Bhagara, Porvanchal Chauraha, Prayagraj 211002',
  city: 'Prayagraj, Uttar Pradesh',
  hours: 'Mon – Sun • 9:00 AM – 9:00 PM',
  phones: [
    {
      raw: '7021699393',
      display: '+91 70216 99393',
      label: 'Studio Booking & WhatsApp',
    },
    {
      raw: '9454220102',
      display: '+91 94542 20102',
      label: 'Music Classes & Production',
    },
  ],
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Purvanchal+Chauraha,+Chota+Baghada,+Prayagraj,+Uttar+Pradesh+211002',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Purvanchal%20Chauraha%2C%20Chota%20Baghada%2C%20Prayagraj%2C%20Uttar%20Pradesh%20211002&t=&z=17&ie=UTF8&iwloc=&output=embed',
};

export function makeWhatsAppUrl(phoneRaw, message) {
  const digits = phoneRaw.replace(/\D/g, '');
  const fullNumber = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${fullNumber}?text=${encodeURIComponent(message)}`;
}

export const FALLBACK_SERVICES = [
  {
    slug: 'music-recording',
    title: 'Music Recording',
    category: 'audio',
    price: 1500,
    unit: 'per hour',
    priceLabel: '₹1,500',
    shortDescription:
      'Acoustically treated vocal & instrument booth with condenser mics, live tracking, and clean mixing & mastering.',
    turnaround: '24–48 hrs',
    popular: true,
    features: [
      'Broadcast-grade condenser microphones',
      'Vocal pitch correction & noise cleanup',
      'Basic stereo mix & master export (WAV/MP3)',
      'Dedicated sound engineer included',
    ],
  },
  {
    slug: 'album-background-music',
    title: 'Album Background Music',
    category: 'audio',
    price: 5000,
    unit: 'per track',
    priceLabel: '₹5,000',
    shortDescription:
      'Original musical arrangements, devotional/folk/indie album scoring, rhythmic programming, and cinema-grade BGM.',
    turnaround: '3–5 days',
    popular: true,
    features: [
      'Custom melody & chord arrangement',
      'Live percussion, keys & synth layers',
      'Full track stem delivery + mastered mix',
      '2 revision rounds included',
    ],
  },
  {
    slug: 'dubbing',
    title: 'Dubbing & Voice-Over',
    category: 'audio',
    price: 1200,
    unit: 'per hour',
    priceLabel: '₹1,200',
    shortDescription:
      'Frame-accurate lip-sync dubbing for short films, YouTube videos, documentaries, audiobooks, and reels.',
    turnaround: 'Same day / 24 hrs',
    popular: false,
    features: [
      'Silent isolated vocal booth',
      'Video-synced recording playback',
      'Dialogue EQ, compression & broadcast loudness',
      'Hindi, Bhojpuri, English & regional scripts',
    ],
  },
  {
    slug: 'advertisement-recording',
    title: 'Advertisement Recording',
    category: 'commercial',
    price: 2500,
    unit: 'per ad spot',
    priceLabel: '₹2,500',
    shortDescription:
      'Catchy radio jingles, local business promos, election/event announcements, and crisp commercial voice-overs.',
    turnaround: '24 hrs',
    popular: true,
    features: [
      'Voice-over direction & script pacing',
      'Licensed/original background jingle bed',
      'SFX transitions & broadcast mastering',
      'Formats ready for FM, WhatsApp, IG & YouTube',
    ],
  },
  {
    slug: 'video-editing',
    title: 'Video Editing',
    category: 'video',
    price: 3500,
    unit: 'per video',
    priceLabel: '₹3,500',
    shortDescription:
      'Story-driven cuts, color grading, title graphics, beat-synced music video edits, and high-retention social reels.',
    turnaround: '2–4 days',
    popular: false,
    features: [
      '4K timeline editing & seamless transitions',
      'Cinematic color correction & grading',
      'Kinetic lyrics, titles & lower-thirds',
      'Audio sync & final 16:9 / 9:16 exports',
    ],
  },
  {
    slug: 'shooting',
    title: 'Shooting (Music & Event)',
    category: 'video',
    price: 6500,
    unit: 'per day',
    priceLabel: '₹6,500',
    shortDescription:
      'Indoor studio & outdoor location 4K camera coverage for music videos, cover songs, promos, and live performances.',
    turnaround: 'Schedule based',
    popular: false,
    features: [
      'Mirrorless 4K cinema camera & prime lenses',
      'Gimbal stabilization & creative lighting kit',
      'On-location audio capture sync',
      'Raw footage handoff or bundled edit option',
    ],
  },
  {
    slug: 'shortfilm-shooting',
    title: 'Shortfilm Shooting',
    category: 'video',
    price: 12000,
    unit: 'starting / project',
    priceLabel: '₹12,000',
    shortDescription:
      'End-to-end short film production with cinematography, direction assistance, boom audio, and scene lighting.',
    turnaround: '2–5 shoot days',
    popular: true,
    features: [
      'Multi-angle cinematic shot planning',
      'Directional boom & lapel dialogue recording',
      '3-point studio / portable outdoor lighting',
      'Festival-ready editing & BGM add-on available',
    ],
  },
  {
    slug: 'film',
    title: 'Film Production & Scoring',
    category: 'video',
    price: 45000,
    unit: 'starting / project',
    priceLabel: '₹45,000',
    shortDescription:
      'Complete regional/independent film package covering pre-production audio, full shoot support, dubbing, BGM & DI edit.',
    turnaround: 'Custom timeline',
    popular: false,
    features: [
      'Dedicated crew & multi-day camera unit',
      'Complete song recording & background score',
      'Full cast dubbing & foley sound design',
      'Theatrical / OTT mastering & trailer cut',
    ],
  },
];

export const FALLBACK_CLASSES = [
  {
    slug: 'vocal-training',
    title: 'Vocal & Singing Classes',
    level: 'Beginner to Advanced',
    duration: '3 days / week',
    monthlyFee: 1200,
    feeLabel: '₹1,200 / month',
    schedule: 'Morning 7–10 AM • Evening 4–8 PM',
    description:
      'Build pitch stability, breath control, sur-taal foundation, and mic confidence across Hindustani Classical, Bollywood, and devotional singing.',
  },
  {
    slug: 'guitar',
    title: 'Acoustic & Electric Guitar',
    level: 'All Levels',
    duration: '3 days / week',
    monthlyFee: 1500,
    feeLabel: '₹1,500 / month',
    schedule: 'Tue / Thu / Sat • 4–8 PM',
    description:
      'Master open chords, barre transitions, strumming grooves, fingerstyle, and lead improvisation with popular Hindi & English songs.',
  },
  {
    slug: 'keyboard-piano',
    title: 'Keyboard & Piano',
    level: 'Beginner to Intermediate',
    duration: '3 days / week',
    monthlyFee: 1500,
    feeLabel: '₹1,500 / month',
    schedule: 'Mon / Wed / Fri • 4–8 PM',
    description:
      'Learn two-hand coordination, scales, chord inversions, notation, and live accompaniment for stage and studio arranging.',
  },
  {
    slug: 'tabla-harmonium',
    title: 'Tabla, Dholak & Harmonium',
    level: 'Traditional & Modern',
    duration: '3 days / week',
    monthlyFee: 1000,
    feeLabel: '₹1,000 / month',
    schedule: 'Morning 7–10 AM • Evening 5–8 PM',
    description:
      'Authentic Prayagraj guru-shishya guidance covering Taal cycles, Kayda, Rela, bhajan patterns, and harmonium accompaniment.',
  },
  {
    slug: 'music-production',
    title: 'Music Production & Mixing',
    level: 'Intermediate',
    duration: '2 days / week',
    monthlyFee: 3000,
    feeLabel: '₹3,000 / month',
    schedule: 'Weekend & Evening Batches',
    description:
      'Hands-on DAW workflow inside our live control room covering beat making, vocal recording, EQ/compression, and track mastering.',
  },
];
