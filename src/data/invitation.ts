import type { ImageMetadata } from 'astro';

import heroAdatCouple from '../assets/images/hero-adat-couple.jpg';
import heroWhiteUmbrella from '../assets/images/hero-white-umbrella.jpg';
import storyAdatGaze from '../assets/images/story-adat-gaze.jpg';
import storyAdatProfile from '../assets/images/story-adat-profile.jpg';
import galleryWhiteDrape from '../assets/images/gallery-white-drape.jpg';
import galleryWhiteIntimate from '../assets/images/gallery-white-intimate.jpg';
import galleryWhiteFormal from '../assets/images/gallery-white-formal.jpg';
import galleryWhiteSeated from '../assets/images/gallery-white-seated.jpg';

export interface PersonProfile {
  roleLabel: string;
  shortName: string;
  fullName: string;
  childOrder: string;
  parents: string;
  photo: ImageMetadata;
  photoAlt: string;
  objectPosition: string;
}

export interface LoveStoryChapter {
  period: string;
  title: string;
  story: string;
}

export interface InvitationEvent {
  id: string;
  title: string;
  dateLabel: string;
  startISO: string;
  endISO: string;
  timeLabel: string;
  venueName: string;
  address: string;
  mapsUrl: string;
}

export interface GalleryItem {
  id: string;
  src: ImageMetadata;
  alt: string;
  objectPosition: string;
}

export interface GiftAccount {
  id: string;
  provider: string;
  category: 'Transfer Bank' | 'Dompet Digital';
  accountNumberDisplay: string;
  accountNumberCopy: string;
  accountHolder: string;
}

export interface InvitationConfig {
  meta: {
    title: string;
    description: string;
    ogImage: string;
    monogram: string;
    dateShort: string;
    cityLabel: string;
  };
  cover: {
    eyebrow: string;
    headline: string;
    subtext: string;
    guestGreetingLabel: string;
    defaultGuestName: string;
    photo: ImageMetadata;
    photoAlt: string;
    ctaLabel: string;
  };
  opening: {
    arabicHeader: string;
    headline: string;
    quote: string;
    source: string;
    photo: ImageMetadata;
    photoAlt: string;
  };
  couple: {
    scriptLabel: string;
    sectionTitle: string;
    intro: string;
    groom: PersonProfile;
    bride: PersonProfile;
  };
  loveStory: {
    scriptLabel: string;
    sectionTitle: string;
    pullQuote: string;
    photo: ImageMetadata;
    photoAlt: string;
    objectPosition: string;
    chapters: LoveStoryChapter[];
  };
  countdown: {
    scriptLabel: string;
    headline: string;
    targetISO: string;
    monthLabel: string;
    year: number;
    monthIndex: number;
    highlightDay: number;
  };
  events: {
    scriptLabel: string;
    sectionTitle: string;
    subtitle: string;
    items: InvitationEvent[];
    mapsEmbedQuery: string;
    primaryMapsUrl: string;
  };
  gallery: {
    scriptLabel: string;
    sectionTitle: string;
    subtitle: string;
    items: GalleryItem[];
  };
  gifts: {
    scriptLabel: string;
    sectionTitle: string;
    subtitle: string;
    accounts: GiftAccount[];
  };
  wishes: {
    scriptLabel: string;
    sectionTitle: string;
    subtitle: string;
    whatsappNumber: string;
    recipientLabel: string;
    attendanceOptions: string[];
  };
  closing: {
    scriptLabel: string;
    headline: string;
    message: string;
    signature: string;
    familyNote: string;
    photo: ImageMetadata;
    photoAlt: string;
  };
  audio: {
    src: string;
    title: string;
  };
}

/**
 * PUSAT DATA UNDANGAN — BIVALDO & SILA
 * Undangan Pihak Sila (Khusus Rekan, Sahabat, & Muda-Mudi)
 */
export const invitation: InvitationConfig = {
  meta: {
    title: 'Undangan Pernikahan — Bivaldo & Sila',
    description:
      'Tanpa mengurangi rasa hormat, kami mengundang rekan, sahabat, dan muda-mudi untuk menghadiri acara pernikahan Bivaldo Aprian Munthe & Sila Ariska pada Rabu, 03 Februari 2027.',
    ogImage: '/og-cover.jpg',
    monogram: 'B & S',
    dateShort: '03 . 02 . 2027',
    cityLabel: 'Aek Ledong · Asahan',
  },

  cover: {
    eyebrow: 'Undangan Pernikahan',
    headline: 'Bivaldo & Sila',
    subtext: 'Rabu, 03 Februari 2027',
    guestGreetingLabel: 'Kepada Yth. Rekan / Sahabat / Muda-Mudi',
    defaultGuestName: 'Rekan & Sahabat Muda-Mudi',
    photo: heroWhiteUmbrella,
    photoAlt: 'Potret Bivaldo dan Sila dalam busana pengantin putih dengan payung kertas',
    ctaLabel: 'Buka Undangan',
  },

  opening: {
    arabicHeader: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ',
    headline: 'Bivaldo & Sila',
    quote:
      '“Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.”',
    source: 'Q.S. Ar-Rum : 21',
    photo: storyAdatGaze,
    photoAlt: 'Potret Bivaldo dan Sila dalam busana adat cokelat keemasan saling bertatap',
  },

  couple: {
    scriptLabel: 'Assalamu’alaikum Warahmatullahi Wabarakatuh',
    sectionTitle: 'Kedua Mempelai',
    intro:
      'Maha Suci Allah yang telah mempertemukan dua hati dalam ikatan suci pernikahan. Dengan memohon rahmat dan ridho-Nya, kami mengundang rekan, sahabat, serta muda-mudi sekalian pada acara pernikahan kami:',
    groom: {
      roleLabel: 'Mempelai Pria',
      shortName: 'Bivaldo',
      fullName: 'Bivaldo Aprian Munthe',
      childOrder: 'Putra Pertama dari',
      parents: 'Bapak Baktiar Halomoan Munthe & Ibu Misiani',
      photo: heroAdatCouple,
      photoAlt: 'Bivaldo Aprian Munthe bersama Sila Ariska dalam busana adat Nusantara cokelat berbordir emas',
      objectPosition: '50% 18%',
    },
    bride: {
      roleLabel: 'Mempelai Wanita',
      shortName: 'Sila',
      fullName: 'Sila Ariska',
      childOrder: 'Putri Terakhir dari',
      parents: 'Bapak Sunarto & Ibu Sunarti, S.H.',
      photo: galleryWhiteIntimate,
      photoAlt: 'Sila Ariska bersama Bivaldo dalam busana pengantin putih dan jas hitam',
      objectPosition: '50% 16%',
    },
  },

  loveStory: {
    scriptLabel: 'Perjalanan Cinta',
    sectionTitle: 'Kisah Kami',
    pullQuote: '“Karena cinta bukan tentang kesempurnaan, melainkan tentang saling bertahan.”',
    photo: galleryWhiteSeated,
    photoAlt: 'Potret kebersamaan Bivaldo dan Sila duduk berdampingan',
    objectPosition: '50% 18%',
    chapters: [
      {
        period: 'Tahun 2024',
        title: 'Awal Kisah',
        story:
          'Semua berawal pada tahun 2024, lelaki yang diam-diam menyimpan rasa sejak lama mencoba mengutarakan cintanya walaupun tidak ada jawaban satu kata pun, bahkan tidak pernah mendapatkan balasan pesan yang ia harapkan. Tetapi, perjuangannya tak pernah putus sampai di situ. Setahun lamanya dan berulang kali terus mencoba untuk berkomunikasi, yang pada akhirnya wanita itu luluh dengan apa yang ia lakukan.',
      },
      {
        period: 'Awal 2025',
        title: 'Pertemuan',
        story:
          'Awal 2025 kita bertemu, hari demi hari kita saling mengenal. Bukan hanya tentang bahagia, tetapi juga tentang perbedaan, luka, dan doa. Karena cinta bukan tentang kesempurnaan, melainkan tentang saling bertahan. Dengan keyakinan semakin kuat dan restu dari kedua orang tua, kami sepakat untuk berkomitmen sebagai langkah serius menuju masa depan bersama.',
      },
      {
        period: '03 Februari 2027',
        title: 'Komitmen',
        story:
          'Kini, dengan niat yang sama dan doa yang menyertai, kami memilih untuk menyempurnakan perjalanan ini dengan ikatan suci pernikahan. Sebagai awal baru untuk berbagi hidup, tumbuh, dan menua bersama.',
      },
    ],
  },

  countdown: {
    scriptLabel: 'Menuju Hari Bahagia',
    headline: 'Rabu, 03 Februari 2027',
    targetISO: '2027-02-03T08:00:00+07:00',
    monthLabel: 'Februari 2027',
    year: 2027,
    monthIndex: 1,
    highlightDay: 3,
  },

  events: {
    scriptLabel: 'Waktu & Tempat',
    sectionTitle: 'Rangkaian Acara',
    subtitle:
      'Kehadiran serta doa restu rekan-rekan muda-mudi dan sahabat sekalian merupakan kebahagiaan dan kehormatan yang sangat berarti bagi kami.',
    items: [
      {
        id: 'akad-nikah',
        title: 'Akad Nikah',
        dateLabel: 'Rabu, 03 Februari 2027',
        startISO: '2027-02-03T08:00:00+07:00',
        endISO: '2027-02-03T09:00:00+07:00',
        timeLabel: 'Pukul 08.00 – 09.00 WIB',
        venueName: 'Kediaman Mempelai Wanita',
        address:
          'Jln. Kesehatan, Gang Rumbiah, Dusun 5, Desa Ledong Barat, Kec. Aek Ledong, Kab. Asahan',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=Jalan+Kesehatan+Desa+Ledong+Barat+Aek+Ledong+Asahan',
      },
      {
        id: 'resepsi-pernikahan',
        title: 'Resepsi Pernikahan',
        dateLabel: 'Rabu, 03 Februari 2027',
        startISO: '2027-02-03T10:00:00+07:00',
        endISO: '2027-02-03T17:00:00+07:00',
        timeLabel: 'Pukul 10.00 WIB – Selesai',
        venueName: 'Kediaman Mempelai Wanita',
        address:
          'Jln. Kesehatan, Gang Rumbiah, Dusun 5, Desa Ledong Barat, Kec. Aek Ledong, Kab. Asahan',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=Jalan+Kesehatan+Desa+Ledong+Barat+Aek+Ledong+Asahan',
      },
    ],
    mapsEmbedQuery: 'Desa+Ledong+Barat,+Kecamatan+Aek+Ledong,+Kabupaten+Asahan',
    primaryMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Jalan+Kesehatan+Desa+Ledong+Barat+Aek+Ledong+Asahan',
  },

  gallery: {
    scriptLabel: 'Potret Kebersamaan',
    sectionTitle: 'Galeri Momen',
    subtitle: 'Lembaran kenangan dalam dua nuansa sebelum melangkah menuju hari suci.',
    items: [
      {
        id: 'galeri-1',
        src: heroWhiteUmbrella,
        alt: 'Potret Bivaldo dan Sila dengan payung kertas putih',
        objectPosition: '50% 18%',
      },
      {
        id: 'galeri-2',
        src: storyAdatGaze,
        alt: 'Bivaldo dan Sila berbusana adat cokelat berbordir emas saling menatap',
        objectPosition: '50% 20%',
      },
      {
        id: 'galeri-3',
        src: heroAdatCouple,
        alt: 'Potret penuh Bivaldo dan Sila mengenakan busana adat cokelat tua dan emas',
        objectPosition: '50% 15%',
      },
      {
        id: 'galeri-4',
        src: galleryWhiteIntimate,
        alt: 'Potret dekat Bivaldo dan Sila berpegangan tangan dengan mawar merah di saku jas',
        objectPosition: '50% 15%',
      },
      {
        id: 'galeri-5',
        src: storyAdatProfile,
        alt: 'Bivaldo dan Sila saling berhadapan dalam busana adat di bawah sorot lampu hangat',
        objectPosition: '50% 20%',
      },
      {
        id: 'galeri-6',
        src: galleryWhiteDrape,
        alt: 'Siluet menyamping Bivaldo dan Sila dengan payung kertas di bawah tirai tulle putih',
        objectPosition: '50% 16%',
      },
      {
        id: 'galeri-7',
        src: galleryWhiteSeated,
        alt: 'Pose duduk Bivaldo dan Sila di kursi dengan payung kertas putih',
        objectPosition: '50% 18%',
      },
      {
        id: 'galeri-8',
        src: galleryWhiteFormal,
        alt: 'Potret formal berdiri dengan jas hitam dan gaun pengantin putih panjang',
        objectPosition: '50% 15%',
      },
    ],
  },

  gifts: {
    scriptLabel: 'Tanda Kasih',
    sectionTitle: 'Amplop Digital',
    subtitle:
      'Doa restu dan kehadiran rekan serta sahabat adalah hadiah terindah bagi kami. Namun apabila ingin berbagi tanda kasih secara digital, dapat melalui rekening atau dompet digital berikut.',
    accounts: [
      {
        id: 'mandiri-sila',
        provider: 'Bank Mandiri',
        category: 'Transfer Bank',
        accountNumberDisplay: '1830006698756',
        accountNumberCopy: '1830006698756',
        accountHolder: 'SILA ARISKA',
      },
      {
        id: 'mandiri-bivaldo',
        provider: 'Bank Mandiri',
        category: 'Transfer Bank',
        accountNumberDisplay: '1830003824496',
        accountNumberCopy: '1830003824496',
        accountHolder: 'BIVALDO APRIAN MUNTH',
      },
      {
        id: 'seabank-bivaldo',
        provider: 'SeaBank',
        category: 'Transfer Bank',
        accountNumberDisplay: '901017202159',
        accountNumberCopy: '901017202159',
        accountHolder: 'BIVALDO APRIAN MUNTE',
      },
      {
        id: 'bri-bivaldo',
        provider: 'Bank BRI',
        category: 'Transfer Bank',
        accountNumberDisplay: '5362 0104 4195 533',
        accountNumberCopy: '536201044195533',
        accountHolder: 'BIVALDO APRIAN MUNTH',
      },
      {
        id: 'dana-sila',
        provider: 'DANA',
        category: 'Dompet Digital',
        accountNumberDisplay: '085362698220',
        accountNumberCopy: '085362698220',
        accountHolder: 'Sila Ariska',
      },
    ],
  },

  wishes: {
    scriptLabel: 'Untaian Doa & Harapan',
    sectionTitle: 'Kirim Ucapan',
    subtitle:
      'Tuliskan ucapan selamat serta doa terbaik untuk perjalanan baru kami. Pesan Anda akan langsung diteruskan ke WhatsApp mempelai.',
    whatsappNumber: '6285362698220',
    recipientLabel: 'Sila Ariska',
    attendanceOptions: ['InsyaAllah Hadir', 'Masih Menyesuaikan', 'Belum Bisa Hadir'],
  },

  closing: {
    scriptLabel: 'Wassalamu’alaikum Warahmatullahi Wabarakatuh',
    headline: 'Sampai Jumpa di Hari Bahagia Kami',
    message:
      'Merupakan suatu kebahagiaan tersendiri bagi kami apabila rekan-rekan muda-mudi, sahabat, serta saudara/i berkenan hadir untuk berbagi kebahagiaan dan memberikan doa restu bagi awal perjalanan hidup baru kami.',
    signature: 'Bivaldo & Sila',
    familyNote:
      'Kel. Bapak Baktiar Halomoan Munthe & Ibu Misiani · Kel. Bapak Sunarto & Ibu Sunarti, S.H.',
    photo: storyAdatProfile,
    photoAlt: 'Siluet berhadapan Bivaldo dan Sila di bawah sorot lampu keemasan',
  },

  audio: {
    src: '/audio/wedding-theme.mp3',
    title: 'Lagu Pengiring Undangan',
  },
};
