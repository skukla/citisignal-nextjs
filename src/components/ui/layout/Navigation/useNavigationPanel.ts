'use client';

import { usePanel } from '@/hooks/usePanel';
import type { UsePanelReturn } from '@/hooks/usePanel';

export function useNavigationPanel(): UsePanelReturn {
  return usePanel();
}
