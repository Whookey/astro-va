const enSite = {
  meta: {
    title: "Astro-va | Daily Horoscopes and Personal Astrology",
    description:
      "Read today's horoscope, get a personal AI reading from your birth details, and try playful astrology tools.",
  },
  navigation: {
    links: [
      { href: "/horoscopes", label: "Horoscopes" },
      { href: "/ai-horoscope", label: "AI" },
    ],
  },
  header: {
    brand: "Astro-va",
    tagline: "Daily horoscopes and personal astrology",
    languageLabel: "Language",
    signedInAs: "Signed in as",
    logout: "Logout",
    login: "Sign in with Google",
  },
  home: {
    hero: {
      eyebrow: "Today's energy",
      title: "Daily horoscopes, without the noise.",
      description:
        "Choose your sign for a quick daily reading, or get a short AI reading shaped by your birth details.",
      primaryCta: "Horoscopes",
      secondaryCta: "AI reading",
      highlights: [
        {
          label: "Today",
          value: "12 signs",
          description:
            "Read love, career, money, and surprise notes for your sign in one place.",
        },
        {
          label: "Personal",
          value: "AI reading",
          description:
            "Use your birth date, time, and profile preferences for a reading that feels closer to you.",
        },
        {
          label: "Simple",
          value: "Fast pages",
          description:
            "Try love compatibility, lucky numbers, and message predictions you can share.",
        },
      ],
    },
    sections: {
      zodiac: {
        eyebrow: "Zodiac signs",
        title: "Choose your sign and read today's energy",
        description:
          "Short, easy-to-read guidance you can carry with you through the day.",
      },
      ai: {
        eyebrow: "Personal reading",
        title: "A daily reading shaped by your birth details",
        description:
          "Complete your profile so your focus area, relationship status, and preferred tone can be reflected in your reading.",
        cta: "Get my personal reading",
      },
      tools: {
        eyebrow: "Mini tools",
        title: "Quick, playful results made to share",
        description:
          "Type a name, reveal the result, and share it with a friend or keep the little smile for yourself.",
      },
      premium: {
        eyebrow: "Premium",
        title: "Deeper readings are coming soon",
        description:
          "Longer daily readings, timing notes, and relationship insights are being prepared for Premium.",
        cta: "Explore Premium",
      },
    },
  },
  horoscopes: {
    meta: {
      title: "Daily Horoscopes | Astro-va",
      description:
        "Choose your zodiac sign and read today's short love, career, money, and surprise horoscope.",
    },
    eyebrow: "Horoscopes",
    title: "Choose your sign",
    description:
      "All daily horoscope pages are gathered here so the homepage can stay calm and focused.",
    aiCta: "Get an AI reading",
  },
  horoscope: {
    fallbackTitle: "Today's horoscope is being prepared.",
    fallbackDescription:
      "A fresh reading has not been published for this sign yet. Check back soon for love, career, money, and surprise notes.",
    backToHome: "Back to homepage",
    sections: {
      love: "Love",
      career: "Career",
      money: "Money",
      surprise: "Surprise",
    },
    todayLabel: "Today's horoscope",
    premiumTitle: "Want a deeper reading?",
    premiumDescription:
      "Premium will bring richer timing, relationship, and focus notes for your day.",
    premiumCta: "Explore Premium",
  },
  ai: {
    meta: {
      title: "Personal AI Horoscope | Astro-va",
      description:
        "Use your birth date and optional birth time to get a short personal daily horoscope.",
    },
    eyebrow: "Personal reading",
    title: "Get today's personal reading",
    description:
      "Enter your birth details and receive one short paragraph about today's energy, focus, and direction.",
    form: {
      birthDate: "Birth date",
      birthTime: "Birth time (optional)",
      submit: "Create my reading",
      helper: "You can get one free personal reading each day.",
      loading: "Preparing your personal reading...",
    },
    resultTitle: "Your personal reading",
    cachedBadge: "Today's reading",
    loginPrompt:
      "Sign in with Google to save your profile and connect readings to your account.",
    limitTitle: "Today's free reading is used",
    limitDescription:
      "You already used today's free personal reading. Explore Premium for more personal guidance.",
    upgradeCta: "Explore Premium",
    unavailableTitle: "Personal readings are not ready right now",
    unavailableDescription:
      "We could not create your reading at the moment. Please try again shortly.",
  },
  login: {
    meta: {
      title: "Google Sign In | Astro-va",
      description:
        "Sign in with Google to save your profile and connect personal horoscope readings to your account.",
    },
    eyebrow: "Simple access",
    title: "Sign in with Google",
    description:
      "Continue with your Google account to save your profile and keep personal AI readings connected to you.",
    googleSubmit: "Continue with Google",
    success: "You are signed in and your personal readings are connected to your account.",
    alreadySignedIn: "You are already signed in.",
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
      title: "Astro-va Premium | Coming Soon",
      description:
        "Explore Astro-va Premium for longer daily readings, personal rituals, and relationship insights.",
    },
    eyebrow: "Premium",
    title: "A deeper and more personal astrology experience",
    description:
      "Premium will help you read your day in more detail, spot useful timing windows, and plan small rituals around your energy.",
    lockedTitle: "Premium is coming soon",
    lockedDescription:
      "We are preparing longer readings, relationship notes, and personal rituals for members.",
    bullets: [
      "More detailed daily horoscope readings",
      "Personal focus and timing notes",
      "Compatibility insights and mini rituals",
    ],
    cta: "Coming soon",
  },
  ads: {
    label: "Quick pause",
    description: "A small breathing space before you continue your reading.",
  },
  footer: {
    note: "Short, clear, and playful astrology every day.",
    stack: "Catch the day's energy with Astro-va.",
  },
};

export default enSite;
