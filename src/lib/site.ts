export type Shot = {
  src: string;
  width: number;
  height: number;
  alt: string;
  label?: string;
};

export type Section = {
  label: string;
  text?: string;
  items?: string[];
  ordered?: boolean;
  code?: string;
  link?: { before: string; label: string; href: string };
};

export type Project = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  overview: string;
  sections: Section[];
  shotsLabel: string;
  shots: Shot[];
  stack: string;
  links?: { label: string; href: string }[];
};

export const writing = {
  title: "My agent would have been wrong on day one",
  href: "https://jettmagnuson.substack.com/p/my-agent-would-have-been-wrong-on",
};

export const projects: Project[] = [
  {
    slug: "sre-engine",
    name: "SRE engine",
    kind: "Options trading engine",
    summary: "Decides when to trade, and when not to.",
    overview:
      "A Python service I built to trade options on my own Public account from a VPS. In 2026 it placed real orders through V3, a regime-aware breakout engine. The older reversal signals ran beside it with their orders switched off.",
    sections: [
      {
        label: "How it decides",
        text: "A chain of checks, where any one can stop the trade.",
        ordered: true,
        items: [
          "Market regime (VIX)",
          "Sector strength",
          "Setup score: four breakout patterns, scored 0 to 100. A setup needs 65 to count.",
          "A real trigger",
          "No chasing: it waits for a pullback",
          "Contract: earnings, expiration, strike, liquidity, a real quote",
          "Expected value",
          "Risk veto",
        ],
      },
      {
        label: "How it exits",
        items: [
          "Profit ladder at about +35%, +40–50% and +75%, sized to the number of contracts",
          "Breakeven lock at +20%",
          "The runner trails 1.5× ATR",
          "Smart EOD at 3:45 ET: flatten at −50% or worse, otherwise hold overnight",
          "Sell lines I draw in SRE Hub. Lines Claude draws are ignored by the engine.",
        ],
      },
      {
        label: "How it changes",
        text: "New behavior runs in shadow mode first. The broker is the source of truth: a reconciler rewrites the database to match Public.",
      },
    ],
    shotsLabel: "Screenshots (demo data)",
    stack: "Python, asyncio, SQLite",
    links: [{ label: writing.title, href: writing.href }],
    shots: [
      {
        src: "/images/engine-setup.webp",
        width: 620,
        height: 1259,
        alt: "SRE Hub setup detail: a breakout setup the engine is watching before it triggers, in demo mode.",
        label: "Setup",
      },
      {
        src: "/images/engine-log.webp",
        width: 620,
        height: 1259,
        alt: "SRE Hub engine log: heartbeats, a sector-strength block, a breakeven lock, and an order moving from decision to broker acknowledgement, in demo mode.",
        label: "Engine log",
      },
      {
        src: "/images/engine-position.webp",
        width: 620,
        height: 1259,
        alt: "SRE Hub position detail: an open option trade with the engine's recorded state and exit plan, in demo mode.",
        label: "Position",
      },
    ],
  },
  {
    slug: "sre-hub",
    name: "SRE Hub",
    kind: "Native macOS app",
    summary: "A menu-bar app for watching the engine. It never places an order.",
    overview:
      "A native macOS app that shows the engine and the account at a glance. No code path places, changes or cancels an order. The one thing it sends the engine is the sell lines I draw.",
    sections: [
      {
        label: "How it works",
        items: [
          "Broker data comes through my sre MCP server: read-only, allowlisted tools, credentials in the Keychain.",
          "The engine log is read over SSH with a forced-command key.",
          "Stale and disconnected data is labeled, never shown as current.",
          "Account history is rebuilt from broker records. FIFO realized P&L matched Public's tax-lot export on all 26 close dates, with wash-sale repeat rows left out.",
          "A chart window with levels, and a SwiftTerm terminal drawer for Claude Code and Codex.",
        ],
      },
    ],
    shotsLabel: "Screenshot (demo data)",
    stack: "Swift 6, SwiftUI and AppKit, SwiftTerm, Swift Testing",
    shots: [
      {
        src: "/images/hub-panel.webp",
        width: 932,
        height: 1412,
        alt: "SRE Hub's menu-bar panel with a portfolio chart and two open positions, in demo mode.",
      },
    ],
  },
  {
    slug: "fintools-mcp",
    name: "fintools-mcp",
    kind: "MCP server",
    summary: "Gives AI assistants real market numbers instead of guesses.",
    overview:
      "An MCP server that gives AI assistants computed market numbers instead of invented ones. It's read-only and never trades.",
    sections: [
      {
        label: "Install",
        text: "The public connector is open source and on PyPI. It covers setup and basic quotes.",
        code: "pip install fintools-mcp\nclaude mcp add fintools -- uvx --from fintools-mcp fintools-mcp",
        link: {
          before: "The full toolset is paid and proprietary, sold on",
          label: "Agensi",
          href: "https://www.agensi.io/skills/fintools-trading-desk",
        },
      },
    ],
    shotsLabel: "How it works (full toolset)",
    stack: "Python, the MCP SDK, yfinance, httpx",
    links: [
      { label: "GitHub", href: "https://github.com/slimbiggins007/fintools-mcp" },
      { label: "PyPI", href: "https://pypi.org/project/fintools-mcp/" },
    ],
    shots: [
      {
        src: "/images/fintools-diagram.webp",
        width: 1878,
        height: 1000,
        alt: "Sequence diagram: a user asks Claude a market question, Claude calls fintools-mcp tools, fintools fetches market data and returns computed indicators and levels.",
      },
    ],
  },
];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#education", label: "Education" },
  { href: "/learning", label: "Learning" },
];

export const links = {
  // Phone-free copy, in public/. Replace the file to update it.
  resume: "/Jett_Magnuson_Resume.pdf",
  email: "jettmagnuson@gmail.com",
  github: "https://github.com/slimbiggins007",
  linkedin: "https://www.linkedin.com/in/jett-magnuson-a14b55225/",
  x: "https://x.com/SlimBiggins",
  substack: "https://jettmagnuson.substack.com",
};

// ---- Home page ----
// The intro sets the direction of the whole page: edit it here.
export const intro = {
  name: "Jett Magnuson",
  lead: "I build software that acts on its own, and the tools to watch it.",
  facts: [
    {
      label: "School",
      text: "Master's student in computer science (MAS-CS) at the University of Pennsylvania. Classes start January 2027.",
    },
    {
      label: "Interests",
      text: "AI, autonomy and defense, chips, and financial markets and trading.",
    },
    {
      label: "Looking for",
      text: "Remote engineering roles and internships.",
    },
  ],
};

export type Entry = {
  title: string;
  sub?: string;
  date: string;
  text: string;
  tags: string[];
  links?: { label: string; href: string }[];
};

export const experience: Entry[] = [
  {
    title: "Paralegal & Software Developer",
    sub: "Sterbick & Associates, Tacoma, WA",
    date: "Mar 2023 – Jun 2026",
    text: "Hired as a paralegal, and the job grew into building the office's software. I built Olimar, its CRM dashboard, and Python automation that reconciled its financial data and replaced manual entry.",
    tags: ["Python", "FastAPI", "SQLite", "REST APIs", "Data reconciliation"],
  },
];

export const work: { group: string; entries: Entry[] }[] = [
  {
    group: "Trading systems",
    entries: [
      {
        title: "SRE engine",
        date: "2025 – 2026",
        text: "An options trading engine that placed real orders on my own account. Every order had to clear a chain of checks, and any one of them could stop it. New behavior ran in shadow mode first, and a reconciler kept its database matched to the broker.",
        tags: ["Python", "asyncio", "SQLite", "Brokerage API"],
        links: [
          { label: "How it works", href: "/work/sre-engine" },
          { label: "What shadow mode caught", href: writing.href },
        ],
      },
      {
        title: "SRE Hub",
        date: "2026",
        text: "A Mac menu-bar app for monitoring the engine. It labels stale or disconnected data instead of showing it as current, and it never places an order.",
        tags: ["Swift", "SwiftUI", "macOS"],
        links: [{ label: "Screenshot and details", href: "/work/sre-hub" }],
      },
    ],
  },
  {
    group: "Tools for AI agents",
    entries: [
      {
        title: "fintools-mcp",
        date: "2026",
        text: "Gives AI assistants real stock quotes instead of invented ones. The public connector is open source and read-only. A separate paid version adds the full toolset.",
        tags: ["Python", "MCP", "PyPI"],
        links: [
          { label: "Details", href: "/work/fintools-mcp" },
          { label: "GitHub", href: "https://github.com/slimbiggins007/fintools-mcp" },
          { label: "PyPI", href: "https://pypi.org/project/fintools-mcp/" },
        ],
      },
      {
        title: "mcp-pulse",
        date: "2026",
        text: "Adds monitoring to an MCP server with one line of code. It records each tool call's speed, errors and response size, and shows them on a local dashboard.",
        tags: ["Python", "MCP", "FastAPI", "PyPI"],
        links: [{ label: "GitHub", href: "https://github.com/slimbiggins007/mcp-pulse" }, { label: "PyPI", href: "https://pypi.org/project/mcp-pulse/" }],
      },
      {
        title: "Upholdr",
        date: "2026",
        text: "A library that decides which agent actions run on their own, wait for a person or are only logged, and keeps a tamper-evident record.",
        tags: ["Python", "pytest", "GitHub Actions", "PyPI"],
        links: [
          { label: "GitHub", href: "https://github.com/slimbiggins007/upholdr" },
          { label: "PyPI", href: "https://pypi.org/project/upholdr/" },
        ],
      },
    ],
  },
];

export const skills = [
  { label: "Languages", items: ["Python", "SQL"] },
  {
    label: "AI and backend",
    items: ["MCP servers", "Claude API", "Tool design", "FastAPI", "REST APIs", "Data reconciliation"],
  },
  {
    label: "Workflow",
    items: ["Git", "GitHub", "pytest", "PyPI releases", "Claude Code", "Codex"],
  },
  { label: "With AI assistance", items: ["Swift", "TypeScript", "Next.js", "Streamlit"] },
  { label: "In class from January", items: ["Java", "C"] },
];

export const education = [
  {
    title: "MAS-CS, master's in computer science",
    sub: "University of Pennsylvania, Penn Engineering Online",
    date: "Starts Jan 2027",
    text: "Planned concentration: Software Systems. First classes: Introduction to Software Development and Introduction to Computer Systems.",
  },
  {
    title: "Foundations of Python Programming",
    sub: "University of Washington, one online course",
    date: "2025",
  },
  {
    title: "BA in Law and Policy, minor in Human Rights",
    sub: "University of Washington",
    date: "2022",
  },
  { title: "Associate in Arts", sub: "Tacoma Community College", date: "2020" },
];

// ---- Learning page ----
// Add a course by adding an entry. Add notes to it as they get written:
//   notes: [{ label: "How a stack frame works", href: "/learning/stack-frames" }]
export const learning: {
  title: string;
  sub: string;
  date: string;
  text: string;
  notes?: { label: string; href: string }[];
}[] = [
  {
    title: "Introduction to Software Development",
    sub: "MAS-CS, University of Pennsylvania",
    date: "Starts Jan 2027",
    text: "Writing and testing programs in Python and Java.",
  },
  {
    title: "Introduction to Computer Systems",
    sub: "MAS-CS, University of Pennsylvania",
    date: "Starts Jan 2027",
    text: "How a computer works underneath the code, up through C.",
  },
];
