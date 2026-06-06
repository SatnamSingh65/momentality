export interface CannedReply {
  keywords: string[];
  reply: string;
}

export const CANNED_REPLIES: CannedReply[] = [
  {
    keywords: ["schedule", "today", "day", "plans"],
    reply:
      "Today you have 5 events: Team Standup at 9am, Marcus's WFH call at 11am, Liam's swim class at 2pm, Marcus's dentist at 3pm (⚠️ conflict with your standup), and Emma's soccer at 4:30pm. Want me to resolve the conflict?",
  },
  {
    keywords: ["emma"],
    reply:
      "Emma has soccer practice at 4:30pm today at Riverside Park, piano on Wednesday at 3:30pm, and a field trip Thursday morning. Don't forget her permission slip is due tomorrow! 📝",
  },
  {
    keywords: ["liam"],
    reply:
      "Liam has swim class at 2pm today at the Aqua Center. Reminder: he's allergic to peanuts and tree nuts — Maria has his EpiPen. He also naps around 1pm for about an hour.",
  },
  {
    keywords: ["marcus"],
    reply:
      "Marcus has a WFH standup at 11am and his rescheduled dentist at 3pm Thursday. He's notified about the Thursday appointment. He's also on pickup duty Friday.",
  },
  {
    keywords: ["task", "tasks", "todo", "to-do"],
    reply:
      "You have 3 high-priority tasks today: sign Emma's permission slip, pay school activity fees, and schedule Liam's pediatrician checkup. Want me to set reminders for any of them?",
  },
  {
    keywords: ["reminder", "remind"],
    reply:
      "Sure! I've set a reminder for tonight at 8pm. I'll send you a push notification when it's time. 🔔",
  },
  {
    keywords: ["weather", "temperature", "temp"],
    reply:
      "It's 72°F and partly cloudy in Austin today — great weather for Emma's soccer practice at 4:30pm! 🌤",
  },
  {
    keywords: ["caregiver", "maria", "nanny"],
    reply:
      "Maria is on duty today from 12pm to 6pm. She's confirmed for Thursday and Friday this week. Care notes are up to date — Liam's EpiPen is with her at all times.",
  },
  {
    keywords: ["ruth", "grandma"],
    reply:
      "Ruth is available on-call this Friday and the weekend. She has car seats installed for both Emma and Liam, but prefers 24 hours advance notice.",
  },
  {
    keywords: ["rsvp", "olivia", "birthday", "party"],
    reply:
      "I've added 'RSVP Olivia's birthday party' to your task list with a medium priority. The party is this Saturday at 2pm at Jump Around Austin. 🎉",
  },
  {
    keywords: ["move", "reschedule", "cancel", "dentist"],
    reply:
      "I found 3 open slots at Bright Smiles for Thursday: 10:00 AM, 2:00 PM, or 4:30 PM. Which works best for Marcus?",
  },
  {
    keywords: ["soccer", "cleats", "gear"],
    reply:
      "I've set a reminder for Wednesday at 8pm to pack Emma's soccer gear. Also, her cleats look worn — want me to add 'Order new cleats' to your task list? 👟",
  },
  {
    keywords: ["permission", "slip", "field trip"],
    reply:
      "Reminder set for tonight at 8pm: 'Sign Emma's field trip permission slip.' The field trip is Thursday at 8:30am to the Austin Science Museum. 🚌",
  },
  {
    keywords: ["hello", "hi", "hey", "morning", "good"],
    reply:
      "Hey Sarah! 👋 Everything's looking manageable today. One conflict to watch — Marcus's dentist at 3pm clashes with your standup. Want me to sort it?",
  },
  {
    keywords: ["thank", "thanks", "great", "awesome", "perfect"],
    reply: "Of course! I'm here whenever you need me. Anything else I can help with? 😊",
  },
  {
    keywords: ["help", "what can you do", "commands"],
    reply:
      "I can help you with your schedule, tasks, reminders, moving appointments, checking on family members, or coordinating with caregivers. Just ask me anything!",
  },
];

export const FALLBACK_REPLY =
  "I'm in demo mode so I can't access live data, but in the full app I'd handle that for you instantly! Try asking about Emma's schedule, tasks, reminders, or caregivers. 😊";

export function getCannedReply(input: string): string {
  const lower = input.toLowerCase().trim();
  const match = CANNED_REPLIES.find((r) =>
    r.keywords.some((kw) => lower.includes(kw)),
  );
  return match ? match.reply : FALLBACK_REPLY;
}