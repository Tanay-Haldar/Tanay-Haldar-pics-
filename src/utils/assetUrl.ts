export function isGitHubPagesRootMode(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean((window as unknown as { __GH_PAGES_ROOT__?: boolean }).__GH_PAGES_ROOT__);
}

export function resolveAssetUrl(localPath: string): string {
  const clean = localPath.replace(/^\/+/, '');
  if (isGitHubPagesRootMode()) {
    return `./public/${clean}`;
  }
  return `./${clean}`;
}

export function resolveSiteBaseUrl(): string {
  if (typeof window === 'undefined') {
    return 'https://ais-pre-dm5d7dk3jrjyrol57hyegv-559453222668.asia-southeast1.run.app';
  }
  const url = new URL(window.location.href);
  const dirPath = url.pathname.endsWith('/')
    ? url.pathname
    : url.pathname.replace(/\/[^/]*$/, '/');
  return `${url.origin}${dirPath}`.replace(/\/+$/, '');
}
