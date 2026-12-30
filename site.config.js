const config = {
  // ── Identity ──
  name: "SARANISH",
  shortName: "Sarani",

  tagline: {
    fa: "میان اندیشه و تجربه",
    en: "Between Thought and Experience"
  },

  description: {
    fa: "مسیر شخصی",
    en: "A Personal Journey"
  },

  signature: "A World of My Own",
  cardSubtitle: "PERSONAL · THOUGHTS · EXPERIENCES",
  showCredit: false,

  // ── Languages ──
  languages: ["fa", "en"],
  defaultLang: "fa",

  // ── Social Accounts ──
  social: {
    telegram: "nova_config_shop",
    youtube: "",
    instagram: "ablfz.sarani",
    github: "uthmansarani-svg",
    featuredRepo: ""
  },

  // ── Custom Links ──
  links: [
    { id: "chat", label: { fa: "آیدی تلگرام", en: "Telegram ID" }, url: "https://t.me/ablfazl_sarani", icon: "chat", color: "197,164,93", handle: "@ablfazl_sarani" }
  ],

  // ── Projects ──
  projects: [],

  // ── Donation ──
  donate: {
    enabled: false
  },

  // ── Sections ──
  sections: {
    videos: false,
    posts: false,
    project: false,
    projects: false,
    tip: false,
    guestbook: true,
    map: false,
    snake: true,
    terminal: false,
    achievements: true,
    visitorCard: true,
    qr: true,
    lite: true,
    xmas: false,
    clickStats: true
  },

  // ── Theme ──
  theme: {
    accent: {
      a1: [197, 164, 93],
      a2: [255, 248, 231]
    }
  },

  // ── Appearance ──
  appearance: {
    darkLightMode: true,
    defaultTheme: "light",
    darkAccent: [197, 164, 93],
    lightAccent: [197, 164, 93]
  },

  // ── SEO & Social Preview ──
  seo: {
    enabled: true,
    title: "SARANISH | میان اندیشه و تجربه",
    description: "مسیر شخصی؛ فضایی برای اندیشه‌ها، تجربه‌ها و روایت زندگی.",
    image: "/og-image.png",
    locale: "fa_IR"
  },

  // ── Custom 404 ──
  notFound: {
    enabled: true,

    title: {
      fa: "اینجا مسیری وجود ندارد!",
      en: "This path doesn't exist!"
    },

    description: {
      fa: "به نظر می‌رسد در مسیر اشتباهی قرار گرفته‌ای.",
      en: "It seems you've taken a wrong turn."
    },

    button: {
      fa: "بازگشت به خانه",
      en: "Back to Home"
    }
  },

  // ── Hub ──
  hubCountry: "DE",
  hubLabel: "SARANISH",
  terminalUser: "sarani",

  // ── Security ──
  securityContact: ""
};

export default config;
