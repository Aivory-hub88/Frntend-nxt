/**
 * Customer-facing service descriptions + "what's included" feature lists for
 * the checkout order-summary popup. Copy is kept in sync with the /pricing
 * cards (PricingStepOne / PricingStepTwo) so the checkout never contradicts
 * what the customer saw before clicking through.
 */

import { COMPASS_PRODUCTS, DRIVE_STORAGE_PRODUCTS, PRODUCT_IDS, SUITE_PRODUCTS, TIER_IDS } from '@/lib/pricing';

export interface CheckoutServiceInfo {
  /** One-line explanation of what the service is / who it's for. */
  description: string;
  /** Bullet list of what the purchase includes. */
  features: string[];
}

const CHECKOUT_SERVICE_INFO: Record<string, CheckoutServiceInfo> = {
  [PRODUCT_IDS.DEEP_DIAGNOSTIC]: {
    description:
      'Gain a clear understanding of how your organisation operates before making AI decisions.',
    features: [
      '3 analyses included',
      'Operational maturity analysis',
      'Business objective alignment',
      'Operational bottleneck analysis',
      'AI opportunity mapping',
      'Process and data readiness',
    ],
  },
  [PRODUCT_IDS.BLUEPRINT]: {
    description:
      'Transform operational insights into a practical blueprint for business transformation and governed AI deployment.',
    features: [
      '3 blueprints + roadmaps included',
      'Operational transformation blueprint',
      'Future-state workflow architecture',
      'AI deployment strategy',
      'Integration recommendations',
      'Executive implementation framework',
    ],
  },
  [PRODUCT_IDS.STARTER]: {
    description:
      'Operational analysis, blueprint and roadmap, with a month of the Operational plan.',
    features: [
      'Business Operations Analysis',
      'Transformation Blueprint and Roadmap',
      '3 full runs: Analysis → Blueprint → Roadmap',
      'Includes 1 month of Operational plan (once per purchase)',
    ],
  },
  [PRODUCT_IDS.FULL_STACK]: {
    description:
      'Everything required to move from operational analysis to a clear transformation strategy.',
    features: [
      'Business Operations Analysis',
      'Transformation Blueprint',
      'Transformation Roadmap',
      'AI opportunity prioritisation',
      'Executive implementation plan',
      '3 full runs: Analysis → Blueprint → Roadmap',
      'Includes 1 month of Business plan (once per purchase)',
    ],
  },
  [PRODUCT_IDS.OPERATIONAL]: {
    description:
      'For organisations beginning their operational transformation journey.',
    features: [
      'Operational Workspace',
      'Business Workflows',
      'Operational Dashboard',
      'Standard Governance',
      'Telegram or Slack',
      'Multilingual',
    ],
  },
  [PRODUCT_IDS.BUSINESS]: {
    description:
      'For growing organisations modernising multiple business functions.',
    features: [
      'Multi-team Workspace',
      'Advanced Business Workflows',
      'Executive Dashboard',
      'Department Governance',
      'Multi-channel Deployment',
      'Operational Orchestration',
      'Usage Analytics',
    ],
  },
  [TIER_IDS.ENTERPRISE]: {
    description:
      'For organisation-wide transformation with enterprise governance.',
    features: [
      'Unlimited Operational Workspaces',
      'Unlimited Business Workflows',
      'Enterprise Integrations',
      'Advanced Governance',
      'Audit Logs',
      'SSO',
      'Private Deployment',
      'Dedicated Success Manager',
      'SLA',
    ],
  },
};

// An annual plan includes exactly what its monthly plan does.
CHECKOUT_SERVICE_INFO[PRODUCT_IDS.OPERATIONAL_ANNUAL] = CHECKOUT_SERVICE_INFO[PRODUCT_IDS.OPERATIONAL];
CHECKOUT_SERVICE_INFO[PRODUCT_IDS.BUSINESS_ANNUAL] = CHECKOUT_SERVICE_INFO[PRODUCT_IDS.BUSINESS];

for (const { id, people, storageGb } of SUITE_PRODUCTS) {
  CHECKOUT_SERVICE_INFO[id] = {
    description: 'Paper, Sheet, Calendar, Drive, and Aivory e-Sign for your whole team at one price.',
    features: [
      `Up to ${people} people, you included`,
      `${storageGb} GB shared team storage`,
      '14 currencies & multi-region tax system (VAT, GST, PPN & PPh)',
      'Aivory e-Sign with public /verify & Micro-QR seals',
      'Clean DOCX, XLSX, PDF, Markdown & HTML exports',
      'You add your team in Suite after paying',
    ],
  };
}

for (const { id, companies, sourcesLabel } of COMPASS_PRODUCTS) {
  const isGrowth = id === 'compass_growth';
  const isTeam = id === 'compass_team';
  CHECKOUT_SERVICE_INFO[id] = {
    description: 'Ask your business anything and get live streaming AI answers backed directly by your data.',
    features: [
      companies === 1 ? '1 company workspace' : `Up to ${companies} company workspaces`,
      sourcesLabel,
      'Ask Compass live streaming chat',
      ...(isTeam
        ? ['Customer identity matching', 'Priority scheduled refresh']
        : isGrowth
          ? ['Aivory CRM & Vault security', 'Automatic Explain & Explore']
          : ['Weekly digest & KPI overview']),
    ],
  };
}

for (const { id, label } of DRIVE_STORAGE_PRODUCTS) {
  CHECKOUT_SERVICE_INFO[id] = {
    description: 'Extra private cloud storage for your Aivory Drive team workspace.',
    features: [
      `${label} extra private storage`,
      'Encrypted at rest in EU Central (GDPR-ready)',
      'Shared across your Aivory Suite team',
      'Works with Paper, Sheet, Calendar, Drive & e-Sign',
    ],
  };
}

/** Resolve service copy for a product id (handles `credits_<n>` packs too). */
export function getServiceInfo(id: string): CheckoutServiceInfo | undefined {
  if (id?.startsWith('credits_')) {
    const credits = parseInt(id.slice('credits_'.length), 10);
    if (!Number.isNaN(credits)) {
      return {
        description: `A one-time top-up of ${credits.toLocaleString(
          'en-US'
        )} Intelligence Credits, applied instantly to your workspace balance.`,
        features: [
          `${credits.toLocaleString('en-US')} Intelligence Credits`,
          'Never expires',
          'Usable across every agent and workflow',
        ],
      };
    }
  }
  return CHECKOUT_SERVICE_INFO[id];
}
