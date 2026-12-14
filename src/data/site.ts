/**
 * Kethumathiya — default site content.
 * Everything in here is editable from the Admin Panel and persisted to
 * localStorage (no database). All images are plain URLs so you can host them
 * on imagekit.io and paste the link straight in.
 */

const px = (id: number, w: number, h: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

export type Category = "wedding" | "food" | "pub" | "suites";

export type Stat = { id: string; value: string; label: string };

export type Wing = {
  id: string;
  index: string;
  title: string;
  kicker: string;
  desc: string;
  image: string;
  features: string[];
};

export type Pkg = {
  id: string;
  name: string;
  tagline: string;
  perHead: string;
  capacity: string;
  image: string;
  amenities: string[];
  menu: string[];
  ribbon?: string;
};

export type GalleryItem = {
  id: string;
  url: string;
  caption: string;
  category: Category;
  span?: boolean;
};

export type Testimonial = { id: string; quote: string; name: string; event: string };

export type Hour = { id: string; label: string; value: string };

export type SiteContent = {
  brand: { name: string; mark: string; sub: string };
  hero: {
    eyebrow: string;
    titleA: string;
    titleB: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    imageMain: string;
    imageFloat: string;
    imageChip: string;
    floatCaption: string;
    floatCaptionSub: string;
  };
  stats: Stat[];
  about: { eyebrow: string; title: string; lead: string; body: string; badge: string; badgeSub: string };
  wings: Wing[];
  packages: { eyebrow: string; title: string; lead: string; note: string };
  pkgs: Pkg[];
  gallery: { eyebrow: string; title: string; lead: string };
  galleryItems: GalleryItem[];
  testimonials: { eyebrow: string; title: string; reviewUrl?: string; rating?: string; items: Testimonial[] };
  booking: { eyebrow: string; title: string; lead: string; eventTypes: string[]; success: string };
  contact: {
    addressLabel: string;
    address: string;
    phones: string[];
    whatsapp: string;
    email: string;
    facebook: string;
    mapUrl: string;
    hours: Hour[];
  };
  footer: { blurb: string; copyright: string };
  imagekit: { endpoint: string; transform: string };
};

export const defaultContent: SiteContent = {
  brand: { name: "Kethumathiya", mark: "K", sub: "Banquet Hall · Pub & Restaurant" },

  hero: {
    eyebrow: "Yakkala · Gampaha District · Sri Lanka",
    titleA: "Where Memorable Celebrations",
    titleB: "Come to Life in Yakkala",
    subtitle:
      "One address, four experiences — a grand banquet hall for weddings and poruwa ceremonies, a multi-cuisine restaurant, a cosy pub & lounge, and air-conditioned guest suites for the people who matter most.",
    ctaPrimary: "Book Wedding Date",
    ctaSecondary: "Reserve a Table",
    imageMain: px(33914530, 1400, 1600),
    imageFloat: px(5175687, 800, 900),
    imageChip: px(14516853, 500, 500),
    floatCaption: "Poruwa & Stage Setups",
    floatCaptionSub: "Traditional Kandyan styling, modern lighting",
  },

  stats: [
    { id: "s1", value: "500+", label: "Happy Couples" },
    { id: "s2", value: "Multi-Cuisine", label: "Buffet" },
    { id: "s3", value: "Ample", label: "Free Parking" },
    { id: "s4", value: "Bemmulla Rd", label: "Convenient Access" },
  ],

  about: {
    eyebrow: "The Venue",
    title: "Four wings. One unforgettable host.",
    lead: "Kethumathiya was built for Sri Lankan families who want everything under one roof — ceremony, feast, celebration and a place to sleep afterwards.",
    body: "From the first drumbeat at the poruwa to the last cocktail at the bar, our team on Bemmulla Road handles décor, kitchen, service and rooms as one seamless plan. No running across town between vendors, no double bookings, no stress — just a warm, well-run celebration minutes from the Yakkala junction.",
    badge: "Since day one",
    badgeSub: "Family-run hospitality in Yakkala",
  },

  wings: [
    {
      id: "hall",
      index: "01",
      title: "Grand Banquet Hall",
      kicker: "Weddings · Engagements · receptions",
      desc: "A pillar-light column-free hall dressed for the big day — custom poruwa, draped stage, chandeliers and banquet seating for hundreds of guests.",
      image: px(14646749, 1200, 900),
      features: [
        "Traditional Poruwa ceremony setup",
        "Draped stage, arch & aisle décor",
        "Chandelier + mood lighting rig",
        "Round tables, banquet chairs & linen",
      ],
    },
    {
      id: "restaurant",
      index: "02",
      title: "Multi-Cuisine Restaurant",
      kicker: "Sri Lankan · Chinese · Continental",
      desc: "Authentic Sri Lankan curries, fragrant yellow rice, devilled specials and international favourites — served buffet style or à la carte for families and groups.",
      image: px(18840501, 1200, 900),
      features: [
        "Daily rice & curry buffet",
        "Cashew curry, devilled chicken, ambulthiyal",
        "Chinese & Continental à la carte",
        "Family seating and private dining",
      ],
    },
    {
      id: "pub",
      index: "03",
      title: "Pub & Lounge",
      kicker: "Evenings · Music · Small plates",
      desc: "Low light, cold glass and a good playlist. Drop in after work for devilled bites, cocktails and a relaxed hangout with friends.",
      image: px(30658142, 1200, 900),
      features: [
        "Devilled chicken & prawn bites",
        "Signature cocktails, beer & spirits",
        "Live sports & weekend music",
        "Lounge seating for groups",
      ],
    },
    {
      id: "rooms",
      index: "04",
      title: "AC Guest Accommodation",
      kicker: "Suites · Bridal room · Overnight stays",
      desc: "Air-conditioned suites for the couple, family arriving from out of town, and guests who'd rather not drive home at midnight.",
      image: px(34645131, 1200, 900),
      features: [
        "Air-conditioned suites & twin rooms",
        "Dedicated bridal preparation room",
        "Hot water, Wi-Fi & room service",
        "Late checkout for wedding parties",
      ],
    },
  ],

  packages: {
    eyebrow: "Wedding Packages",
    title: "Pick a tier. We'll build the day around it.",
    lead: "Every package is priced per head and includes the hall, kitchen and service team. Menu items can be swapped freely — tell us your family's favourites.",
    note: "Estimates only — final quote confirmed after your consultation on Bemmulla Road.",
  },

  pkgs: [
    {
      id: "standard",
      name: "Standard",
      tagline: "The classic celebration, done properly",
      perHead: "from LKR 3,850",
      capacity: "100 – 250 guests",
      image: px(4717526, 1200, 900),
      amenities: [
        "Banquet hall for 6 hours",
        "Simple stage & backdrop setup",
        "Round tables, chairs & white linen",
        "Air-conditioned dining area",
        "Sound system with 2 microphones",
        "Buffet counters & serving staff",
        "Ample free parking",
      ],
      menu: [
        "Yellow Rice & Kiribath",
        "Cashew Curry (Kadewala)",
        "Devilled Chicken",
        "Seasonal Vegetable Curry",
        "Dhal & Papadam",
        "Watalappan",
      ],
    },
    {
      id: "deluxe",
      name: "Deluxe",
      tagline: "Poruwa, décor and a suite for the couple",
      perHead: "from LKR 5,400",
      capacity: "150 – 400 guests",
      ribbon: "Most booked",
      image: px(33914523, 1200, 900),
      amenities: [
        "Everything in Standard",
        "Decorated Poruwa with oil lamp ritual",
        "Floral stage, entrance arch & aisle",
        "DJ console with dance-floor lighting",
        "Air-conditioned bridal room with mirror",
        "LED screen for your photo montage",
        "Professional master of ceremonies",
        "1 night in an AC suite for the couple",
      ],
      menu: [
        "Yellow Rice & Fried Rice counters",
        "Cashew Curry & Chicken Curry",
        "Devilled Chicken",
        "Fish Ambulthiyal",
        "Cutlets & Vegetable Roti",
        "Welcome drink (Thambili or fruit punch)",
        "Watalappan, Curd & Treacle",
        "Wedding cake with tea service",
      ],
    },
    {
      id: "royal",
      name: "Royal Banquet",
      tagline: "The full Kandyan grandeur treatment",
      perHead: "from LKR 7,900",
      capacity: "250 – 600 guests",
      image: px(33417234, 1200, 900),
      amenities: [
        "Everything in Deluxe",
        "Full Kandyan Poruwa décor & drapery",
        "Ceiling drape with chandelier styling",
        "Magampura drummers & traditional dancers",
        "Live band + DJ for the reception",
        "Multi-cuisine live cooking counters",
        "Chocolate fountain & dessert table",
        "Champagne toast for the couple",
        "Photo, video & drone coverage",
        "3 nights in the luxury suite",
        "Dedicated wedding planner on the day",
      ],
      menu: [
        "Basmati, Yellow Rice & Biryani counters",
        "Cashew Curry with Jaffna Crab",
        "Devilled Chicken & Devilled Prawn",
        "Mutton Curry & Fried Fish",
        "Chinese & Continental live stations",
        "Cutlets, Patties & Short Eats",
        "Watalappan, Ice Cream & Fruit Platter",
        "Chocolate fountain with marshmallows",
      ],
    },
  ],

  gallery: {
    eyebrow: "Gallery",
    title: "Look around before you visit",
    lead: "Real setups from the hall, the kitchen, the bar and the suites. Filter by what you're planning.",
  },

  galleryItems: [
    { id: "g1", url: px(33914530, 1200, 800), caption: "Chandelier hall in full wedding dress", category: "wedding", span: true },
    { id: "g2", url: px(18840501, 800, 1000), caption: "Rice & curry spread from our kitchen", category: "food" },
    { id: "g3", url: px(30658142, 800, 1000), caption: "The lounge bar after 8pm", category: "pub" },
    { id: "g4", url: px(34645131, 800, 1000), caption: "AC suite for wedding guests", category: "suites" },
    { id: "g5", url: px(16426617, 800, 1000), caption: "Newlyweds in traditional attire", category: "wedding" },
    { id: "g6", url: px(32689476, 1200, 800), caption: "Buffet chicken curry, chef's counter", category: "food", span: true },
    { id: "g7", url: px(14516853, 800, 1000), caption: "House cocktail with lime", category: "pub" },
    { id: "g8", url: px(34645081, 800, 1000), caption: "Bridal suite, warm lighting", category: "suites" },
    { id: "g9", url: px(4717558, 1200, 800), caption: "Reception tables set for 400", category: "wedding", span: true },
    { id: "g10", url: px(40003887, 800, 1000), caption: "Hoppers & Sri Lankan breakfast", category: "food" },
    { id: "g11", url: px(19510302, 800, 1000), caption: "Evening pour at the counter", category: "pub" },
    { id: "g12", url: px(40411959, 800, 1000), caption: "Anniversary room decoration", category: "suites" },
    { id: "g13", url: px(5175687, 1200, 800), caption: "Poruwa ritual — pouring of water", category: "wedding", span: true },
    { id: "g14", url: px(32689479, 800, 1000), caption: "Royal banquet buffet line", category: "food" },
    { id: "g15", url: px(9419360, 800, 1000), caption: "Whisky, neat — pub corner", category: "pub" },
    { id: "g16", url: px(10890710, 800, 1000), caption: "Twin room for outstation family", category: "suites" },
  ],

  testimonials: {
    eyebrow: "Google Reviews",
    title: "Rated 4.8 on Google by our guests",
    rating: "4.8 · 204 Google Reviews",
    reviewUrl:
      "https://www.google.com/maps/place/Kethumathiya+Banquet+hall,+Pub+%26+Restaurant/@7.1093068,80.0305098,17z/data=!4m11!3m10!1s0x3ae2fd6522c772c3:0xe4c3748406b988e4!5m2!4m1!1i2!8m2!3d7.1093068!4d80.0330847!9m1!1b1!16s%2Fg%2F11gxx7jwz8?entry=ttu",
    items: [
      {
        id: "t1",
        quote:
          "We had my younger sister's wedding at Kethumathiya Hotel, and honestly, we couldn't have asked for a better experience. The decorations were beautiful, the food was excellent, and the entire staff was friendly, helpful and professional.",
        name: "Terra Vista",
        event: "Wedding · 5.0 ★ Google Review",
      },
      {
        id: "t2",
        quote:
          "We celebrated our friend Deshan's Homecoming at Kethumathiya Hotel, and honestly, it was one of the best experiences we have ever had. The hall arrangement, amazing decorations, beautiful atmosphere, and the food were simply unforgettable.",
        name: "Maneth Pahan",
        event: "Homecoming · 5.0 ★ Google Review",
      },
      {
        id: "t3",
        quote:
          "Everything was perfectly organized, the food was delicious, and the service was excellent. A special mention goes to Mr. Sameera, who personally checked on us throughout the event and made sure we were comfortable.",
        name: "Jayantha Thilakarathna",
        event: "Function · 5.0 ★ Google Review",
      },
      {
        id: "t4",
        quote:
          "The hotel offers excellent service, delicious food, a clean and comfortable environment, and a beautiful atmosphere. The staff are very friendly, helpful, and welcoming. Highly recommended!",
        name: "Maduranga Prasad",
        event: "Guest · 5.0 ★ Google Review",
      },
      {
        id: "t5",
        quote:
          "The garden setup was truly beautiful, and the dinner arrangement in the garden was absolutely amazing. Everything was perfectly planned and beautifully organized, creating a lovely atmosphere that made the evening extra special.",
        name: "Book Pdf",
        event: "Garden Dinner · 5.0 ★ Google Review",
      },
    ],
  },

  booking: {
    eyebrow: "Book & Inquire",
    title: "Hold your date in under a minute",
    lead: "Fill this in and it goes straight to our WhatsApp with your details pre-written. We reply with availability and a written estimate — usually the same day.",
    eventTypes: ["Wedding", "Engagement", "Birthday", "Dining", "Room Booking"],
    success: "Thank you! Your inquiry is ready in WhatsApp — press send and our banquet team will confirm shortly.",
  },

  contact: {
    addressLabel: "Find us",
    address: "No. 16/52/A, Bemmulla Road, Yakkala, Sri Lanka",
    phones: ["+94 70 639 6365", "+94 76 039 6365", "+94 33 229 2246"],
    whatsapp: "94706396365",
    email: "hello@kethumathiya.lk",
    facebook: "https://www.facebook.com/Kethumathiya/",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Kethumathiya+Bemmulla+Road+Yakkala+Sri+Lanka",
    hours: [
      { id: "h1", label: "Banquet Consultations", value: "8:00 AM – 8:00 PM" },
      { id: "h2", label: "Restaurant & Pub", value: "Open Daily" },
      { id: "h3", label: "Kitchen last order", value: "10:30 PM" },
      { id: "h4", label: "Reception / Check-in", value: "24 Hours" },
    ],
  },

  footer: {
    blurb:
      "A banquet hall, multi-cuisine restaurant, pub & lounge and AC guest suites on Bemmulla Road, Yakkala — hosting weddings, engagements and family celebrations across the Gampaha district.",
    copyright: "Kethumathiya Banquet Hall, Pub & Restaurant. All rights reserved.",
  },

  imagekit: {
    endpoint: "https://ik.imagekit.io/YOUR_IMAGEKIT_ID/",
    transform: "tr:w-1200,q-80,fo-auto",
  },
};

/* ---------- ImageKit helper ---------- */

/**
 * If a URL lives on the configured ImageKit endpoint, the transform string is
 * injected right after the endpoint so images are served optimised.
 * e.g. https://ik.imagekit.io/abc/hall.jpg -> https://ik.imagekit.io/abc/tr:w-1200,q-80/hall.jpg
 */
export function applyImageKit(url: string, endpoint: string, transform: string): string {
  const clean = (url || "").trim();
  if (!clean || !endpoint || !transform) return clean;
  const base = endpoint.trim().replace(/\/$/, "") + "/";
  if (!clean.startsWith(base)) return clean;
  const rest = clean.slice(base.length).replace(/^tr:[^/]*\//, "");
  return `${base}tr:${transform.replace(/^tr:/, "")}/${rest}`;
}

export const waLink = (number: string, message: string) =>
  `https://wa.me/${number.replace(/[^\d]/g, "")}?text=${encodeURIComponent(message)}`;
