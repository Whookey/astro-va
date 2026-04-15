const enSite = {
  meta: {
    title: "Astro-va Horoscope Hub",
    description:
      "Daily zodiac readings, AI-powered personalized horoscopes, fun viral tools, and bilingual astrology content built for speed and SEO.",
  },
  navigation: {
    links: [
      { href: "/ai-horoscope", label: "AI Horoscope" },
      { href: "/premium", label: "Premium" },
    ],
  },
  header: {
    brand: "Astro-va",
    tagline: "Daily astrology, premium rituals, and viral tools",
    languageLabel: "Language",
    signedInAs: "Signed in as",
    logout: "Logout",
    login: "Sign in / Join",
  },
  home: {
    hero: {
      eyebrow: "Daily Horoscope Platform",
      title: "Modern daily horoscope experience built to feel personal and premium.",
      description:
        "Explore 12 zodiac signs, read today's horoscope in Turkish or English, unlock a personalized AI reading, and keep visitors engaged with playful shareable tools.",
      primaryCta: "Read today's signs",
      secondaryCta: "Try AI horoscope",
      highlights: [
        {
          label: "Daily",
          value: "12 zodiac pages",
          description:
            "Every zodiac sign gets its own SEO-friendly route with dedicated metadata and fallback handling.",
        },
        {
          label: "AI",
          value: "1 free reading",
          description:
            "Fast personalized horoscope generation with cache-aware request control and upgrade messaging.",
        },
        {
          label: "Engagement",
          value: "Shareable tools",
          description:
            "Fun interactive tools are built to boost time-on-site and social sharing without requiring login.",
        },
      ],
    },
    sections: {
      zodiac: {
        eyebrow: "Zodiac signs",
        title: "Choose your sign and read today's energy",
        description:
          "Each page is prepared for separate content per language and can display a fallback state if today's horoscope has not been published yet.",
      },
      ai: {
        eyebrow: "AI feature",
        title: "Personalized horoscope with birth date and time",
        description:
          "Visitors can request one short AI horoscope per day for free, with caching and upgrade prompts already built in.",
        cta: "Open AI horoscope",
      },
      tools: {
        eyebrow: "Interactive tools",
        title: "Viral experiences that keep people clicking",
        description:
          "Quick-result widgets create lightweight, shareable moments that feel playful instead of gimmicky.",
      },
      premium: {
        eyebrow: "Monetization",
        title: "A premium layer ready for upsell",
        description:
          "Locked cards, upgrade prompts, and subtle ad placeholders are woven into the layout without hurting readability.",
        cta: "View premium preview",
      },
    },
  },
  horoscope: {
    fallbackTitle: "Today's horoscope is being prepared.",
    fallbackDescription:
      "No fresh reading has been published for this sign yet. Check back later for today's love, career, money, and surprise insights.",
    backToHome: "Back to homepage",
    sections: {
      love: "Love",
      career: "Career",
      money: "Money",
      surprise: "Surprise",
    },
    todayLabel: "Today's horoscope",
    premiumTitle: "Premium energy reading",
    premiumDescription:
      "Unlock deeper compatibility notes, favorable time windows, and an extended personal forecast.",
    premiumCta: "See premium preview",
  },
  ai: {
    meta: {
      title: "AI Horoscope | Astro-va",
      description:
        "Get a short personalized horoscope powered by OpenAI using your birth date and optional birth time.",
    },
    eyebrow: "Personalized reading",
    title: "Get your AI daily horoscope",
    description:
      "Enter your birth date and optional birth time to receive a short and engaging personalized horoscope.",
    form: {
      birthDate: "Birth date",
      birthTime: "Birth time (optional)",
      submit: "Generate my horoscope",
      helper: "Free users can request one AI horoscope per day.",
      loading: "Generating your personalized reading...",
    },
    resultTitle: "Your personalized reading",
    cachedBadge: "Served from cache",
    loginPrompt: "Log in with email to carry your usage history across devices.",
    limitTitle: "Free limit reached",
    limitDescription:
      "You already used your free AI reading for today. Upgrade to premium to unlock more daily personalized content.",
    upgradeCta: "View premium options",
    unavailableTitle: "AI setup needed",
    unavailableDescription:
      "Add your OpenAI API key to enable personalized horoscope generation in production.",
  },
  login: {
    meta: {
      title: "Email Login | Astro-va",
      description:
        "Create a lightweight email session to save your daily AI usage history and prepare for premium upgrades.",
    },
    eyebrow: "Simple access",
    title: "Sign in with your email",
    description:
      "This lightweight session system is intentionally simple and scalable, making it easy to extend later with OTP or magic links.",
    emailLabel: "Email address",
    submit: "Continue with email",
    success: "You are signed in and your AI usage will now be tracked to your account.",
    alreadySignedIn: "You are already signed in.",
  },
  tools: {
    overview: [
      {
        key: "texting",
        title: "Who will text you today?",
        description:
          "A playful prediction tool that guesses who might pop into your messages.",
      },
      {
        key: "compatibility",
        title: "Love compatibility calculator",
        description:
          "Compare two names and get a dramatic score with a fun share-ready verdict.",
      },
      {
        key: "lucky-number",
        title: "Lucky number generator",
        description:
          "Generate your lucky numbers for the day with a small ritual-inspired explanation.",
      },
    ],
    share: {
      button: "Copy share link",
      copied: "Share link copied",
    },
    texting: {
      metaTitle: "Who Will Text You Today? | Astro-va",
      metaDescription:
        "A playful daily prediction tool that guesses who is most likely to message you today.",
      eyebrow: "Viral tool",
      title: "Who will text you today?",
      description:
        "Enter your name and we will generate a playful prediction you can share with friends.",
      fields: {
        name: "Your name",
      },
      submit: "Reveal my result",
      resultTitle: "Today's message magnet",
    },
    compatibility: {
      metaTitle: "Love Compatibility Calculator | Astro-va",
      metaDescription:
        "Check the playful compatibility score between two names and share the result.",
      eyebrow: "Viral tool",
      title: "Love compatibility calculator",
      description:
        "Compare two names for a fun compatibility percentage and a short relationship vibe.",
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
        "Generate a daily lucky number with a fun shareable explanation.",
      eyebrow: "Viral tool",
      title: "Lucky number generator",
      description:
        "Use your name to generate a lucky number and a short cosmic note for today.",
      fields: {
        name: "Your name",
      },
      submit: "Generate lucky number",
      resultTitle: "Your lucky result",
    },
  },
  premium: {
    meta: {
      title: "Premium Preview | Astro-va",
      description:
        "See the locked premium astrology area with extended readings, rituals, and deeper compatibility content.",
    },
    eyebrow: "Premium",
    title: "Premium astrology designed for upgrades",
    description:
      "This section previews how locked insights, deeper readings, and premium membership prompts will look in production.",
    lockedTitle: "Locked premium content",
    lockedDescription:
      "Premium members will unlock extended cosmic timing, relationship notes, and richer daily rituals.",
    bullets: [
      "Extended daily horoscope commentary",
      "Priority access to personalized AI readings",
      "Premium compatibility and ritual content",
    ],
    cta: "Upgrade coming soon",
  },
  ads: {
    label: "AdSense placeholder",
    description: "Reserved space for non-intrusive monetization blocks.",
  },
  footer: {
    note: "Built for SEO, fast page loads, and premium-feeling engagement.",
    stack: "Next.js 16 | Prisma ORM | OpenAI API | PostgreSQL",
  },
};

export default enSite;
