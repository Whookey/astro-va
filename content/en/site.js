const enSite = {
  meta: {
    title: "Astrova | Zodiac Social Game App, Daily Horoscope, Compatibility",
    description:
      "Astrova is the zodiac social game app where you read your daily horoscope, collect stars, level up your profile, earn badges, and join the community.",
  },
  navigation: {
    links: [
      { href: "/", label: "Astrova" },
      { href: "/daily-horoscope", label: "Daily Horoscope" },
      { href: "/zodiac", label: "Zodiac Signs" },
      { href: "/compatibility", label: "Compatibility" },
      { href: "/early-access", label: "Early Access" },
    ],
  },
  header: {
    brand: "Astrova",
    tagline: "Zodiac social game app with daily horoscope and community play",
    languageLabel: "Language",
    menuLabel: "Menu",
  },
  home: {
    hero: {
      eyebrow: "Zodiac social game app",
      title: "Start with your zodiac sign. Raise your star.",
      description:
        "Discover your daily horoscope, collect stars in the game, build your profile, unlock badges, and join the Astrova community.",
      primaryCta: "Join Early Access",
      secondaryCta: "Explore Astrova",
      imageAlt: "Astrova mobile app concept screens with horoscope, game, profile, community, and compatibility views",
      highlights: [
        {
          label: "Daily",
          value: "Horoscope rhythm",
          description: "Check the tone of the day and return with one practical next step.",
        },
        {
          label: "Play",
          value: "Collect stars",
          description: "Turn zodiac identity into progress with a simple star-collecting loop.",
        },
        {
          label: "Social",
          value: "Community feed",
          description: "Follow signs, discover people, and build your Astrova profile over time.",
        },
      ],
      trust: [
        "Fast mobile-first experience",
        "Entertainment-first astrology with clear limits",
        "Bilingual Turkish and English product structure",
      ],
    },
    sections: {
      zodiac: {
        eyebrow: "Zodiac hub",
        title: "Explore all zodiac signs",
        description:
          "Move from daily readings into sign identity, element, ruling planet, strengths, growth edges, and compatibility context.",
      },
      tools: {
        eyebrow: "App features",
        title: "Astrova blends content, play, and community",
        description:
          "The website introduces the product and keeps astrology content useful, searchable, and connected to the app journey.",
      },
      premium: {
        eyebrow: "Product depth",
        title: "More than a horoscope page",
        description:
          "Astrova is designed as a growth engine: app discovery, SEO content, trust pages, and conversion paths all live in one product system.",
        cta: "See the full experience",
      },
    },
    valueLadder: {
      eyebrow: "How Astrova works",
      title: "Move from your sign to your star level",
      description:
        "Astrova starts with zodiac identity, then adds daily habit loops, profile progress, and social discovery that keep the app engaging.",
      steps: [
        {
          title: "Choose your sign",
          description: "Start with the zodiac sign that shapes your identity inside Astrova.",
          href: "/zodiac",
          cta: "Explore signs",
        },
        {
          title: "Read your daily horoscope",
          description: "Use the daily reading as your starting energy check for the day.",
          href: "/daily-horoscope",
          cta: "Read today",
        },
        {
          title: "Collect stars in the game",
          description: "Turn daily engagement into stars, levels, and visible progress on your profile.",
          href: "/early-access",
          cta: "Join early access",
        },
      ],
    },
  },
  horoscopes: {
    meta: {
      title: "Zodiac Signs and Daily Horoscope Hub | Astrova",
      description:
        "Explore zodiac signs, daily horoscope pages, sign traits, and compatibility context inside Astrova's bilingual astrology hub.",
    },
    eyebrow: "Zodiac signs",
    title: "Choose your zodiac sign",
    description:
      "Each sign page combines today's reading with sign identity, element, ruling planet, strengths, growth edges, and compatibility notes.",
    aiCta: "Explore Astrova features",
  },
  horoscope: {
    fallbackTitle: "Today's horoscope",
    fallbackDescription:
      "Today's reading is available below with overview, love, career, money, wellness, luck, and one practical next step.",
    backToHome: "Back to Astrova",
    sections: {
      overview: "Overview",
      love: "Love",
      career: "Career",
      money: "Money",
      wellness: "Wellbeing",
      surprise: "Luck",
      action: "Practical action",
      avoid: "What to avoid",
    },
    todayLabel: "Today's reading",
    premiumTitle: "Want more from Astrova?",
    premiumDescription:
      "Use the website for the daily note, then continue in the app experience for stars, badges, profiles, and community.",
    premiumCta: "Explore Astrova",
    profileHeading: "Sign profile",
    strengthsHeading: "Strengths",
    growthHeading: "Growth edges",
    compatibilityHeading: "Compatibility",
    dailyFocusHeading: "How to use today's reading",
    relatedHeading: "Suggested next signs",
  },
  ai: {
    meta: {
      title: "Personal Horoscope Reflection | Astrova",
      description:
        "Create a private horoscope reflection from your birth date and focus area inside Astrova's browser-based tool.",
    },
    eyebrow: "Personal reflection",
    title: "Create a private horoscope reflection",
    description:
      "Use a few details to generate a lightweight personal reading. This stays an optional feature and never replaces evidence or professional advice.",
    form: {
      name: "Name or nickname",
      birthDate: "Birth date",
      birthTime: "Birth time (optional)",
      focusArea: "Focus area",
      tone: "Reading tone",
      submit: "Create reflection",
      helper:
        "This feature is for entertainment and self-reflection only. It is not medical, legal, financial, or mental health advice.",
      loading: "Preparing your reflection...",
      options: {
        focusArea: [
          ["love", "Love"],
          ["career", "Career"],
          ["money", "Money"],
          ["energy", "Energy"],
          ["self-growth", "Self-growth"],
        ],
        tone: [
          ["soft", "Soft and supportive"],
          ["direct", "Direct and clear"],
          ["mystic", "Mystic and symbolic"],
          ["playful", "Playful and light"],
        ],
      },
    },
    resultTitle: "Your reflection",
    resetCta: "Create another one",
    invalidDate: "Enter a valid birth date that is not in the future.",
  },
  tools: {
    overview: [
      {
        key: "texting",
        title: "Who will text you today?",
        description: "A playful mini tool for quick shares and light conversation starters.",
      },
      {
        key: "compatibility",
        title: "Love compatibility calculator",
        description: "Use two names as a fun prompt, then move into the deeper compatibility page.",
      },
      {
        key: "lucky-number",
        title: "Lucky number generator",
        description: "Reveal a small daily number and a short symbolic note.",
      },
    ],
    share: {
      button: "Copy share link",
      copied: "Link copied",
      error: "Copy failed",
    },
    texting: {
      metaTitle: "Who Will Text You Today? | Astrova",
      metaDescription: "Reveal a playful daily message prediction in Astrova.",
      eyebrow: "Mini tool",
      title: "Who will text you today?",
      description: "A light astrology-inspired prompt designed for fun, not certainty.",
      fields: {
        name: "Your name",
      },
      submit: "Reveal the result",
      resultTitle: "Today's message energy",
    },
    compatibility: {
      metaTitle: "Love Compatibility Calculator | Astrova",
      metaDescription: "Use Astrova's playful compatibility calculator and then explore the full compatibility hub.",
      eyebrow: "Mini tool",
      title: "Love compatibility calculator",
      description: "Enter two names and turn the result into a better conversation starter.",
      fields: {
        firstName: "First name",
        secondName: "Second name",
      },
      submit: "Calculate compatibility",
      resultTitle: "Compatibility result",
    },
    luckyNumber: {
      metaTitle: "Lucky Number Generator | Astrova",
      metaDescription: "Generate a playful lucky number and a short daily note in Astrova.",
      eyebrow: "Mini tool",
      title: "Lucky number generator",
      description: "Use a small symbolic number as a playful focus point for the day.",
      fields: {
        name: "Your name",
      },
      submit: "Show my number",
      resultTitle: "Your lucky result",
    },
  },
  premium: {
    meta: {
      title: "Astrova Deep Guide",
      description:
        "Read Astrova's deeper astrology guide for timing, relationship reflection, and grounded daily use.",
    },
    eyebrow: "Deep guide",
    title: "A calmer astrology reading framework",
    description:
      "Use the deep guide when you want extra context beyond the short daily reading.",
    lockedTitle: "Deep reading guide",
    lockedDescription: "A free structure for timing, reflection, and grounded use.",
    premiumTitle: "Deep guide",
    premiumDescription: "A reflection framework that keeps the mystical part light and the practical part useful.",
    bullets: [
      "Read timing as prompts, not promises",
      "Translate emotion into one grounded next step",
      "Keep astrology as reflection, not instruction",
      "Return to the app journey when you want play and progress",
    ],
    cta: "Open the guide",
  },
  ads: {
    ariaLabel: "Reserved advertising space",
    label: "Sponsored placement",
    description:
      "Reserved for clearly labeled ads when monetization is enabled without disrupting the reading flow.",
  },
  footer: {
    note: "Astrova brings together daily horoscope content, zodiac identity, game progress, and social discovery.",
    stack:
      "The website stays useful on its own while guiding readers toward the Astrova app, early access, and future downloads.",
    legalLabel: "Legal",
    languageLabel: "Languages",
    trust: [
      "Fast mobile-first pages",
      "Privacy-aware product decisions",
      "Astrology for entertainment and reflection",
    ],
  },
};

export default enSite;
