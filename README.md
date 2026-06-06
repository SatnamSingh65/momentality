# Momentality

**Your Family's AI-Powered Command Center**

Momentality is an AI-powered life assistant built specifically for working mothers, dual-income households, and busy caregiving families. Think of it as a smart command center that brings together everything a family needs to stay organized — calendars, tasks, caregiver schedules, and an AI assistant — into one place.

Today, working parents juggle Google Calendar for work, a shared family calendar, school emails, nanny schedules in a group chat, grocery lists in a notes app, and reminders scattered across their phone. That fragmentation creates stress, dropped balls, and communication gaps. Momentality solves this by consolidating everything into a single platform with an intelligent AI layer on top.

> This is a **frontend-only MVP**. All data is hardcoded mock data. No backend, no database, no APIs.

---

## Live Preview

| Route              | Description                          |
| ------------------ | ------------------------------------ |
| `/`                | Marketing landing page (11 sections) |
| `/demo`            | Dashboard / Morning Brief            |
| `/demo/calendar`   | Family Calendar                      |
| `/demo/tasks`      | Task Manager                         |
| `/demo/elle`       | Elle AI Chat                         |
| `/demo/caregivers` | Caregiver Hub                        |
| `/demo/recap`      | Evening Recap                        |

---

## Tech Stack

| Tool                        | Purpose                               |
| --------------------------- | ------------------------------------- |
| **Next.js 14** (App Router) | Framework — file-based routing        |
| **TypeScript**              | Type safety                           |
| **Tailwind CSS v4**         | Utility-first styling                 |
| **shadcn/ui**               | UI component primitives               |
| **Framer Motion**           | Scroll animations on the landing page |
| **Recharts**                | Bar chart on the Evening Recap screen |
| **Lucide React**            | Icon set                              |

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production

```bash
npm run build
npm start
```

---

## Project Structure

```
momentality/
├── data/                          # All mock data (TypeScript exports)
│   ├── family.ts                  # Chen family members + colours
│   ├── calendar-events.ts         # 30 events with relative dates
│   ├── tasks.ts                   # 15 active + 5 completed tasks
│   ├── morning-brief.ts           # Dashboard greeting, weather, alerts
│   ├── evening-recap.ts           # Stats, weekly chart, tomorrow preview
│   ├── elle.ts                    # 11 pre-populated chat messages
│   ├── elle-canned-replies.ts     # Keyword → reply map for typed messages
│   ├── caregivers.ts              # Maria Gonzalez + Ruth Chen
│   └── priority.ts                # Shared priority badge styles
│
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Root layout (font, metadata)
│   │   ├── page.tsx               # Landing page (assembles 11 sections)
│   │   ├── globals.css            # Tailwind imports + brand tokens
│   │   └── demo/
│   │       ├── layout.tsx         # Demo shell (sidebar + topbar + banner)
│   │       ├── page.tsx           # Dashboard / Morning Brief
│   │       ├── calendar/page.tsx
│   │       ├── tasks/page.tsx
│   │       ├── elle/page.tsx
│   │       ├── caregivers/page.tsx
│   │       └── recap/page.tsx
│   │
│   ├── components/
│   │   ├── ui/                    # shadcn/ui primitives
│   │   ├── landing/               # 11 landing page sections
│   │   │   ├── Navbar.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── SocialProof.tsx
│   │   │   ├── ProblemStatement.tsx
│   │   │   ├── FeatureShowcase.tsx
│   │   │   ├── Working.tsx
│   │   │   ├── Pricing.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   ├── FAQs.tsx
│   │   │   ├── FinalCTA.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── FadeInUp.tsx       # Scroll animation wrapper
│   │   └── demo/
│   │       ├── dashboard/         # Sidebar, TopBar, MobileTabBar, StatCards
│   │       ├── morning-brief/     # ConflictAlert, ScheduleOverview, PriorityTasks, Alerts, AiInsight
│   │       ├── calendar/          # CalendarGrid, DayCell, EventCard, EventsPanel, FilterBar
│   │       ├── tasks/             # FilterTabs, TaskRow, CompletedSection, EmptyState
│   │       ├── elle/              # ChatHeader, ChatInput, MessageBubble, TypingIndicator
│   │       ├── caregivers/        # CaregiverCard, StatusBadge
│   │       └── recap/             # StatsRow, WeeklyChart, TomorrowPreview, AiSummary
│   │
│   └── lib/
│       ├── demo-date.ts           # Single source of truth for today's date
│       └── animations.ts          # Shared Framer Motion constants
```

---

## Mock Family

All demo data revolves around the Chen family:

| Person          | Role                          | Calendar Colour  |
| --------------- | ----------------------------- | ---------------- |
| **Sarah Chen**  | Mom (logged-in user)          | Blue `#3B82F6`   |
| **Marcus Chen** | Dad                           | Green `#22C55E`  |
| **Emma Chen**   | Daughter, age 8               | Pink `#EC4899`   |
| **Liam Chen**   | Son, age 5                    | Orange `#F97316` |
| Maria Gonzalez  | Nanny (Mon–Thu, 12–6pm)       | —                |
| Ruth Chen       | Grandma backup (Fri/weekends) | —                |
