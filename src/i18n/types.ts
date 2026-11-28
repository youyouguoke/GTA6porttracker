export interface UiDict {
  nav: {
    overview: string;
    projects: string;
    gpu: string;
    updates: string;
    faq: string;
    about: string;
  };
  footer: {
    explore: string;
    information: string;
    about: string;
    overview: string;
    projects: string;
    gpu: string;
    fpsData: string;
    updates: string;
    methodology: string;
    sources: string;
    corrections: string;
    pcReleaseDate: string;
    systemRequirements: string;
    fakeDownloads: string;
    remotePlay: string;
    faq: string;
    aboutUs: string;
    contact: string;
    privacy: string;
    disclaimer: string;
    disclaimerText: string;
    dataLastVerified: string;
  };
  stages: Record<string, { name: string; desc: string }>;
  evidence: Record<string, { name: string; desc: string }>;
  status: Record<string, string>;
  common: {
    updated: string;
    viewDetails: string;
    testRecords: string;
    openMenu: string;
    mainNav: string;
    mobileNav: string;
    language: string;
  };
}
