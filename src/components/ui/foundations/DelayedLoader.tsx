'use client';

import { useState, useEffect, ReactNode } from 'react';

interface DelayedLoaderProps {
  children: ReactNode;
  delay?: number;
}

export default function DelayedLoader({ children, delay = 300 }: DelayedLoaderProps) {
  const [showLoader, setShowLoader] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoader(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  if (!showLoader) {
    return <div className="min-h-screen" />;
  }

  return <>{children}</>;
}
