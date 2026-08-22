import { BRANDING } from '@/config/branding';

export interface ReleaseDownloadInfo {
  tag_name?: string;
  published_at?: string;
  linux_url: string;
  windows_url: string;
  api_repo_url: string;
  app_repo_url: string;
}

export const githubApi = {
  async getLatestRelease(): Promise<ReleaseDownloadInfo> {
    try {
      // Tentar buscar da API publica do GitHub se existir repositório configurado
      const repoUrl = BRANDING.links.githubRepo;
      const match = repoUrl.match(/github\.com\/([^/]+\/[^/]+)/);
      if (match) {
        const repo = match[1];
        const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`);
        if (res.ok) {
          const data = await res.json();
          return {
            tag_name: data.tag_name,
            published_at: data.published_at || new Date().toISOString(),
            linux_url: BRANDING.links.downloads.linuxAgent,
            windows_url: BRANDING.links.downloads.windowsAgent,
            api_repo_url: BRANDING.links.downloads.apiRepo,
            app_repo_url: BRANDING.links.downloads.appRepo,
          };
        }
      }
    } catch {
      // Silent fallback
    }

    // Fallback padrão configurado centralmente em branding.ts
    return {
      linux_url: BRANDING.links.downloads.linuxAgent,
      windows_url: BRANDING.links.downloads.windowsAgent,
      api_repo_url: BRANDING.links.downloads.apiRepo,
      app_repo_url: BRANDING.links.downloads.appRepo,
    };
  }
};
