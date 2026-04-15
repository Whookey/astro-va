const enSite = {
  meta: {
    title: "Daily Horoscopes and Zodiac Readings | Astro-va",
    description:
      "Read clear daily horoscopes, zodiac sign profiles, compatibility notes, and personal astrology tools in English and Turkish.",
  },
  navigation: {
    links: [
      { href: "/horoscopes", label: "Horoscopes" },
      { href: "/ai-horoscope", label: "Personal" },
      { href: "/premium", label: "Deep Guide" },
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
    ],
  },
  header: {
    brand: "Astro-va",
    tagline: "Daily horoscopes with calm, practical astrology",
    languageLabel: "Language",
  },
  home: {
    hero: {
      eyebrow: "Daily astrology",
      title: "Read today's horoscope with clarity, depth, and a softer pace.",
      description:
        "Choose your sign, understand the day's love, work, money, and energy themes, then use a personal reading tool when you want a more tailored reflection.",
      primaryCta: "Choose your sign",
      secondaryCta: "Create a personal reading",
      imageAlt: "A dark Orion constellation star field photographed through a telescope",
      highlights: [
        {
          label: "Daily",
          value: "12 complete signs",
          description:
            "Every sign includes structured guidance for love, career, money, and the day's useful surprise.",
        },
        {
          label: "Profile",
          value: "Real sign depth",
          description:
            "Read elements, ruling planets, strengths, growth edges, and compatibility notes without filler.",
        },
        {
          label: "Private",
          value: "No account required",
          description:
            "Personal tools run in your browser and do not require a login or database profile.",
        },
      ],
      trust: [
        "Static-first pages for fast mobile browsing",
        "Entertainment-focused guidance, never professional advice",
        "Bilingual Turkish and English content parity",
      ],
    },
    sections: {
      zodiac: {
        eyebrow: "Zodiac signs",
        title: "Choose your sign and read today's energy",
        description:
          "Start with your daily reading, then continue into the sign profile for traits, compatibility, element, and ruling planet.",
      },
      tools: {
        eyebrow: "Mini tools",
        title: "Quick, playful results made to share",
        description:
          "Type a name, reveal a result, and keep the moment light. These tools are for fun, not certainty.",
      },
      premium: {
        eyebrow: "Deep guide",
        title: "Use the deeper reading guide when one paragraph is not enough",
        description:
          "A free, structured guide helps you read timing, relationships, attention, and small rituals without a paywall or fake checkout.",
        cta: "Open the deep guide",
      },
    },
  },
  horoscopes: {
    meta: {
      title: "Daily Horoscopes for All Zodiac Signs | Astro-va",
      description:
        "Choose your zodiac sign and read today's love, career, money, and energy horoscope with a complete sign profile.",
    },
    eyebrow: "Horoscopes",
    title: "Choose your zodiac sign",
    description:
      "Each page combines today's structured horoscope with a useful profile of the sign's element, ruling planet, strengths, growth edges, and compatibility.",
    aiCta: "Create a personal reading",
  },
  horoscope: {
    fallbackTitle: "Today's reading",
    fallbackDescription:
      "Today's guidance is available in the sections below, with practical notes for overview, love, career, money, wellness, and luck.",
    backToHome: "Back to homepage",
    sections: {
      overview: "Overview",
      love: "Love",
      career: "Career",
      money: "Money",
      wellness: "Wellness",
      surprise: "Luck",
    },
    todayLabel: "Today's horoscope",
    premiumTitle: "Want to go deeper?",
    premiumDescription:
      "Use the deep reading guide for timing prompts, relationship reflection, and a small grounding ritual.",
    premiumCta: "Open the guide",
    profileHeading: "Sign profile",
    strengthsHeading: "Strengths",
    growthHeading: "Growth edges",
    compatibilityHeading: "Compatibility",
    dailyFocusHeading: "Today's focus",
    relatedHeading: "Suggested next readings",
  },
  ai: {
    meta: {
      title: "Personal Horoscope Generator | Astro-va",
      description:
        "Create a private browser-based personal horoscope from your birth date, focus area, and preferred reading tone.",
    },
    eyebrow: "Personal reading",
    title: "Create a private personal horoscope",
    description:
      "Enter a few details and receive a tailored reflection instantly. The tool runs in your browser, so no login, database, or paid API call is required.",
    form: {
      name: "Name or nickname",
      birthDate: "Birth date",
      birthTime: "Birth time (optional)",
      focusArea: "Focus area",
      tone: "Reading tone",
      submit: "Create my reading",
      helper:
        "This is an astrology-inspired reflection for entertainment and self-check-in, not professional advice.",
      loading: "Preparing your reading...",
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
    resultTitle: "Your personal reading",
    resetCta: "Create another reading",
    invalidDate: "Enter a valid birth date that is not in the future.",
  },
  tools: {
    overview: [
      {
        key: "texting",
        title: "Who will text you today?",
        description:
          "Type your name and see who might pop into your messages today.",
      },
      {
        key: "compatibility",
        title: "Love compatibility calculator",
        description:
          "Enter two names and reveal a playful compatibility score.",
      },
      {
        key: "lucky-number",
        title: "Lucky number generator",
        description:
          "Find today's lucky number and a tiny cosmic note for your day.",
      },
    ],
    share: {
      button: "Copy share link",
      copied: "Link copied",
    },
    texting: {
      metaTitle: "Who Will Text You Today? | Astro-va",
      metaDescription:
        "Guess who is most likely to message you today with a playful astrology-inspired result.",
      eyebrow: "Playful test",
      title: "Who will text you today?",
      description:
        "Enter your name and let today's message energy do its thing.",
      fields: {
        name: "Your name",
      },
      submit: "Reveal the prediction",
      resultTitle: "Today's message energy",
    },
    compatibility: {
      metaTitle: "Love Compatibility Calculator | Astro-va",
      metaDescription:
        "Calculate a playful love compatibility score between two names and share the result.",
      eyebrow: "Love test",
      title: "Love compatibility calculator",
      description:
        "Enter two names and see the relationship vibe as a fun percentage.",
      fields: {
        firstName: "First name",
        secondName: "Second name",
      },
      submit: "Calculate compatibility",
      resultTitle: "Compatibility result",
    },
    luckyNumber: {
      metaTitle: "Lucky Number Generator | Astro-va",
      metaDescription:
        "Get today's lucky number and a short cosmic note.",
      eyebrow: "Number of the day",
      title: "Lucky number generator",
      description:
        "Enter your name and discover today's lucky number with a short note.",
      fields: {
        name: "Your name",
      },
      submit: "Show my lucky number",
      resultTitle: "Your lucky result",
    },
  },
  premium: {
    meta: {
      title: "Deep Horoscope Reading Guide | Astro-va",
      description:
        "Use Astro-va's deeper astrology guide for timing prompts, compatibility reflection, and daily ritual ideas.",
    },
    eyebrow: "Deep guide",
    title: "A deeper astrology guide you can use today",
    description:
      "Premium-style guidance is available as a practical free guide: read the day's timing, notice relationship patterns, and choose a small ritual that fits your energy.",
    lockedTitle: "Deep reading guide",
    lockedDescription:
      "Use a fuller structure for timing, relationships, attention, and grounded reflection.",
    premiumTitle: "Deep reading guide",
    premiumDescription:
      "A free framework for reading today's energy with more intention and less noise.",
    bullets: [
      "Read timing as morning, afternoon, and evening prompts",
      "Translate relationship tension into a clear next action",
      "Choose a short grounding ritual that does not interrupt the day",
    ],
    cta: "Open the guide",
  },
  ads: {
    ariaLabel: "Reserved advertising space",
    label: "Sponsor space",
    description:
      "Reserved for a clearly labeled ad placement. Space is kept stable so reading does not shift when ads are enabled.",
  },
  footer: {
    note: "Clear daily astrology, useful zodiac profiles, and private browser-based tools.",
    stack: "Built static-first for fast, low-cost reading.",
    legalLabel: "Legal",
    languageLabel: "Language",
    trust: [
      "No account required",
      "Optional analytics only after consent",
      "Astrology is entertainment, not professional advice",
    ],
  },
};

export default enSite;
