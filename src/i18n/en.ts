import type { UiDict } from "./types";

export const en: UiDict = {
  nav: {
    overview: "Overview",
    projects: "Projects",
    gpu: "GPU Database",
    updates: "Updates",
    faq: "FAQ",
    about: "About",
  },
  footer: {
    explore: "Explore",
    information: "Information",
    about: "About",
    overview: "Overview",
    projects: "Projects",
    gpu: "GPU Database",
    fpsData: "FPS Data",
    updates: "Updates",
    methodology: "Methodology",
    sources: "Sources",
    corrections: "Corrections",
    pcReleaseDate: "PC Release Date",
    systemRequirements: "System Requirements",
    fakeDownloads: "Fake Download Scams",
    remotePlay: "Remote Play Options",
    faq: "FAQ",
    aboutUs: "About Us",
    contact: "Contact",
    privacy: "Privacy Policy",
    disclaimer: "Disclaimer",
    disclaimerText:
      "GTA VI PC Port Tracker is an independent community tracking project and is not affiliated with Rockstar Games or Take-Two Interactive. We do not host or link to game files, cracked builds, or leaked assets. All data comes from public sources, cited on each page.",
    dataLastVerified: "Data last verified",
  },
  stages: {
    S0: { name: "Not Booting", desc: "No reliable boot evidence yet" },
    S1: { name: "Bootable", desc: "Program starts to a recognizable running state" },
    S2: { name: "Visual Output", desc: "Stable, recognizable picture output" },
    S3: { name: "Interactive", desc: "Menus or interface respond to input" },
    S4: { name: "In-Game Movement", desc: "Enters the scene and the character moves" },
    S5: { name: "Sustained Session", desc: "30+ min public test run without a crash" },
  },
  evidence: {
    E1: { name: "Confirmed", desc: "Independently reproduced public evidence, human-reviewed" },
    E2: { name: "Developer Reported", desc: "Traceable test or demo from the developer" },
    E3: { name: "Community Reported", desc: "Public test report from community users" },
    E4: { name: "Unverified", desc: "Claim or lead that cannot be verified yet" },
    E5: { name: "Disputed", desc: "Conflicting sources or contested evidence" },
  },
  status: {
    active: "Active",
    inactive: "Inactive",
    paused: "Paused",
    archived: "Archived",
    discontinued: "Discontinued",
    unknown: "Unknown",
  },
  common: {
    updated: "Updated",
    viewDetails: "View details",
    testRecords: "Test records",
    openMenu: "Open menu",
    mainNav: "Main",
    mobileNav: "Mobile",
    language: "Language",
  },
  pcReleaseDate: {
    oneLineAnswerHeading: "The short answer: there is no announced PC release date",
    oneLineAnswer:
      "As of the last verification, Rockstar Games has not announced a GTA 6 PC release date. If you searched for the gta 6 release date pc or the gta vi pc release date, the honest answer today is the same: no official date exists. GTA VI is available only on PlayStation 5 and Xbox Series X|S, and every dated gta 6 pc release claim you see elsewhere is either a rumor or a fabrication.",
    whyNoDateHeading: "Why there is no date: port progress is not a countdown",
    whyNoDate:
      "Community projects are making real, verifiable progress running the console build on PC — but that progress is not a countdown to an official release. Rockstar's PC timing is a business and engineering decision the company has not made public. A project reaching a new stage tells you something about engineering; it tells you nothing about a launch date. That is why this tracker records stages, evidence grades and verification dates instead of predicting a gta 6 pc release window.",
    activeProjectsHeading: "Where the three active projects stand today (continued in the tracker)",
    activeProjects:
      "The three currently active projects each sit at a different point on the S0–S5 stage scale, backed by graded evidence rather than hype. The full picture — project status, most recent verification date and GPU test records — lives in the port progress tracker on the homepage, where every stage claim links to its source and every benchmark names its hardware and test scenario. This page stays focused on the official release question; the homepage tracker is where day-to-day project progress is tracked.",
    activeProjectsCta: "Open the port progress tracker on the homepage →",
    afterAnnouncementHeading: "How this page will change once a date is announced",
    afterAnnouncement:
      "When Rockstar confirms a PC version, this page will lead with the official date and quote the announcement directly, link the primary source, and archive the current rumor section as resolved history. Nothing on this page will change before that announcement, no matter how confident a leak sounds.",
    nextCheckHeading: "Next verification time and how updates work",
    nextCheck:
      "This page is re-verified against Rockstar and Take-Two official channels on every data update, and each verification stamps the page with its check date. If nothing has changed, the date simply moves forward — a fresh verification with the same answer is still the most useful signal we can publish.",
    fakeDatesHeading: "How to recognize fake dates and fake download pages",
    fakeDates:
      "Sites pairing a specific date with a download button, beta key or installer are not tracking the release — they are monetizing anticipation. There is no official PC build, so any GTA VI PC download offered today is fake and may carry malware. We keep a dedicated guide to recognizing these pages and the current scam patterns on our fake downloads safety page.",
    fakeDatesCta: "Read the fake download warning signs →",
  },
  faqExtras: {
    intro:
      "This gta 6 pc port faq covers questions the homepage does not answer — the homepage already addresses release status and what the projects are. Think of it as the reading guide for the gta 6 port tracker faq material: how to interpret what the tracker shows you.",
    items: [
      {
        id: "faq-judge-progress",
        question: "How do I use the tracker to tell whether a project is really progressing?",
        answer:
          "Look at three signals together: stage changes over time (S0–S5), the evidence grade attached to each claim (E1–E5), and the most recent verification date. A project that moves up a stage with independently reproduced evidence is progressing; a project with lots of activity but no stage change and only unverified claims is not. Stars and video views are context, not progress. The port progress tracker on the homepage lists all of these per project.",
        linkHref: "/#overview",
        linkLabel: "See the port progress tracker →",
      },
      {
        id: "faq-verification-date",
        question: "What does the verification date on a project page mean?",
        answer:
          "It is the date we last checked the project's claims against their public sources — repositories, developer test notes and community reports. It is not the date of the project's last commit and not a promise of daily coverage. A recent verification date with no stage change means we looked and nothing new qualified; it does not mean the project stalled.",
        linkHref: "/projects/",
        linkLabel: "Browse all project pages →",
      },
      {
        id: "faq-multiple-builds",
        question: "Why does one project have multiple build versions?",
        answer:
          "Active projects iterate: developers publish forks and builds tuned for different approaches, hardware or rendering paths, and testers report against specific builds. Frame-rate numbers are only comparable within the same build, scenario and hardware — which is why each GPU test record names its build. Each project page lists which builds its verified results come from.",
        linkHref: "/gpu/",
        linkLabel: "See GPU test records →",
      },
      {
        id: "faq-long-term-tracking",
        question: "Which page should I follow to track a project long-term?",
        answer:
          "Use the project's own page for its stage history, evidence trail and verification dates, and the homepage port progress tracker for the cross-project picture. The updates feed records day-to-day events, and every page is re-verified on each data update — so a bookmark plus an occasional check beats following reposts elsewhere.",
        linkHref: "/updates/",
        linkLabel: "Follow the latest updates →",
      },
    ],
  },
};
