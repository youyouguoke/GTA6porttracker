export interface Seo {
  title: string;
  description: string;
}

export interface Verification {
  verification_type: string;
  original_evidence: string;
  reviewer: string;
  verified_date: string;
  verified_milestone: string;
  reproduction: string;
  note?: string;
}

export interface StageHistoryEntry {
  stage: string;
  date: string;
  evidence_level: string;
  source_ids: string[];
  notes: string;
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  short_description: string;
  description: string;
  status: string;
  current_stage: string;
  evidence_level: string;
  latest_version: string | null;
  repository_url: string | null;
  website_url: string | null;
  platform: string[];
  technologies: string[];
  github: { stars: number | null; forks: number | null; note: string } | null;
  stage_history: StageHistoryEntry[];
  takedown?: { date: string; notice_url: string; repos_disabled: number; note: string };
  source_ids: string[];
  created_at: string;
  updated_at: string;
  verified_at: string | null;
  reviewed_by: string | null;
  verification?: Verification;
  last_data_change?: string;
  featured: boolean;
  seo: Seo;
}

export interface Gpu {
  id: string;
  slug: string;
  name: string;
  manufacturer: string;
  architecture: string | null;
  memory_gb: number | null;
  product_url: string | null;
  benchmark_ids: string[];
  source_ids: string[];
  created_at: string;
  updated_at: string;
  seo: Seo;
}

export interface Benchmark {
  id: string;
  project_id: string;
  project_version: string | null;
  gpu_id: string;
  cpu: string | null;
  ram_gb: number | null;
  resolution: string | null;
  graphics_settings: string | null;
  test_scenario: string | null;
  average_fps: number | null;
  fps_reported: number | null;
  menu_only?: boolean;
  minimum_fps: number | null;
  maximum_fps: number | null;
  test_duration_minutes: number | null;
  operating_system: string | null;
  driver_version: string | null;
  evidence_level: string;
  source_ids: string[];
  tested_at: string | null;
  collected_at: string;
  reviewed: boolean;
  notes: string | null;
}

export interface Update {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  related_project_ids: string[];
  related_gpu_ids: string[];
  source_ids: string[];
  evidence_level: string;
  published_at: string;
  updated_at: string;
  reviewed: boolean;
  seo: Seo;
}

export interface Source {
  id: string;
  name: string;
  type: string;
  url: string;
  publisher: string | null;
  published_at: string | null;
  collected_at: string;
  source_status: string;
  reviewed: boolean;
  notes: string | null;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  category: string;
  source_ids: string[];
  updated_at: string;
  reviewed: boolean;
}

export interface ReleaseStatus {
  status: "not_announced" | "announced" | "released" | "unknown";
  release_date: string | null;
  last_checked_at: string;
  source_ids: string[];
  summary: string;
  rumor?: { claim: string; origin: string; status: string } | null;
  reviewed_by: string | null;
}
