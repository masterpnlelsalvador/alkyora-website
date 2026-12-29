// Home page copy. Same offer as es.alkyora.com, written for English-speaking small business owners.
// Nothing here is invented: no testimonials, no client numbers. Scenarios are labeled as scenarios.

export const action = {
  label: "Book a free diagnosis",
  href: "/#book",
};

export const hero = {
  eyebrow: "Websites and n8n automations for small businesses",
  headline: "Your website brings customers in. Your system won't let them slip away.",
  subheadline:
    "I build the page that gets people to message you, and the automation that answers them, follows up and warns you when something breaks.",
  note: "Free and no commitment. Send your details and I'll reply with the next steps.",
  facts: ["Prices from $650", "No monthly fee required", "Built by Diego Rivas, El Salvador"],
};

// Only tools named in the FAQ or used in the example sites.
export const tools = {
  label: "Works with the tools you already use",
  items: ["n8n", "WhatsApp", "Google Sheets", "Email", "Web forms", "Make", "Zapier", "CRMs", "AI agents", "Webhooks"],
};

export const scenarios = {
  eyebrow: "Sound familiar?",
  title: "Three places small businesses lose money",
  intro: "Your website, social media, WhatsApp and email work on their own instead of as one system.",
  label: "These are common scenarios, not client cases or promised results.",
  items: [
    {
      title: "A website that doesn't sell",
      who: "Coaches, consultants and creators",
      problem: "People visit your page or your profile, then leave without asking for a quote.",
      fix: "Landing page + form + email or WhatsApp follow-up + a simple automation.",
      need: "Alkyora SmartWeb",
      prefill: "This sounds like me: people visit my website but don't ask for a quote.",
    },
    {
      title: "Messages that get lost",
      who: "Restaurants, salons, clinics, pet services",
      problem: "Messages come in through WhatsApp, Instagram, calls and forms. Some never get an answer.",
      fix: "A website with one clear action + a form + an instant alert + a simple CRM in Google Sheets.",
      need: "Complete system",
      prefill: "This sounds like me: messages come in from everywhere and some get lost.",
    },
    {
      title: "Automations that fail quietly",
      who: "Businesses already using n8n, Make or Zapier",
      problem: "A flow stops working and nobody notices. Nobody on the team knows how it works.",
      fix: "A map of the flow + rebuilt with checks + failure alerts + written handover.",
      need: "Alkyora Automations",
      prefill: "This sounds like me: I have an automation that fails and nobody notices.",
    },
  ],
};

export const twoPieces = {
  eyebrow: "How it works",
  title: "Two pieces. One system.",
  intro: "Each piece works on its own. Together, a new lead never waits in an inbox.",
  steps: [
    { label: "Your website", verb: "captures", copy: "One clear action. The visitor tells you what they need in a minute." },
    { label: "Your automation", verb: "answers", copy: "They get a confirmation right away. You get an alert with their details." },
    { label: "You", verb: "follow up", copy: "Every lead is saved in one place, ready for you to call or write back." },
  ],
};

export const launchCheck = {
  eyebrow: "The 8-Point Launch Check",
  title: "Eight checks before anything goes live",
  intro: "Every website and automation I build goes through the same check. It's built to keep working in month six, not just on launch day.",
  points: [
    { name: "Exposure", question: "What can strangers on the internet see or reach?" },
    { name: "Access", question: "Who can run it, change it or see the data?" },
    { name: "Data flow", question: "What customer data is collected, where does it go, and is any of it sent to AI tools?" },
    { name: "Automation logic", question: "What happens when someone types something wrong or leaves a field empty?" },
    { name: "Error handling", question: "If a step fails or a tool goes down, who finds out, and how fast?" },
    { name: "Documentation", question: "Could someone else understand it and fix it without me?" },
    { name: "Recovery", question: "If something breaks or is misused, how do you get back to normal?" },
    { name: "Trust", question: "Does it protect your customers' experience and your name?" },
  ],
};

export const benefits = {
  title: "What changes for you",
  items: [
    { title: "Every lead gets an answer right away", copy: "Even at night or while you're with a customer." },
    { title: "You hear about problems first", copy: "If a step fails, you get an alert before a customer complains." },
    { title: "It's yours", copy: "Your domain, your accounts and your flows stay in your name." },
    { title: "Anyone can maintain it", copy: "You get written documentation, so you never depend on one person." },
  ],
};

export const examples = {
  eyebrow: "See it working",
  title: "Two example sites I built",
  intro:
    "Both are in Spanish, for businesses in El Salvador. The businesses are fictional. The systems are real.",
  items: [
    {
      name: "Real estate agent",
      status: "Live",
      image: "/assets/examples/real-estate-example.jpg",
      alt: "Phone screenshot of the real estate example site. Headline in Spanish: Tell me what house you're looking for.",
      copy:
        "Fill out the form and you'll get the WhatsApp confirmation yourself. The form is connected to n8n, and the agent gets an alert with your details.",
      link: { label: "Try the live example", href: "https://ejemplo-inmobiliaria.alkyora.com" },
    },
    {
      name: "Dental clinic",
      status: "In progress",
      image: "/assets/examples/dental-clinic-example.jpg",
      alt: "Phone screenshot of the dental clinic example site. Headline in Spanish: Book your appointment in a minute.",
      copy:
        "A patient picks what they need and which day suits them, and the confirmation arrives on WhatsApp. Not live yet.",
      link: null,
    },
  ],
};

export const builder = {
  eyebrow: "Who builds it",
  title: "I'm Diego Rivas.",
  paragraphs: [
    "For years I worked as a virtual assistant for clients in the US and Canada. Answering messages, scheduling and following up was the job. Now I build the systems that do that work.",
    "I started Alkyora because I kept seeing websites and automations built fast and without care. If someone trusts you with their name and phone number, that information deserves protection.",
  ],
  facts: [
    { label: "One person", text: "You talk to me, and I do the work." },
    { label: "In writing", text: "Scope, price and dates before you pay." },
    { label: "From El Salvador", text: "In English, Spanish and Italian." },
  ],
  link: { label: "More about me", href: "/about" },
};

export const guide = {
  eyebrow: "Which one do I need?",
  title: "Three questions, and you'll know where to start",
  questions: [
    {
      id: "website",
      label: "Do you have a website?",
      options: ["No", "Yes, but it doesn't bring messages", "Yes, and it works"],
    },
    {
      id: "messages",
      label: "What happens with the messages you get?",
      options: ["I answer them by hand", "Some get lost", "I have an automation, but it fails"],
    },
    {
      id: "goal",
      label: "What do you want first?",
      options: ["More customers writing to me", "Answer fast without doing it myself", "Both"],
    },
  ],
};

export const plans = {
  eyebrow: "Prices",
  title: "Clear prices, before we talk",
  intro: "Prices in US dollars. The final quote depends on your project, and you get it in writing before you pay.",
  builds: [
    {
      id: "smartweb",
      name: "Alkyora SmartWeb",
      kind: "Website or landing page",
      bestFor: "Coaches, consultants, creators and local businesses whose website or profile doesn't bring in messages.",
      price: "From $650",
      pitch: "A page built for one job: turning visits into messages, quotes and customers.",
      includes: [
        "Built around one clear action",
        "Copy written for your customer, not your catalog",
        "Form and WhatsApp connected and tested",
        "SEO-ready foundation",
        "Launch checklist",
      ],
      excludes: [
        "Corporate sites with more than five pages",
        "Online stores with inventory and payments",
        "Visual identity from scratch",
        "Photo or video production",
      ],
    },
    {
      id: "automations",
      name: "Alkyora Automations",
      kind: "n8n and AI automations",
      bestFor: "Businesses that answer every message by hand, or have n8n, Make or Zapier flows that fail quietly.",
      price: "From $800",
      pitch:
        "Connects the tools you already use, so follow-up stops depending on someone remembering. AI agents and chatbots when the flow needs them.",
      includes: [
        "A map of the flow before touching anything",
        "Built in n8n, connected to your current tools",
        "Checks, error handling and alerts when something fails",
        "Documentation so someone else can maintain it",
        "Handover session with a live test",
      ],
      excludes: [
        "ERP or accounting system migrations",
        "Custom software development",
        "Running the flow for you permanently",
        "Compliance audits or formal penetration testing",
      ],
    },
  ],
  complete: {
    id: "complete",
    name: "Complete system",
    price: "From $2,200",
    pitch: "The website captures, the automation answers, and the two talk to each other. No lead sits in a manual inbox.",
  },
  monitoring: {
    id: "monitoring",
    title: "Monitoring, if you want it",
    intro: "The system is yours. Automations can break on their own when an app or API changes, so I can watch them for you.",
    tiers: [
      { name: "Monitor", price: "$90/mo", flows: "Up to 3 flows", reply: "Reply within 72 business hours", extra: "Alerts, fixes after app or API changes, monthly 8-point report" },
      { name: "Active", price: "$290/mo", flows: "Up to 8 flows", reply: "Reply within 24 business hours", extra: "Everything in Monitor + 4 hours of changes per month" },
      { name: "Operations", price: "$650/mo", flows: "Unlimited flows", reply: "Reply within 4 business hours", extra: "Everything in Active + one new flow per month + direct WhatsApp" },
    ],
    note: "Cancel anytime, no penalty. Servers, tools and APIs are billed separately, and you always know the amount first.",
  },
};

export const servicesPage = {
  eyebrow: "Services",
  title: "What I build, and what it costs",
  intro:
    "Two pieces that work as one system: a website that brings people in, and an automation that answers them. Every price is public.",
};

export const contactPage = {
  emailLabel: "Prefer email?",
  emailNote: "I reply by email with the next steps.",
};

export const notFound = {
  title: "This page doesn't exist",
  copy: "It may have moved when the site changed. Everything I offer is on the home page.",
  homeLabel: "Go to the home page",
};

export const questions = {
  eyebrow: "Questions",
  title: "Before you ask",
  items: [
    {
      question: "How much does it cost?",
      answer:
        "Websites start at $650. Automations start at $800, depending on the tools to connect. A complete system starts at $2,200. The diagnosis is free.",
    },
    {
      question: "Do I have to pay every month?",
      answer:
        "No. The system is yours. Monitoring is optional, starts at $90 a month and you can cancel anytime. Servers and tools are billed separately, and you know the amount before you sign.",
    },
    {
      question: "How long does it take?",
      answer:
        "It depends on the project, so I don't give dates before the diagnosis. Some steps depend on others: for example, WhatsApp can take up to 7 days to verify a business account.",
    },
    {
      question: "How does the free diagnosis work?",
      answer:
        "You send the form below. I reply by email with instructions for your type of review. It's free, and there's no commitment.",
    },
    {
      question: "I'm not technical. Is this for me?",
      answer: "Yes. I explain everything in plain language and tell you what to fix first.",
    },
    {
      question: "Do you work with clients outside El Salvador?",
      answer:
        "Yes. I work in English, Spanish and Italian. Before Alkyora, I spent years as a virtual assistant for clients in the US and Canada.",
    },
    {
      question: "Do you work with n8n, Make, Zapier or AI agents?",
      answer:
        "Yes, along with CRMs, forms, email tools, spreadsheets, webhooks (the links apps use to send data to each other), APIs and AI tools.",
    },
    {
      question: "Is Alkyora a cybersecurity company?",
      answer:
        "No. Alkyora builds websites and automations and checks them before launch. This does not replace formal penetration testing, legal compliance work or an enterprise security team.",
    },
  ],
};

export const book = {
  eyebrow: "Free diagnosis",
  title: "Tell me what's happening. I'll tell you where to start.",
  steps: [
    { title: "Send your details", copy: "It takes about two minutes." },
    { title: "I reply by email", copy: "With instructions for your type of review." },
    { title: "You get a clear first step", copy: "Free and no commitment." },
  ],
  disclaimer:
    "Alkyora offers practical system reviews and implementation. This does not replace formal legal, compliance or enterprise penetration testing services when those are required.",
};

export const homeSeo = {
  title: "Alkyora | Websites and n8n automations that don't lose your leads",
  description:
    "Websites from $650 and n8n automations from $800 for small businesses. Every system passes an 8-point check before launch. Book a free diagnosis.",
};
