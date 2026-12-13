'use client';

import { useSyncExternalStore, type ReactNode } from 'react';

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

const noopSubscribe = () => () => {};

export default function WebGLFallback({ children, fallback }: { children: ReactNode; fallback: ReactNode }) {
  const supported = useSyncExternalStore(noopSubscribe, hasWebGL, () => false);

  return supported ? <>{children}</> : <>{fallback}</>;
}
