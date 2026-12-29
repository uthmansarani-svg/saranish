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
    telegram: "",
    youtube: "",
    instagram: "",
    github: "",
    featuredRepo: ""
  },

  // ── Custom Links ──
  links: [
    { id: "telegram", label: { fa: "تلگرام شخصی", en: "Telegram Personal" }, url: "https://t.me/Gholami", icon: "chat", color: "197,164,93", handle: "@Gholami" }
    // کانال: بعد از گذاشتن آیدی، یک ویرگول بعد از خط بالا بگذار و // خط زیر را پاک کن
    // { id: "channel", label: { fa: "کانال تلگرام", en: "Telegram Channel" }, url: "https://t.me/CHANNEL", icon: "chat", color: "197,164,93", handle: "@CHANNEL" }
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
    map: true,
    snake: false,
    terminal: true,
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
      a2: [232, 213, 166]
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
