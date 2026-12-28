export type PlanKey = 'starter' | 'growth' | 'scale';
export type BillingCycle = 'monthly' | 'annual';

export interface PricingTier {
  key: PlanKey;
  name: string;
  bracketLabel: string;
  maxEmployeesLabel: string;
  monthly: number;
  annual: number;
  badge?: string;
  description: string;
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    key: 'starter',
    name: 'Starter',
    bracketLabel: '≤25 employees',
    maxEmployeesLabel: 'Up to 25 employees',
    monthly: 1299,
    annual: 1039,
    description: 'Flat monthly pricing for early-stage Indian startups and small teams.',
    features: [
      'Up to 25 active employees included',
      'Automated EPF ECR, ESIC, PT & TDS',
      '1-click payslips, Form 16 & NEFT exports',
      'GPS / Wi-Fi attendance & ESS portal',
    ],
  },
  {
    key: 'growth',
    name: 'Growth',
    bracketLabel: '≤100 employees',
    maxEmployeesLabel: 'Up to 100 employees',
    monthly: 2999,
    annual: 2399,
    badge: 'Most Popular',
    description: 'Complete HRMS, biometric sync, ATS & payroll for growing teams.',
    features: [
      'Up to 100 active employees included',
      'eSSL / ZKTeco / Hikvision Biometric ADMS',
      'Recruitment (ATS), Appraisals & Assets',
      'Loans, Saturation Deductions & 48h Migration',
    ],
  },
  {
    key: 'scale',
    name: 'Scale',
    bracketLabel: '101–500 employees',
    maxEmployeesLabel: '101 to 500 employees',
    monthly: 5999,
    annual: 4799,
    description: 'Multi-branch compliance, custom RBAC & dedicated IST support.',
    features: [
      '101 to 500 active employees included',
      'Multi-branch & multi-entity workspaces',
      'Custom approval chains & audit logs',
      'Dedicated IST account manager (<15m SLA)',
    ],
  },
];

export const PRICING_MAP: Record<PlanKey, PricingTier> = {
  starter: PRICING_TIERS[0],
  growth: PRICING_TIERS[1],
  scale: PRICING_TIERS[2],
};

export const GST_RATE = 0.18;
