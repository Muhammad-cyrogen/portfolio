'use client';

import { useEffect } from 'react';
import { getPublicApiUrl } from '@/lib/api';

export function AnalyticsTracker({
  type,
  path,
  targetSlug,
}: {
  type: 'PAGE_VIEW' | 'PROJECT_VIEW' | 'BLOG_VIEW';
  path: string;
  targetSlug?: string;
}) {
  useEffect(() => {
    const controller = new AbortController();
    fetch(`${getPublicApiUrl()}/public/analytics/track`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, path, targetSlug }),
      signal: controller.signal,
    }).catch(() => undefined);

    return () => controller.abort();
  }, [type, path, targetSlug]);

  return null;
}
