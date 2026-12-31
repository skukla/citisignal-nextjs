import type { BaseComponentProps } from '@/types/ui';

export interface BaseItem {
  href: string;
  label: string;
}

export type NavItem = BaseItem;

export type NavVariant = 'desktop' | 'mobile';

export interface NavigationState {
  isMenuOpen: boolean;
  closeMenu: () => void;
}

export interface NavigationRootProps extends BaseComponentProps {
  isOpen?: boolean;
  onToggle?: () => void;
  onClose?: () => void;
}

export interface NavigationListProps extends BaseComponentProps {
  items: readonly NavItem[];
  variant: NavVariant;
}

export interface NavigationDesktopProps extends BaseComponentProps {
  items: readonly NavItem[];
}

export interface NavigationMobileProps extends BaseComponentProps {
  items: readonly NavItem[];
}

export interface NavigationLinkProps extends BaseComponentProps {
  href: string;
}

export interface NavigationComponent {
  Root: React.FC<NavigationRootProps>;
  Desktop: React.FC<NavigationDesktopProps>;
  Mobile: React.FC<NavigationMobileProps>;
  Link: React.FC<NavigationLinkProps>;
}
