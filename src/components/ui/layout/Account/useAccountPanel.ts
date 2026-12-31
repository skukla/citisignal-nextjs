'use client';

import { usePanel } from '@/hooks/usePanel';
import type { UsePanelReturn } from '@/hooks/usePanel';

export function useAccountPanel(): Omit<UsePanelReturn, 'setIsOpen' | 'triggerRef'> {
  const { isOpen, toggle, close, panelRef } = usePanel();
  return { isOpen, toggle, close, panelRef };
}
