/// <reference types="vite/client" />

interface Window {
  gtag?: (
    command: 'event' | 'config' | 'set',
    eventName: string,
    params?: Record<string, unknown>
  ) => void;
}
