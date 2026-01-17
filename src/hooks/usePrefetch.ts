import { useEffect } from 'react';

export function usePrefetch(href: string, shouldPrefetch: boolean) {
  useEffect(() => {
    if (!shouldPrefetch) return;

    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = href;
    link.as = 'document';

    document.head.appendChild(link);

    return () => {
      document.head.removeChild(link);
    };
  }, [href, shouldPrefetch]);
}
