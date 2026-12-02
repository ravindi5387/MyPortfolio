export interface GitHubRepo {
  id: number; name: string; full_name: string; html_url: string; description: string | null; language: string | null;
  topics: string[]; stargazers_count: number; forks_count: number; created_at: string; updated_at: string;
  homepage: string | null; fork: boolean; archived: boolean; private?: boolean; owner: { login: string };
}
export interface ProjectOverride {
  repo: string; category: string; role: string; period?: string; organization?: string; description?: string; featured?: boolean;
}
export interface SkillGroup { title: string; icon: string; items: string[] }
