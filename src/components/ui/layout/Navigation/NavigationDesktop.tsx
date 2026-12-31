'use client';

import { twMerge } from 'tailwind-merge';
import type { NavigationDesktopProps, NavItem } from './Navigation.types';
import type { FC } from 'react';
import { NavigationLink } from './NavigationLink';

export const NavigationDesktop: FC<NavigationDesktopProps> = ({ items, className }) => {
  return (
    <nav
      className={twMerge('flex items-center', className)}
      role="navigation"
      aria-label="Desktop navigation"
    >
      <div role="menubar" className="flex items-center w-full justify-between">
        {items.map((item: NavItem) => (
          <NavigationLink key={item.href} href={item.href} className="whitespace-nowrap px-3">
            {item.label}
          </NavigationLink>
        ))}
      </div>
    </nav>
  );
};
