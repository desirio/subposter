export type Platform = 'x' | 'threads' | 'linkedin';

export const PLATFORMS: Platform[] = ['x', 'threads', 'linkedin'];

export const PLATFORM_INFO: Record<
  Platform,
  { name: string; limit: number; threads: boolean; endpoint: string; connectUrl: string }
> = {
  x: { name: 'X', limit: 280, threads: true, endpoint: '/api/post-tweet', connectUrl: '/api/auth/x' },
  threads: { name: 'Threads', limit: 500, threads: true, endpoint: '/api/post-threads', connectUrl: '/api/auth/threads' },
  linkedin: { name: 'LinkedIn', limit: 3000, threads: false, endpoint: '/api/post-linkedin', connectUrl: '/api/auth/linkedin' },
};

export type Connections = Record<Platform, string | null | false>;

/** Connected platforms from /api/connections: the username when known, '' when connected without one, false when not connected. */
export function toConnections(list: { platform: string; platform_username?: string | null }[]): Connections {
  const find = (p: Platform) => {
    const c = list.find((x) => x.platform === p);
    return c ? c.platform_username ?? '' : false;
  };
  return { x: find('x'), threads: find('threads'), linkedin: find('linkedin') };
}
