'use client';

import Container from '@/components/ui/layout/Container';
import { headerConfig } from '@/data/config/header';

export function HeaderTopBar() {
  return (
    <div className="bg-black border-b border-gray-800">
      <Container>
        <div className="flex justify-between items-center py-2">
          <div className="text-sm text-white">{headerConfig.topBar.announcement}</div>

          <div className="flex items-center space-x-1">
            <span className="text-sm text-gray-300 hidden sm:inline">Support:</span>
            <span className="text-sm font-medium text-white">
              {headerConfig.topBar.supportPhone}
            </span>
          </div>
        </div>
      </Container>
    </div>
  );
}
