const enSite = {
  meta: {
    title: "Daily Horoscopes, Zodiac Compatibility, and Astrology Guides | Astro-va",
    description:
      "Read daily horoscopes, zodiac compatibility tools, and calm astrology guides with practical love, work, money, and energy notes for your own sign.",
  },
  navigation: {
    links: [
      { href: "/horoscopes", label: "Horoscopes" },
      { href: "/ai-horoscope", label: "Personal" },
      { href: "/guides/weekly-horoscopes", label: "Guides" },
      { href: "/deep-guide", label: "Deep Guide" },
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
      title: "A calmer daily horoscope you can actually return to.",
      description:
        "Read your sign in under a minute, then go deeper when you want context for love, work, money, energy, and the small choice that makes the day easier.",
      primaryCta: "Read today's signs",
      secondaryCta: "Save my sign",
      imageAlt: "A dark Orion constellation star field photographed through a telescope",
      highlights: [
        {
          label: "Daily",
          value: "12 sign readings",
          description:
            "Every sign includes love, work, money, energy, and one practical next step.",
        },
        {
          label: "Personal",
          value: "Optional profile",
          description:
            "Save your birth date only if you want the homepage to open around your sign.",
        },
        {
          label: "Reader-first",
          value: "No forced gate",
          description:
            "Public horoscopes, guides, and playful tools stay available without an account.",
        },
      ],
      trust: [
        "Mobile-first pages with short, structured sections",
        "Astrology as entertainment and reflection, never professional advice",
        "Turkish and English editions kept in the same product structure",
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
        title: "Use the deep reading guide when one paragraph is not enough",
        description:
          "A free, structured guide helps you read timing, relationships, attention, and small rituals without asking you to buy anything today.",
        cta: "Open the deep guide",
      },
    },
    valueLadder: {
      eyebrow: "How Astro-va works",
      title: "Start free, personalize only when it helps",
      description:
        "The product path is intentionally simple: public daily reading first, optional saved profile second, deeper reflection when you want it, and a weekly note for return visits.",
      steps: [
        {
          title: "Public daily reading",
          description:
            "Choose any sign and read the full daily horoscope without signing in.",
          href: "/horoscopes",
          cta: "Browse signs",
        },
        {
          title: "Optional personalization",
          description:
            "Create a free profile only if you want your sign, age, and quick reading ready on the homepage.",
          href: "/login?mode=register",
          cta: "Create profile",
        },
        {
          title: "Deeper context",
          description:
            "Use guides and the deep reading page to turn a quick paragraph into a calmer check-in.",
          href: "/deep-guide",
          cta: "Open guide",
        },
        {
          title: "Future membership interest",
          description:
            "There is nothing to buy today. The email list is where future member updates will be announced.",
          href: "#newsletter",
          cta: "Join weekly note",
        },
      ],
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
      action: "Practical action",
      avoid: "What to avoid",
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
      "Enter a few details and receive a tailored reflection instantly. The tool still works without an account; saved profiles also personalize the homepage.",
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
      error: "Copy failed",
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
        "Use Astro-va's practical deep astrology guide for timing prompts, relationship reflection, grounded rituals, and responsible daily journaling.",
    },
    eyebrow: "Deep guide",
    title: "A deeper astrology guide you can actually use today",
    description:
      "Use this free editorial guide to turn a daily horoscope into a calmer check-in: read the day's timing, notice relationship patterns, make one practical choice, and keep the mystical parts light.",
    lockedTitle: "Deep reading guide",
    lockedDescription:
      "Use a fuller structure for timing, relationships, attention, journaling, and grounded reflection.",
    premiumTitle: "Deep reading guide",
    premiumDescription:
      "A free framework for reading today's energy with more intention and less noise.",
    bullets: [
      "Read timing as morning, afternoon, and evening prompts",
      "Translate relationship tension into a clear next action",
      "Choose a short grounding ritual that does not interrupt the day",
      "Use astrology as a reflection tool, not a rulebook",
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
    note: "Clear daily astrology, a personal start screen, and useful zodiac guides.",
    stack: "Public readings stay open. Accounts only add saved personalization, and analytics remains optional.",
    legalLabel: "Legal",
    languageLabel: "Language",
    trust: [
      "Accounts are optional",
      "Optional analytics only after consent",
      "Astrology is entertainment, not professional advice",
    ],
  },
};

export default enSite;
