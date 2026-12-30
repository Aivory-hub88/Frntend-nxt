/**
 * Aivory Compass plans, as published on compass.aivory.uk. Change both together.
 * Compass is not sold through checkout: each plan starts with a message to us.
 */
export const COMPASS_PLANS = [
  {
    id: 'compass_starter',
    name: 'Starter',
    price: 19,
    highlight: false,
    features: [
      '1 company workspace',
      '2 data sources (Sheet, CSV, XLSX)',
      'Ask Compass live streaming chat',
      'Weekly digest & KPI overview',
    ],
  },
  {
    id: 'compass_growth',
    name: 'Growth',
    price: 39,
    highlight: true,
    features: [
      'Up to 3 company workspaces',
      '6 data sources + shop DB',
      'Aivory CRM & Vault security',
      'Automatic Explain & Explore',
    ],
  },
  {
    id: 'compass_team',
    name: 'Team',
    price: 69,
    highlight: false,
    features: [
      'Up to 10 company workspaces',
      'Unlimited data sources',
      'Customer identity matching',
      'Priority scheduled refresh',
    ],
  },
];
