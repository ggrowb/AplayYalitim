const normalizedBase = import.meta.env.BASE_URL.replace(/\/+$/, '');

export function withBase(path: string): string {
  if (!path || path === '/') {
    return `${normalizedBase}/`;
  }
  if (/^(https?:|mailto:|tel:|#)/i.test(path)) {
    return path;
  }
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${normalizedBase}${normalizedPath}`;
}

export function absoluteUrl(path: string, site?: URL): string {
  const origin = site ? site.origin : 'https://ggrowb.github.io';
  return new URL(withBase(path), origin).toString();
}
