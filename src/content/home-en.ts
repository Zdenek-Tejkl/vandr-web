// Texty anglického úvodu (/en). Stejná pravidla jako u home.ts: krátce, bez emoji a dlouhých pomlček,
// a jen to, co appka anglicky opravdu umí.

export const home = {
  title: "Vandr: a free app for trips with friends",
  description:
    "Plan the trip, split the costs, keep documents and photos in one place. Start a trip, invite your friends and go. Free, with no ads.",
  hero: {
    main: "The world is big.",
    accent: "It's better with friends.",
    sub: "Vandr is an app for trips with friends. The plan, tickets, documents, costs and photos are in one place, not in six apps and three group chats.",
    note: "Free, no ads. For Android. On iPhone, Vandr is only in the Czech App Store for now.",
  },
  sign: { title: "One trip, one app", note: "From the first poll to the last photo" },
  chapters: [
    {
      id: "plan",
      screen: "en-souhrn",
      alt: "Vandr: a trip plan with the place, dates, transport and a group vote",
      before: "Last year it took us three weeks to pick a date.",
      title: "Settle the dates with a vote.",
      text: "Drop a poll into the group: when, where, how. The result goes straight into the plan. Tickets, places to stay and ideas stay together.",
    },
    {
      id: "expenses",
      screen: "en-vydaje",
      alt: "Vandr: group expenses in two currencies and who pays whom",
      before: "Who paid for petrol? And that pizza?",
      title: "Vandr works out who owes whom.",
      text: "Add what you spent, pick who it was for, done. Different currencies are fine. At the end you see who sends how much to whom, in as few payments as possible.",
    },
    {
      id: "documents",
      screen: "en-nouze",
      alt: "Vandr: travel documents shared with the group for emergencies",
      before: "Your friend is in hospital. Their insurance is on their phone. Locked.",
      title: "Documents at hand when it matters.",
      text: "Your passport, tickets and insurance are locked and only you can see them. Turn on emergency sharing for a trip and the people travelling with you can get to them too.",
    },
    {
      id: "report",
      screen: "en-report",
      alt: "Vandr: a trip report with photos, distance and route",
      before: "4,000 photos in the gallery. Nobody will ever see them.",
      title: "The trip report puts itself together.",
      text: "Vandr picks photos, draws the route and adds up the distance. You look it over and decide who sees it: only you, your friends or everyone.",
    },
  ],
  faq: {
    title: "What people ask",
    items: [
      { q: "How much does Vandr cost?", a: "Nothing. It is free to download and use, and it has no ads." },
      {
        q: "Is all of Vandr in English?",
        a: "The app itself is. Vandr started in Czechia, so some of the content, such as country facts and hidden gems, is still in Czech.",
      },
      {
        q: "Can I try it without an account?",
        a: "Yes. Without an account you can build your map of visited countries. You need an account to plan a trip with friends.",
      },
      {
        q: "Who can see my photos?",
        a: "Only the people you invite to the trip and anyone you send the link to. A report appears on your profile only after you publish it.",
      },
      { q: "Do I have to share my location?", a: "No. Vandr uses it to draw your route, but it works without it." },
      { q: "Is there an iPhone version?", a: "So far only in the Czech App Store and in Czech. English will follow." },
    ],
  },
};
