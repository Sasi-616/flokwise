export type PlanKey = 'starter' | 'growth' | 'scale';
export type BillingCycle = 'monthly' | 'annual';

export interface PricingTier {
  key: PlanKey;
  name: string;
  bracketLabel: string;
  included: number;
  monthly: number;
  annual: number;
  extraMonthly: number;
  extraAnnual: number;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    key: 'starter',
    name: 'Starter',
    bracketLabel: '25 included',
    included: 25,
    monthly: 2499,
    annual: 2249,
    extraMonthly: 60,
    extraAnnual: 54,
  },
  {
    key: 'growth',
    name: 'Growth',
    bracketLabel: '50 included',
    included: 50,
    monthly: 5999,
    annual: 5399,
    extraMonthly: 90,
    extraAnnual: 81,
  },
  {
    key: 'scale',
    name: 'Scale',
    bracketLabel: '100 included',
    included: 100,
    monthly: 11999,
    annual: 10799,
    extraMonthly: 120,
    extraAnnual: 108,
  },
];

export const PRICING_MAP: Record<PlanKey, PricingTier> = {
  starter: PRICING_TIERS[0],
  growth: PRICING_TIERS[1],
  scale: PRICING_TIERS[2],
};

export const GST_RATE = 0.18;

/** Monthly charge before GST: the base price plus the rate for each employee above the included number. */
export const monthlyCharge = (plan: PricingTier, billing: BillingCycle, employees: number) => {
  const extra = Math.max(0, employees - plan.included);
  return billing === 'annual'
    ? plan.annual + extra * plan.extraAnnual
    : plan.monthly + extra * plan.extraMonthly;
};
