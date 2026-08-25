import { BRANDING } from '@/config/branding';

export interface ReleaseAssetInfo {
  name: string;
  url: string;
  size: number;
  sizeFormatted: string;
  downloadCount: number;
}

export interface ReleaseDownloadInfo {
  tag_name: string;
  name?: string;
  body?: string;
  published_at?: string;
  published_at_formatted?: string;
  html_url: string;
  linux_url: string;
  linux_asset?: ReleaseAssetInfo;
  windows_url: string;
  windows_asset?: ReleaseAssetInfo;
  api_repo_url: string;
  api_source_zip_url: string;
  app_repo_url: string;
  app_source_zip_url: string;
  client_repo_url: string;
  client_source_zip_url: string;
  all_assets: ReleaseAssetInfo[];
}

function formatBytes(bytes: number, decimals = 1): string {
  if (!bytes || bytes === 0) return '0 B';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}

function formatDate(dateString?: string): string {
  if (!dateString) return '';
  try {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).format(date);
  } catch {
    return dateString;
  }
}

export const githubApi = {
  async getLatestRelease(): Promise<ReleaseDownloadInfo> {
    const fallbackLinuxUrl = BRANDING.links.downloads.linuxAgent;
    const fallbackWindowsUrl = BRANDING.links.downloads.windowsAgent;
    const fallbackRepoUrl = BRANDING.links.githubRepo;
    const latestReleaseUrl = `${fallbackRepoUrl}/releases/latest`;

    try {
      const repoUrl = BRANDING.links.githubRepo;
      const match = repoUrl.match(/github\.com\/([^/]+\/[^/]+)/);
      if (match) {
        const repo = match[1];
        const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`);
        if (res.ok) {
          const data = await res.json();
          
          const rawAssets: any[] = Array.isArray(data.assets) ? data.assets : [];
          const all_assets: ReleaseAssetInfo[] = rawAssets.map((asset: any) => ({
            name: asset.name,
            url: asset.browser_download_url,
            size: asset.size,
            sizeFormatted: formatBytes(asset.size),
            downloadCount: asset.download_count || 0,
          }));

          // Localizar asset específico para Linux
          const linuxAssetRaw = rawAssets.find((a: any) => 
            /linux/i.test(a.name) || /\.tar\.gz$/i.test(a.name)
          );
          const linux_asset: ReleaseAssetInfo | undefined = linuxAssetRaw
            ? {
                name: linuxAssetRaw.name,
                url: linuxAssetRaw.browser_download_url,
                size: linuxAssetRaw.size,
                sizeFormatted: formatBytes(linuxAssetRaw.size),
                downloadCount: linuxAssetRaw.download_count || 0,
              }
            : undefined;

          // Localizar asset específico para Windows
          const windowsAssetRaw = rawAssets.find((a: any) => 
            /win(dows)?|\.exe$/i.test(a.name)
          );
          const windows_asset: ReleaseAssetInfo | undefined = windowsAssetRaw
            ? {
                name: windowsAssetRaw.name,
                url: windowsAssetRaw.browser_download_url,
                size: windowsAssetRaw.size,
                sizeFormatted: formatBytes(windowsAssetRaw.size),
                downloadCount: windowsAssetRaw.download_count || 0,
              }
            : undefined;

          const tag = data.tag_name || 'v1.0.5';
          const linux_url = linux_asset?.url || `https://github.com/${repo}/releases/download/${tag}/client-linux.zip`;
          const windows_url = windows_asset?.url || `https://github.com/${repo}/releases/download/${tag}/client-windows.zip`;

          return {
            tag_name: tag,
            name: data.name || tag,
            body: data.body || undefined,
            published_at: data.published_at,
            published_at_formatted: formatDate(data.published_at),
            html_url: data.html_url || latestReleaseUrl,
            linux_url,
            linux_asset,
            windows_url,
            windows_asset,
            api_repo_url: BRANDING.links.downloads.apiRepo,
            api_source_zip_url: BRANDING.links.downloads.apiSourceZip,
            app_repo_url: BRANDING.links.downloads.appRepo,
            app_source_zip_url: BRANDING.links.downloads.appSourceZip,
            client_repo_url: fallbackRepoUrl,
            client_source_zip_url: BRANDING.links.downloads.clientSourceZip,
            all_assets,
          };
        }
      }
    } catch (err) {
      console.warn('Não foi possível consultar a API do GitHub, utilizando URLs diretas de fallback:', err);
    }

    // Fallback padrão configurado centralmente com redirecionamento para o latest do GitHub
    return {
      tag_name: 'v1.0.5',
      published_at_formatted: 'Mais recente',
      html_url: latestReleaseUrl,
      linux_url: fallbackLinuxUrl,
      windows_url: fallbackWindowsUrl,
      api_repo_url: BRANDING.links.downloads.apiRepo,
      api_source_zip_url: BRANDING.links.downloads.apiSourceZip,
      app_repo_url: BRANDING.links.downloads.appRepo,
      app_source_zip_url: BRANDING.links.downloads.appSourceZip,
      client_repo_url: fallbackRepoUrl,
      client_source_zip_url: BRANDING.links.downloads.clientSourceZip,
      all_assets: [],
    };
  }
};

