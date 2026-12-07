import aboutUsIllustration from '../assets/images/about-us-illustration-1.png';

export const SITE_INFO = {
  brandName: 'Grow More',
  copyright: '©Grow More 2026',
  email: 'info@gmstudiosa.com ,  info@avanvce-vr.com',
  phone: '+966 55 861 5988 , +966 50 264 8379 , +966 502 648379 ',
  instagram: 'https://www.instagram.com/gm_studio.sa',
  facebook: "https://www.facebook.com/avnacemedia",
  x: "https://x.com/Avance_Media_",
  linkedIn: "https://www.linkedin.com/company/gm-studio-jeddah/",
  vimeo: '#',
  typeformUrl: '#',
  // vimeo: 'https://vimeo.com/purplebrain',
  // typeformUrl: 'https://form.typeform.com/to/zqp6gUql',
  offices: [
    { label: 'Saudi Arabia', url: 'Mushrifah, Jeddah, Kingdom of Saudi Arabia' },
    // { label: 'Riyadh Office', url: 'https://bit.ly/PB-Riyadh' },
  ],
  heroShowreel:
    'https://player.vimeo.com/progressive_redirect/playback/1049632990/rendition/1080p/file.mp4?loc=external&log_user=0&signature=39ab7f5330fd7882a1038a25fb21f0455da21745fb3084fa3e71f944b18e6f43',
};

export function parseContactList(value) {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  if (!value || typeof value !== 'string') return [];
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export function formatTelHref(phone) {
  return String(phone).replace(/[^+\d]/g, '');
}

export function isActiveUrl(url) {
  return Boolean(url && typeof url === 'string' && url.trim() !== '' && url.trim() !== '#');
}

export const NAV_LINKS = [
  { label: 'About Us', to: '/about' },
  { label: 'Video Production', to: '/video-production' },
  { label: 'Photography', to: '/photography' },
  { label: '3D Animation & Ai Contents', to: '/3d-animation-ai' },
  { label: 'Social Media Contents', to: '/social-media' },
  { label: 'Virtual Reality', to: '/virtual-reality' },
  { label: 'Contact Us', to: '/contact' },
];

export const HOME_ABOUT = {
  heading: 'About us',
  paragraphs: [
    { text: 'So, what happens when a bunch of creative minds get together and decide to take ideas a little too seriously?', bold: true },
    // {
    //   text: 'Grow More focuses on capturing, in essence, all forms of storytelling as an art form.',
    //   bold: true,
    // },
    {
      text: "We're Grow More. A creative production company based in Saudi Arabia, working with brands that have something to say, something to show, or simply something better to do than blend in.",
      bold: false,
    },
    {
      text: "We work across photography, films, branding, visual content and Virtual Reality (VR) Experiences. Basically, if it involves an idea, a camera, a screen or a little creative madness, there's a good chance we'll enjoy getting our hands on it.",
      bold: false,
    },
    {
      text: "But behind the cameras, concepts and occasional caffeine-fuelled debates, there's a serious side to what we do. We understand that every brand has a story, every business has an audience, and every project has a purpose. Our job is to bring those three together without making it look like everyone else's work.",
      bold: false,
    },
    {
      text: `We like good ideas. We like making them happen. And we're particularly fond of making people say, "Now, that's different`,
      bold: false,
    },
    {
      text: `We're Grow More. The name is a hint. The work is the proof.`,
      bold: true,
    },
  ],
  // ctaLabel: 'Meet the mentals',
  // ctaTo: '/the-mentals',
  ctaLabel: null,
  ctaTo: null,
  image: aboutUsIllustration,
  sticker: '/assets/its_mental_sticker.svg',
};

export const ABOUT_PAGE = {
  title: 'About Us',
  heroImage: 'https://purplebrain.co/wp-content/uploads/2025/03/1-2.jpg',
  topSticker: '/assets/minding_your_business_sticker.svg',
  bottomSticker: '/assets/signature_sticker.svg',
  paragraphs: [
    {
      text: 'In a world full of shortcuts and trends, we’re over here honoring what actually matters—depth, intellect, and artistry. Every work we produce tells a purposeful, timeless, and refined story.',
      bold: false,
    },
    {
      text: 'Mention an artist, or a technique—and we’ve either worked with them or are about to. As production curators, we don’t just jump on every project—we select the ones that speak to us.',
      bold: false,
    },
    {
      text: 'Our passion for understanding the human experience sets us apart, infusing every frame with something different, something more. Storytelling? Never a challenge. Nothing is.',
      bold: false,
    },
    {
      text: "Some may look at what we do and think it's absolutely insane. We couldn’t agree more.",
      bold: true,
    },
    {
      text: "It's definitely mental.",
      bold: true,
    },
  ],
  btsGallery: [
    'https://purplebrain.co/wp-content/uploads/2025/03/2.jpg',
    'https://purplebrain.co/wp-content/uploads/2025/03/Deriah-founding-day-bts-10-of-45.jpg',
    'https://purplebrain.co/wp-content/uploads/2025/04/DSC01270-1.jpg',
    'https://purplebrain.co/wp-content/uploads/2025/03/Deriah-founding-day-bts-45-of-45.jpg',
    'https://purplebrain.co/wp-content/uploads/2025/03/019A9104.jpg',
    'https://purplebrain.co/wp-content/uploads/2025/03/MOC-78.jpg',
    'https://purplebrain.co/wp-content/uploads/2025/03/MOC-115.jpg',
    'https://purplebrain.co/wp-content/uploads/2025/03/SAL00311.jpg',
    'https://purplebrain.co/wp-content/uploads/2025/03/DSC01101.jpg',
    'https://purplebrain.co/wp-content/uploads/2025/04/CELN1089.jpg',
    'https://purplebrain.co/wp-content/uploads/2025/04/DSC_0981-Enhanced-NR.jpg',
    'https://purplebrain.co/wp-content/uploads/2025/03/Deriah-founding-day-bts-3-of-45.jpg',
    'https://purplebrain.co/wp-content/uploads/2025/04/DSC03769.jpg',
  ],
  capabilities: [
    {
      title: 'Creative Services',
      items: [
        'Concept Development',
        'Art Direction',
        'Script Writing',
        'Creative Treatment',
        'Storyboarding',
      ],
    },
    {
      title: 'Pre-Production',
      items: [
        'Production Planning',
        'Location Scouting',
        'Scheduling',
        'Casting',
        'Set Design + Construction',
        'Prop Acquisition',
        'Wardrobe + Styling',
      ],
    },
    {
      title: 'Production',
      items: [
        'Directing',
        'Talent + Crew Acquisition',
        'Set+ Prop Management',
        'Equipment Acquisition',
      ],
    },
    {
      title: 'Post-Production',
      items: [
        'Video Editing',
        'Motion Graphics',
        'Animation + Vfx',
        'Sound Design + Mixing',
        'Vo + Narration',
        'Music Scoring',
        '+ Composition',
      ],
    },
  ],
};

/* Hidden Team Page Data
export const TEAM_MEMBERS = [
  {
    name: 'Otbah Rayess',
    role: 'Co-Founder/Executive Producer',
    photo: 'https://purplebrain.co/wp-content/uploads/2025/04/9.jpg',
    gif: 'https://purplebrain.co/wp-content/uploads/2025/04/Othbah-1.gif',
    bio: 'Grow More wasn’t planned—it filled a gap. Led by Otbah, a traveler, foodie, and director, the office buzzes with bold ideas.',
    accent: '#D0464D',
  },
  {
    name: 'Maria Mahdaly',
    role: 'Co-Founder',
    photo: 'https://purplebrain.co/wp-content/uploads/2025/04/11.jpg',
    gif: 'https://purplebrain.co/wp-content/uploads/2025/04/Mariah.gif',
    bio: 'Cofounder Maria, a master of efficiency, speaks few but powerful words—sharp, direct, and always leaving a lasting impact.',
    accent: '#FFAD02',
  },
  {
    name: 'Kienan Mamoun',
    role: 'Head of Post-Production',
    photo: 'https://purplebrain.co/wp-content/uploads/2025/04/3.jpg',
    gif: 'https://purplebrain.co/wp-content/uploads/2025/04/Kinan.gif',
    bio: 'Kienan, a tech-savvy post-producer, turns chaos into story. Give him raw mayhem, and he’ll craft a seamless masterpiece',
    accent: '#D0464D',
  },
  {
    name: 'Rawaa Fouladkar',
    role: 'Producer',
    photo: 'https://purplebrain.co/wp-content/uploads/2025/04/16.jpg',
    gif: 'https://purplebrain.co/wp-content/uploads/2025/04/Rowaa.gif',
    bio: 'Rawaa, a producer with a sixth sense for problems, leads with precision. Fires don’t start on her watch—she puts them out before the smoke.',
    accent: '#FFAD02',
  },
  {
    name: 'Mohammad Kusaibati',
    role: 'Producer',
    photo: 'https://purplebrain.co/wp-content/uploads/2025/04/Ksaibati-1.jpg',
    gif: 'https://purplebrain.co/wp-content/uploads/2025/04/Ksaibati.gif',
    bio: 'Kusaibati catches everything—especially the budget, which allegedly funds his record collection. Problems? Solved before you even notice.',
    accent: '#D0464D',
  },
  {
    name: 'Susan Abulkhair',
    role: 'Field Producer',
    photo: 'https://purplebrain.co/wp-content/uploads/2025/04/17.jpg',
    gif: 'https://purplebrain.co/wp-content/uploads/2025/04/Sozan-1.gif',
    bio: 'Susan prefers a 6-hour road trip to 2 at a desk. A field producer built for the road, she shapeshifts to bring every story to life.',
    accent: '#FFAD02',
  },
  {
    name: 'Anna',
    role: 'Assistant Producer',
    photo: 'https://purplebrain.co/wp-content/uploads/2025/04/6.jpg',
    gif: 'https://purplebrain.co/wp-content/uploads/2025/04/Anna.gif',
    bio: 'Beauty is in the details, and Ana ensures every tweak counts. Always smiling—though rumor has it, there’s an axe under the table.',
    accent: '#D0464D',
  },
  {
    name: 'Razan Abdusaada',
    role: 'Art Director/Creative',
    photo: 'https://purplebrain.co/wp-content/uploads/2025/04/7.jpg',
    gif: 'https://purplebrain.co/wp-content/uploads/2025/04/Razan-1.gif',
    bio: 'With an architect’s precision and an artist’s soul, Razan builds worlds—illustrating, animating, and creating from the ground up.',
    accent: '#D0464D',
  },
  {
    name: 'Raneem Yousef',
    role: 'Research/Casting Manager',
    photo: 'https://purplebrain.co/wp-content/uploads/2025/04/8.jpg',
    gif: 'https://purplebrain.co/wp-content/uploads/2025/04/Raneem.gif',
    bio: 'A research and casting guru, Raneem knows everyone and everything. Armed with a story, a snack, and a fact—she’s always five steps ahead.',
    accent: '#D0464D',
  },
  {
    name: 'Sirvart Bardakjian',
    role: 'Production Coordinator',
    photo: 'https://purplebrain.co/wp-content/uploads/2025/04/12.jpg',
    gif: 'https://purplebrain.co/wp-content/uploads/2025/04/Sirvat.gif',
    bio: 'Production runs on Sirvart’s sharp coordination. The best spots? Nailed. Schedules? Smooth. Her phone bill? Let’s not talk about it.',
    accent: '#FFAD02',
  },
  {
    name: 'Karim Allam',
    role: 'Editor',
    photo: 'https://purplebrain.co/wp-content/uploads/2025/04/4.jpg',
    gif: 'https://purplebrain.co/wp-content/uploads/2025/04/Karim.gif',
    bio: 'Self-taught with killer timing, Karim’s cuts are fast and punchy—unlike his mornings.',
    accent: '#D0464D',
  },
  {
    name: 'Adel Taher',
    role: 'Editor',
    photo: 'https://purplebrain.co/wp-content/uploads/2025/04/2.jpg',
    gif: 'https://purplebrain.co/wp-content/uploads/2025/04/Adel.gif',
    bio: 'What began as a quest for the perfect gaming montage became an editing obsession. Fast, precise, and always leveling up in the edit bay.',
    accent: '#D0464D',
  },
  {
    name: 'Dania Hussein',
    role: 'Accountant',
    photo: 'https://purplebrain.co/wp-content/uploads/2025/04/5.jpg',
    gif: 'https://purplebrain.co/wp-content/uploads/2025/04/Daniya.gif',
    bio: 'Quiet but mighty, Dania takes down Excel sheets like a pro. Numbers crunched, accounts closed—all without breaking a sweat.',
    accent: '#FFAD02',
  },
  {
    name: 'Saleem Jamal',
    role: 'Production Assistant',
    photo: 'https://purplebrain.co/wp-content/uploads/2025/04/15.jpg',
    gif: 'https://purplebrain.co/wp-content/uploads/2025/04/Samlem.gif',
    bio: 'Need something? Saleem’s got a guy—who knows a guy—who’s already handling it. Don’t ask how. It’ll be done before you blink.',
    accent: '#D0464D',
  },
];
*/

export const SERVICES_PAGE = {
  title: 'Services',
  heroImage: 'https://purplebrain.co/wp-content/uploads/2025/03/image_services.webp',
  stamp: '/assets/pb-stamp.svg',
  introParagraphs: [
    {
      text: 'With almost a decade in the industry, we have been through it all. Chaos for us is just another Tuesday.',
      bold: false,
    },
    {
      text: 'From concept development to set builds and last-minute location hunts, we thrive in the frenzy of production. Whether it’s a full-scale spectacle or the smallest prop, we make it happen—no idea too bold, no detail overlooked.',
      bold: false,
    },
    {
      text: 'Need an extra truck? We have the wheels to move your vision forward. Our extra services cover the gaps you didn’t even know needed filling—because we’ve been there, and we get it.',
      bold: false,
    },
    {
      text: 'We don’t just solve problems; we see them coming. So if you need a backup plan before you even know you need one, call us.',
      bold: true,
    },
    {
      text: 'Surprise us.',
      bold: true,
    },
  ],
  stages: [
    {
      title: 'Pre-Production',
      items: [
        'Production planning',
        'Location scouting',
        'Scheduling',
        'Casting',
        'Set design + construction',
        'Prop acquisition',
        'Wardrobe + styling',
      ],
    },
    {
      title: 'Production',
      items: [
        'Talent + crew acquisition',
        'Set + prop management',
        'Equipment acquisition',
      ],
    },
    {
      title: 'Post-Production',
      items: [
        'Video editing',
        'Motion graphics',
        'Animation + vfx',
        'Sound design + mixing',
        'Vo + narration',
        'Music scoring + composition',
      ],
    },
  ],
  trucks: [
    {
      name: 'Wardrobe truck',
      image: 'https://purplebrain.co/wp-content/uploads/2025/03/catering-truck.png',
      description:
        'This truck is a transformation space for every cast member, complete with changing rooms, a makeup vanity, and storage. It guarantees they step out with a fresh look and a new persona.',
      leftSpecs: [
        {
          heading: 'Wardrobe',
          items: [
            '2x Changing rooms',
            'Fixed hangers',
            'Storage compartments',
            'Full length mirrors',
            'portable hangers',
            'steamer',
          ],
        },
      ],
      rightSpecs: [
        {
          heading: 'Hair and makeup station',
          items: ['2x Professional H&M stations', 'Storage compartments', 'Vanity mirror'],
        },
        {
          heading: 'Additional',
          items: ['Generator', 'Air conditioner', 'Indoor & outdoor LED lights'],
        },
      ],
    },
    {
      name: 'Production unit van',
      image: 'https://purplebrain.co/wp-content/uploads/2025/03/production-van.png',
      description:
        'Fast and mighty, the production unit van is filled with a variety of supplies and necessities for setting up and for other on-the-go demands. Filled and organized to the brim with production essentials, you will be sure to find anything you might need in its inventory.',
      leftSpecs: [
        {
          heading: 'Production Essentials',
          items: [
            'Chairs & tables',
            'Iceboxes',
            'Wardrobe racks & steamer',
            'First aid kit',
            'Hygiene kits',
            'Cleaning supplies',
            'Trash cans',
            'Tents',
            'Safety cones, helmets & vests',
          ],
        },
      ],
      rightSpecs: [
        {
          heading: 'Additional',
          items: [
            'Extensions',
            'Megaphone',
            'Walkies',
            'Smoke gun',
            'Smoke machine',
            'Blower',
          ],
        },
      ],
    },
    {
      name: 'Catering truck',
      image: 'https://purplebrain.co/wp-content/uploads/2025/03/wardrobe-truck.png',
      description:
        'The PB catering truck is designed and stocked up with all your on-set production needs.\nWith its spacious kitchen interior and male + female toilets, it’ll be the point of comfort and service for the entire crew during the shoot.',
      leftSpecs: [
        {
          heading: 'Kitchen',
          items: [
            '2x Fridge',
            'Ice maker',
            'American coffee maker',
            'Coffee machine',
            'Blender',
            'Microwave',
            'Boiler',
            'Sink',
            'Internet',
            'Catering utensils',
          ],
        },
      ],
      rightSpecs: [
        {
          heading: 'Additional',
          items: [
            'Portable speakers',
            'Fuel & diesel external tanks',
            '27kVA silent generator',
            'External power plug',
            'Printer',
            'Changing station',
          ],
        },
        {
          heading: 'Restrooms',
          items: ['Fresh water tank', 'Male & female toilets'],
        },
      ],
    },
  ],
};

export const CONTACT_PAGE = {
  title: 'Contact Us',
  headline: 'Have an idea ready to grow? Let’s turn it into something unforgettable.',
  ctaLabel: 'Get in touch',
  contactPrompt: 'Got a project in mind? Reach out to us at:',
  officesPrompt: 'Want to visit our studio? Find us at:',
  image: 'https://purplebrain.co/wp-content/uploads/2025/04/contact_image_pb.png',
};

export const MANIFESTO_PAGE = {
  title: 'A New Era',
  heroImage: 'https://purplebrain.co/wp-content/uploads/2021/02/MANIFESTO-1.jpg',
  paragraphs: [
    'This year marks a bold new era for Grow More—one of elevation and renewed purpose. It’s the same brain, with a new mindset.',
    'We invite you to watch our manifesto video, a reflection of our passion, growth, and the incredible moments we’ve shared.',
    'We didn’t change the story—we changed how we tell it. Welcome to the new us.',
  ],
  videoUrl: 'https://purplebrain.co/wp-content/uploads/2021/02/Purple-Brain-Manifesto-2.mp4',
};

export const DISCIPLINE_PAGES = {
  photography: {
    title: 'Photography',
    theme: 'ivory',
    heroImage: 'https://purplebrain.co/wp-content/uploads/2025/03/2.jpg',
    introParagraphs: [
      {
        text: 'Still imagery built with the same narrative tension, lighting discipline, and curatorial eye as our cinema work.',
        bold: true,
      },
      {
        text: 'From high-impact commercial campaigns and celebrity portraiture to architectural environments and product craft, every frame is staged to hold attention long after the scroll stops.',
        bold: false,
      },
      {
        text: 'Our photography units handle casting, styling, set builds, on-location production, and high-end retouching under one roof.',
        bold: false,
      },
    ],
    showcaseHeading: 'Selected Stills',
    showcaseItems: [
      {
        title: 'Ibrahim Al Qurashi x Yasmin Sabri',
        subtitle: 'Luxury Campaign Photography',
        posterUrl: 'https://purplebrain.co/wp-content/uploads/2024/06/LARZ6258.jpg',
        to: '/films/ibrahim-al-qurashi-x-yasmin-sabri',
      },
      {
        title: 'Ibrahim Al Qurashi x Neymar ft. Bruna',
        subtitle: 'Global Talent & Key Visuals',
        posterUrl: 'https://purplebrain.co/wp-content/uploads/2025/04/thumb.jpg',
        to: '/films/ibrahim-al-qurashi-x-neymar-ft-bruna',
      },
      {
        title: 'Red Sea International Film Festival',
        subtitle: 'Festival Documentary & Portraiture',
        posterUrl: 'https://purplebrain.co/wp-content/uploads/2025/04/DSC_0981-Enhanced-NR.jpg',
        to: '/films/red-sea-international-film-festival-2025',
      },
      {
        title: 'Diriyah Founding Day',
        subtitle: 'Heritage & Environmental Stills',
        posterUrl: 'https://purplebrain.co/wp-content/uploads/2025/03/Deriah-founding-day-bts-10-of-45.jpg',
        to: '/films/dgda-founding-day-25-dc-cut',
      },
      {
        title: 'Editorial Portraits',
        subtitle: 'Studio & Location Portraiture',
        posterUrl: 'https://purplebrain.co/wp-content/uploads/2025/04/CELN1089.jpg',
      },
      {
        title: 'Cultural & Architecture',
        subtitle: 'Set & Monument Photography',
        posterUrl: 'https://purplebrain.co/wp-content/uploads/2025/03/MOC-78.jpg',
      },
    ],
    capabilities: [
      {
        title: 'Commercial & Brand',
        items: [
          'Key visual campaigns',
          'Talent & celebrity shoots',
          'Product & still life',
          'Billboard & print deliverables',
        ],
      },
      {
        title: 'Editorial & On-Set',
        items: [
          'Portrait & lifestyle',
          'Behind-the-scenes units',
          'Fashion & wardrobe styling',
          'Location scouting & permits',
        ],
      },
      {
        title: 'Post & Finishing',
        items: [
          'Color grading & toning',
          'High-end retouching',
          'Composite & CGI integration',
          'Print & digital mastering',
        ],
      },
    ],
  },
  animationAi: {
    title: '3D Animation & Ai Contents',
    theme: 'dark',
    heroImage:
      'https://purplebrain.co/wp-content/uploads/2026/08/Screen-Shot-2026-08-17-at-4.28.45-PM-1280x631.png',
    introParagraphs: [
      {
        text: 'Where tactile 3D craft meets generative AI exploration—expanding what is possible on screen without losing human taste.',
        bold: true,
      },
      {
        text: 'We combine photoreal CGI, architectural visualization, motion design, and bespoke AI-assisted pipelines to build worlds, accelerate pre-visualization, and craft hyper-distinct brand films.',
        bold: false,
      },
      {
        text: 'Every frame is art-directed by filmmakers and designers so technology serves the story—never the other way around.',
        bold: false,
      },
    ],
    showcaseHeading: 'CGI, Motion & AI Labs',
    showcaseItems: [
      {
        title: 'مدّ الطموح | New Murabba',
        subtitle: 'Architectural CGI & Worldbuilding',
        posterUrl:
          'https://purplebrain.co/wp-content/uploads/2026/08/Screen-Shot-2026-08-17-at-4.28.45-PM-1280x631.png',
        videoUrl:
          'https://player.vimeo.com/progressive_redirect/playback/1125526588/rendition/1080p/file.mp4?loc=external&log_user=0&signature=1b44a5d76d3df7f603d539f43bcb32d9fc69a531029b395f4daec3537751d06d',
        to: '/films/new-murabba-snd',
      },
      {
        title: 'Inmaa Iz App',
        subtitle: '3D Product & UI Motion',
        posterUrl: 'https://purplebrain.co/wp-content/uploads/2025/03/MOC-115-1280x855.jpg',
        videoUrl:
          'https://player.vimeo.com/progressive_redirect/playback/1059630412/rendition/1080p/file.mp4?loc=external&log_user=0&signature=ea0ef51c9d90dbda25aaa34601267f923c56ff3434399d1d632ae31e523cd537',
        to: '/films/inmaa-iz-app',
      },
      {
        title: 'Goody Create Full Range',
        subtitle: '3D Simulations & Tabletop VFX',
        posterUrl: 'https://purplebrain.co/wp-content/uploads/2025/03/019A9104-1280x854.jpg',
        videoUrl:
          'https://player.vimeo.com/progressive_redirect/playback/1098498526/rendition/1080p/file.mp4?loc=external&log_user=0&signature=154565dde4d31541974175dfb8dcbff225556b34eec9d9e6a297ab51571dca04',
        to: '/films/goody-create-full-range',
      },
      {
        title: 'FIFA Club World Cup',
        subtitle: 'Broadcast Motion & Identity',
        posterUrl: 'https://purplebrain.co/wp-content/uploads/2025/03/SAL00311-1280x851.jpg',
        videoUrl:
          'https://player.vimeo.com/progressive_redirect/playback/1059630531/rendition/1080p/file.mp4?loc=external&log_user=0&signature=9a5d04975bf6779137fc1b7a9c360b4c971ea8fc85bb7ef31b545a5d0813d3b5',
        to: '/films/fifa-club-world-cup',
      },
      {
        title: 'Saudi Seasons',
        subtitle: 'Dynamic Visual Systems',
        posterUrl:
          'https://purplebrain.co/wp-content/uploads/2025/03/Deriah-founding-day-bts-3-of-45-1280x855.jpg',
        videoUrl:
          'https://player.vimeo.com/progressive_redirect/playback/1075034830/rendition/1080p/file.mp4?loc=external&log_user=0&signature=e46d7dd3fe36fa1ca3b3f1238e0900a898471f96fe00acf7e949e3d40ab35e49',
        to: '/films/mot-seasons',
      },
      {
        title: 'AI Concept & Story Lab',
        subtitle: 'Generative Look-Dev & Pre-Vis',
        posterUrl: 'https://purplebrain.co/wp-content/uploads/2021/02/MANIFESTO-1.jpg',
        to: '/manifesto',
      },
    ],
    capabilities: [
      {
        title: '3D & CGI',
        items: [
          '3D modeling & look-dev',
          'Product & packaging renders',
          'Architectural visualization',
          'Fluid, cloth & particle FX',
        ],
      },
      {
        title: 'AI Contents',
        items: [
          'AI-assisted concept art',
          'Generative film & moodfilms',
          'Custom brand style models',
          'Hybrid live-action + AI VFX',
        ],
      },
      {
        title: 'Motion & Finishing',
        items: [
          '2D/3D motion graphics',
          'Title sequences & broadcast',
          'Compositing & clean-up',
          '4K+ mastering & delivery',
        ],
      },
    ],
  },
  socialMedia: {
    title: 'Social Media Contents',
    theme: 'wisteria',
    heroImage: 'https://purplebrain.co/wp-content/uploads/2025/03/019A9104.jpg',
    introParagraphs: [
      {
        text: 'Built for the feed without ever feeling disposable. We craft thumb-stopping social stories with cinema-grade craft.',
        bold: true,
      },
      {
        text: 'Whether launching a regional hero campaign or building an always-on content engine, we design vertical reels, episodic series, and high-tempo cutdowns tailored for how audiences actually watch.',
        bold: false,
      },
      {
        text: 'Sharp pacing, sound-first hooks, and cultural fluency—delivered in every aspect ratio your channels demand.',
        bold: false,
      },
    ],
    showcaseHeading: 'Social Campaigns & Reels',
    showcaseItems: [
      {
        title: 'Khaleeji 27 | Gulf Cup',
        subtitle: 'High-Energy Sports Reels',
        posterUrl:
          'https://purplebrain.co/wp-content/uploads/2026/09/Screen-Shot-2026-09-30-at-10.48.21-AM-1-1280x651.png',
        videoUrl:
          'https://player.vimeo.com/progressive_redirect/playback/1231566388/rendition/1080p/file.mp4%20%281080p%29.mp4?loc=external&log_user=0&signature=88fcad8bec6218d9f29a8920201832053fc1f0bd3f92d6589b3af359024ba4a6',
        to: '/films/gulf-cup-khaleeji-27',
      },
      {
        title: 'Benzema x Reef',
        subtitle: 'Talent Social Takeover',
        posterUrl:
          'https://purplebrain.co/wp-content/uploads/2026/08/Screen-Shot-2026-08-17-at-4.02.07-PM-1280x663.png',
        videoUrl:
          'https://player.vimeo.com/progressive_redirect/playback/1203396603/rendition/1080p/file.mp4%20%281080p%29.mp4?loc=external&log_user=0&signature=373307f0fca1df08411f9c07a1b99636b2266536fd162c6a9fd1bae91157a3ab',
        to: '/films/benzema-x-reef',
      },
      {
        title: 'MAGHRABi',
        subtitle: 'Fashion & Lifestyle Cutdowns',
        posterUrl:
          'https://purplebrain.co/wp-content/uploads/2026/12/Screen-Shot-2026-12-02-at-2.38.58-PM-1280x701.png',
        videoUrl:
          'https://player.vimeo.com/progressive_redirect/playback/1250316272/rendition/1080p/file.mp4%20%281080p%29.mp4?loc=external&log_user=0&signature=44d21ada764f8d3607957f5ed98e50e07c08d9e53013ad2eeb5da92f9aa5ca06',
        to: '/films/maghrabi',
      },
      {
        title: 'Saudia Sandwich Ice Cream',
        subtitle: 'Playful Short-Form Spots',
        posterUrl:
          'https://purplebrain.co/wp-content/uploads/2025/04/Screenshot-2025-04-06-at-10.42.22-AM-1280x720.png',
        to: '/films/saudia-sandwich-ice-cream',
      },
      {
        title: 'Ahlan Asia | AFC27',
        subtitle: 'Multi-Market Fan Content',
        posterUrl: 'https://purplebrain.co/wp-content/uploads/2026/08/thumb-1280x720.jpg',
        videoUrl:
          'https://player.vimeo.com/progressive_redirect/playback/1203396141/rendition/1080p/file.mp4%20%281080p%29.mp4?loc=external&log_user=0&signature=032f43151ce9362b6a6de31ab6ef18effddeb68d2db5027d93783da5e8c83c5c',
        to: '/films/ahlan-asia-afc27',
      },
      {
        title: 'Saudi Top Gun',
        subtitle: 'Dynamic Ad Variants',
        posterUrl:
          'https://purplebrain.co/wp-content/uploads/2026/08/Screen-Shot-2026-08-17-at-4.25.28-PM-1280x491.png',
        videoUrl:
          'https://player.vimeo.com/progressive_redirect/playback/1203396392/rendition/1080p/file.mp4%20%281080p%29.mp4?loc=external&log_user=0&signature=055afbeaec8ce4d3f928fb43b6f907ba1222785ce2aad6ff785ad36644278422',
        to: '/films/saudi-top-gun',
      },
    ],
    capabilities: [
      {
        title: 'Short-Form Video',
        items: [
          'Instagram Reels & TikTok',
          'YouTube Shorts & Snap',
          'Creator-style brand films',
          'Rapid-turnaround event coverage',
        ],
      },
      {
        title: 'Campaign Systems',
        items: [
          '9:16, 4:5 & 16:9 adaptations',
          'Bilingual Arabic & English copy',
          'Episodic content calendars',
          'Performance hook variations',
        ],
      },
      {
        title: 'Design & Sound',
        items: [
          'Kinetic typography',
          'Custom sound bites & SFX',
          'Carousel & motion posts',
          'Platform-native subtitles',
        ],
      },
    ],
  },
  virtualReality: {
    title: 'Virtual Reality',
    theme: 'dark',
    heroImage: 'https://purplebrain.co/wp-content/uploads/2025/03/MOC-115.jpg',
    introParagraphs: [
      {
        text: 'Step inside the story. We design and produce Virtual Reality experiences that turn passive viewers into active explorers.',
        bold: true,
      },
      {
        text: 'From 360° cinematic productions to interactive spatial environments for cultural pavilions, exhibitions, and brand activations, our VR pipeline merges directorial storytelling with real-time immersion.',
        bold: false,
      },
      {
        text: 'Spatial audio, headset deployment, and seamless physical-digital staging—engineered from concept to live exhibition.',
        bold: false,
      },
    ],
    showcaseHeading: 'Immersive & Spatial Experiences',
    showcaseItems: [
      {
        title: '360° Cultural Journeys',
        subtitle: 'Stereoscopic Live-Action VR',
        posterUrl: 'https://purplebrain.co/wp-content/uploads/2025/03/SAL00311.jpg',
      },
      {
        title: 'Interactive Brand Pavilions',
        subtitle: 'Exhibition & Expo Installations',
        posterUrl: 'https://purplebrain.co/wp-content/uploads/2025/03/DSC01101.jpg',
      },
      {
        title: 'Spatial Heritage Worlds',
        subtitle: 'Diriyah & Historical Reconstruction',
        posterUrl: 'https://purplebrain.co/wp-content/uploads/2025/03/Deriah-founding-day-bts-45-of-45.jpg',
      },
      {
        title: 'Real-Time Architectural VR',
        subtitle: 'Interactive Masterplan Walkthroughs',
        posterUrl:
          'https://purplebrain.co/wp-content/uploads/2026/08/Screen-Shot-2026-08-17-at-4.28.45-PM-1280x631.png',
      },
      {
        title: 'Ambisonic Soundscapes',
        subtitle: '360° Spatial Audio Engineering',
        posterUrl: 'https://purplebrain.co/wp-content/uploads/2025/03/Deriah-founding-day-bts-3-of-45.jpg',
      },
      {
        title: 'Multi-Headset Activations',
        subtitle: 'On-Site Deployment & Operations',
        posterUrl: 'https://purplebrain.co/wp-content/uploads/2025/04/DSC01270-1.jpg',
      },
    ],
    capabilities: [
      {
        title: '360° Production',
        items: [
          '8K stereoscopic VR capture',
          'Custom spatial camera rigs',
          'Clean-plate & stitching VFX',
          'Ambisonic & spatial audio',
        ],
      },
      {
        title: 'Interactive Worlds',
        items: [
          'Real-time 3D environments',
          'Headset-native UI & UX',
          'Architectural VR walkthroughs',
          'Interactive storytelling branches',
        ],
      },
      {
        title: 'Exhibition Delivery',
        items: [
          'Multi-headset sync systems',
          'Pavilion & booth integration',
          'On-site technical supervision',
          'Cross-platform VR builds',
        ],
      },
    ],
  },
};
