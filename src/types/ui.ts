import type { ElementType, ReactNode, RefObject } from 'react';

export interface BaseComponentProps {
  className?: string;
  children?: ReactNode;
}

export interface BasePanelProps extends BaseComponentProps {
  id?: string;
  'aria-expanded'?: boolean;
  'aria-controls'?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
}

export interface BasePanelContextValue {
  isOpen: boolean;
  toggle: () => void;
  close: () => void;
  panelRef: RefObject<HTMLDivElement | null>;
}

export type CompoundComponent<
  RootProps extends BaseComponentProps = BaseComponentProps,
  TriggerProps extends BasePanelProps = BasePanelProps,
  PanelProps extends BasePanelProps = BasePanelProps,
  ExtraComponents extends Record<string, React.FC<BaseComponentProps>> = Record<string, never>,
> = {
  Root: React.FC<RootProps>;
  Trigger: React.FC<TriggerProps>;
  Panel: React.FC<PanelProps>;
} & ExtraComponents;

export interface BaseUIProps {
  className?: string;
  children?: ReactNode;
}

export interface AuthLink {
  href: string;
  label: string;
}

export interface LogoProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  href?: string;
  linkClassName?: string;
}

export type SpinnerSize = 'sm' | 'md' | 'lg';

export interface SpinnerProps extends BaseComponentProps {
  size?: SpinnerSize;
  'aria-label'?: string;
}

export type IconSize = 'sm' | 'md' | 'lg';

export interface IconWrapperProps extends BaseComponentProps {
  icon: ElementType;
  size?: IconSize;
  'aria-hidden'?: boolean;
}
