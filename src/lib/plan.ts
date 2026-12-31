import type { Plan } from '@/types/commerce';

export function isPlanPopular(planType: string): boolean {
  return planType === 'unlimited';
}

export function isPlanNew(_plan: Plan): boolean {
  return false;
}

export function formatPlanFeatures(plan: Plan): string[] {
  return [
    `${plan.data} Data`,
    `${plan.hotspot} Mobile Hotspot`,
    ...plan.streaming,
    plan.contractRequired ? 'Contract Required' : 'No Contract Required',
    `${plan.networkPriority.charAt(0).toUpperCase() + plan.networkPriority.slice(1)} Network Priority`,
  ];
}

export function formatNetworkPriority(priority: string): string {
  return priority.charAt(0).toUpperCase() + priority.slice(1);
}
