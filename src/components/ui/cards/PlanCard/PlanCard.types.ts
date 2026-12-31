import type { Plan } from '@/types/commerce';

export interface PlanCardProps {
  plan: Plan;
  onSelectPlan?: (planId: string) => void;
  onLearnMore?: (planId: string) => void;
  onWishlistToggle?: (planId: string, saved: boolean) => void;
  className?: string;
}

export interface PlanCardHeaderProps {
  name: string;
  type: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  isNew: boolean;
  isSale: boolean;
  onWishlistToggle?: (saved: boolean) => void;
  className?: string;
}

export interface PlanCardFeaturesProps {
  plan: Plan;
  features: string[];
  className?: string;
}

export interface PlanCardActionsProps {
  onSelectPlan?: () => void;
  onLearnMore?: () => void;
  className?: string;
}
