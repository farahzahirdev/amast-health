export const PAGE = {
  title: "Spravato Therapy in San Francisco | Amast Health",
  description:
    "Spravato® (esketamine) with talk therapy for treatment-resistant depression. Delivered by physicians and covered by insurance in the San Francisco Bay Area.",
  nav: [
    { label: "About Spravato", href: "#spravato" },
    { label: "Your 10 weeks", href: "#journey" },
    { label: "Insurance", href: "#insurance" },
    { label: "FAQ", href: "#faq" },
  ],
  hero: {
    kicker: "Spravato® (esketamine) therapy in San Francisco",
    heading: "Get back to the moments that matter",
    lead: "For depression that hasn’t lifted with medication or therapy alone.",
    proof: ["Delivered by physicians", "Covered by insurance"],
  },
  spravato: {
    heading: "Spravato opens a window. Therapy helps you use it.",
    body: "Spravato is an FDA-approved nasal spray for treatment-resistant depression. We pair it with evidence-based talk therapy, so symptom relief becomes a chance to rebuild the habits and routines that matter to you.",
    facts: [
      { term: "Nasal spray", detail: "No needles, no IV" },
      { term: "Two hours", detail: "Monitored in our clinic" },
      { term: "Same day", detail: "Home after, with a ride" },
    ],
  },
  why: {
    heading: "Founded and run by psychiatrists",
    doctors: [
      { name: "Michael Dinh, MD", training: "Harvard, UCSF, Stanford" },
      { name: "Jack Buchanan, MD, PhD", training: "University of Michigan, UCSF" },
    ],
    pillars: [
      {
        title: "Tailored",
        text: "A full psychiatric evaluation comes first, and we work with the providers you already see.",
      },
      {
        title: "Effective",
        text: "Our program is adapted from the Montreal Model, which uses the medicine to deepen talk therapy.",
      },
      {
        title: "Accessible",
        text: "We’re in-network with most major carriers and bill your insurance for every session.",
      },
    ],
  },
  journey: {
    heading: "Ten weeks, with a clear plan",
    lead: "Every visit is in person at our San Francisco clinic.",
    phases: [
      { when: "Before you start", title: "Referral", text: "We verify your insurance and handle prior authorization." },
      { when: "Week 1", title: "Intake", text: "A psychiatric evaluation, then a visit to set goals and prepare." },
      { when: "Weeks 2–9", title: "Treatment", text: "12 Spravato sessions: twice a week for four weeks, then weekly." },
      { when: "Week 10", title: "Continuation", text: "We review your progress and hand over to your regular providers." },
    ],
  },
  insurance: {
    heading: "Covered by insurance. We handle the paperwork.",
    lead: "We check your benefits and manage prior authorization for you. Your cost depends on your plan’s deductible, co-pay and co-insurance.",
    cta: "Verify Your Insurance Coverage",
  },
  who: {
    heading: "Is Spravato right for you?",
    lead: "It may be an option if you’re an adult living with:",
    items: [
      "Depression that hasn’t improved after two or more antidepressants",
      "Major depression with suicidal thoughts, alongside an oral antidepressant",
    ],
    note: "Anxiety, PTSD and insomnia often come with depression. Our psychiatrists take the whole picture into account.",
  },
  faqs: [
    {
      q: "What will it cost me?",
      a: "We bill your insurance for all sessions. What you pay depends on your plan, and we’ll work with your insurer on a personalized estimate. If your carrier isn’t listed, call us to talk through your options.",
    },
    {
      q: "What happens during a session?",
      a: "You give yourself the nasal spray at our clinic, and we monitor you for two hours before you go home. You can’t drive for the rest of the day, so you’ll need a ride.",
    },
    {
      q: "What are the side effects?",
      a: "Common ones include feeling disconnected, dizziness, nausea, sleepiness and a temporary rise in blood pressure. That’s why every session is monitored. We’ll go over risks, benefits and alternatives before you decide.",
    },
    {
      q: "Do I need a psychiatrist already?",
      a: "No. You should have someone to follow up with after the program, such as a psychiatrist, primary care provider or therapist. If you already see one, keep seeing them throughout.",
    },
    {
      q: "Do I have to stop my medications?",
      a: "Keep taking them as prescribed until your first visit. If we need to adjust anything after that, we’ll work it out with you and your prescriber.",
    },
  ],
  final: {
    heading: "Find out if you qualify",
    lead: "Tell us a little about your insurance and what you’ve tried. We’ll follow up to talk through your options.",
    referral: "Referring a patient? Call us and we’ll coordinate from there.",
  },
  safety:
    "Spravato® (esketamine) can cause sedation, dissociation, breathing problems and increased blood pressure, and has a risk of abuse and misuse. It is available only through a restricted program (REMS). Antidepressants may increase suicidal thoughts in some children and young adults; Spravato is not approved for children. It is not right for everyone, and results vary. This page is general information, not medical advice. Spravato is a registered trademark of Johnson & Johnson.",
} as const;
