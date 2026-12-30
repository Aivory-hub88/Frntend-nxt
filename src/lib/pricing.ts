/**
 * Pricing Configuration — Single Source of Truth
 *
 * Defines every Aivory product (one-time, subscription, and Intelligence Credit
 * packs) with a unique product ID, a canonical name, and a price. The homepage,
 * the payment modal, and the authenticated hand-off all consume this module so
 * that prices and names never diverge between the UI, the backend catalog, and
 * the Midtrans item definitions.
 *
 * Conventions:
 * - Every price is a positive amount denominated in a single shared currency.
 * - Subscription prices are applied per month (`interval: "month"`).
 * - One-time products and credit packs are charged once (`interval: "one-time"`).
 */

// ============================================================================
// CURRENCY
// ============================================================================

/** The single shared currency for every product price. */
export const PRICING_CURRENCY = 'USD' as const;
export type PricingCurrency = typeof PRICING_CURRENCY;

// ============================================================================
// TYPES
// ============================================================================

/** How often a product price is applied. */
export type BillingInterval = 'one-time' | 'month' | 'year';

/** Discriminates the kind of product in the catalog. */
export type ProductKind = 'one-time' | 'subscription' | 'credit-pack';

/** Fields shared by every product in the pricing catalog. */
interface BaseProduct {
  /** Unique, stable product identifier (matches backend + Midtrans item id). */
  id: string;
  /** Canonical, customer-facing product name. */
  name: string;
  /** Positive price amount denominated in {@link PRICING_CURRENCY}. */
  price: number;
  /** Price before a built-in discount (annual plans); absent when there is none. */
  listPrice?: number;
  /** The currency the price is denominated in. */
  currency: PricingCurrency;
  /** Product kind discriminator. */
  kind: ProductKind;
  /** How often the price applies. */
  interval: BillingInterval;
}

/** A one-time product charged a single time. */
export interface OneTimeProduct extends BaseProduct {
  kind: 'one-time';
  interval: 'one-time';
}

/** A subscription product, paid monthly or for a year up front. */
export interface SubscriptionProduct extends BaseProduct {
  kind: 'subscription';
  interval: 'month' | 'year';
}

/** An Intelligence Credit pack charged a single time. */
export interface CreditPackProduct extends BaseProduct {
  kind: 'credit-pack';
  interval: 'one-time';
  /** Number of Intelligence Credits granted by the pack. */
  credits: number;
}

/** Any product defined in the pricing catalog. */
export type Product = OneTimeProduct | SubscriptionProduct | CreditPackProduct;

// ============================================================================
// PRODUCT IDS
// ============================================================================

/**
 * Canonical product IDs for non-credit products.
 *
 * The subscription ids are the 2026 rebrand names and are the SAME strings
 * used end to end: this catalogue, the id posted to avry-payments, the id
 * granted in the backend's entitlements route, and the value stored in
 * `identity.user_tiers.tier`. They replace the pre-rebrand `foundation`/`pro`
 * ids, which avry-payments still accepts as read-only aliases so that orders
 * placed before the rebrand stay resolvable.
 *
 * `enterprise` is intentionally NOT here: it is sold as "Custom / Talk to
 * Sales" with no published figure, so it has no self-serve price and is not a
 * sellable product. See {@link TIER_IDS} for the tier id itself.
 */
export const PRODUCT_IDS = {
  DEEP_DIAGNOSTIC: 'ai_snapshot',
  BLUEPRINT: 'ai_blueprint',
  FULL_STACK: 'full_stack',
  STARTER: 'ai_starter',
  OPERATIONAL: 'operational',
  BUSINESS: 'business',
  // The same plans billed annually (12 months up front). avry-payments prices
  // them and avry-backend grants 365 days of the matching tier.
  OPERATIONAL_ANNUAL: 'operational_annual',
  BUSINESS_ANNUAL: 'business_annual',
} as const;

/**
 * Subscription tier ids as stored against a user.
 *
 * A superset of the sellable subscription products: `enterprise` is a real
 * tier a customer can hold (granted through the sales-assisted path) but is
 * not something checkout can charge for.
 */
export const TIER_IDS = {
  OPERATIONAL: 'operational',
  BUSINESS: 'business',
  ENTERPRISE: 'enterprise',
} as const;

/** A subscription tier id. */
export type TierId = (typeof TIER_IDS)[keyof typeof TIER_IDS];

/** Customer-facing label for each tier — the one place plan names are spelt. */
export const TIER_DISPLAY_NAMES: Readonly<Record<TierId, string>> = Object.freeze({
  operational: 'Operational',
  business: 'Business',
  enterprise: 'Enterprise',
});

/**
 * Build the canonical product id for an Intelligence Credit pack.
 * @param credits - Number of credits in the pack
 * @returns The credit pack product id (e.g. `credits_500`)
 */
export function creditPackId(credits: number): string {
  return `credits_${credits}`;
}

// ============================================================================
// ONE-TIME PRODUCTS
// ============================================================================

/** The two packages on sale. */
export const ONE_TIME_PRODUCTS: OneTimeProduct[] = [
  {
    id: PRODUCT_IDS.STARTER,
    name: 'Starter Transformation Package',
    price: 79,
    currency: PRICING_CURRENCY,
    kind: 'one-time',
    interval: 'one-time',
  },
  {
    id: PRODUCT_IDS.FULL_STACK,
    name: 'Complete Transformation Package',
    price: 99,
    currency: PRICING_CURRENCY,
    kind: 'one-time',
    interval: 'one-time',
  },
];

/** No longer sold on the site; kept so earlier orders and links still resolve. */
export const RETIRED_ONE_TIME_PRODUCTS: OneTimeProduct[] = [
  {
    id: PRODUCT_IDS.DEEP_DIAGNOSTIC,
    name: 'Business Operations Analysis',
    price: 79,
    currency: PRICING_CURRENCY,
    kind: 'one-time',
    interval: 'one-time',
  },
  {
    id: PRODUCT_IDS.BLUEPRINT,
    name: 'Transformation Blueprint',
    price: 249,
    currency: PRICING_CURRENCY,
    kind: 'one-time',
    interval: 'one-time',
  },
];

// ============================================================================
// SUBSCRIPTION PRODUCTS (per month)
// ============================================================================

// Enterprise is absent by design: the pricing page presents it as
// "Custom / Talk to Sales" and publishes no figure, so listing it here would
// give checkout a price no customer was ever shown. avry-payments drops it
// from its catalogue for the same reason, and rejects it with a 400.
const MONTHLY_SUBSCRIPTIONS: SubscriptionProduct[] = [
  {
    id: PRODUCT_IDS.OPERATIONAL,
    name: 'Operational',
    price: 15,
    currency: PRICING_CURRENCY,
    kind: 'subscription',
    interval: 'month',
  },
  {
    id: PRODUCT_IDS.BUSINESS,
    name: 'Business',
    price: 75,
    currency: PRICING_CURRENCY,
    kind: 'subscription',
    interval: 'month',
  },
];

/**
 * Annual billing: twelve months paid up front at the monthly price times
 * twelve, less the annual discount. Must equal `ANNUAL_PRODUCTS` /
 * `ANNUAL_BILLING_MONTHS` / `ANNUAL_DISCOUNT_PERCENT` in avry-payments'
 * `app/services/pricing.py`, which is what the customer is charged.
 */
export const ANNUAL_BILLING_MONTHS = 12;
export const ANNUAL_DISCOUNT_PERCENT = 10;

/** Monthly product id -> its annual counterpart. */
export const ANNUAL_PRODUCT_FOR: Readonly<Record<string, string>> = Object.freeze({
  [PRODUCT_IDS.OPERATIONAL]: PRODUCT_IDS.OPERATIONAL_ANNUAL,
  [PRODUCT_IDS.BUSINESS]: PRODUCT_IDS.BUSINESS_ANNUAL,
});

export const SUBSCRIPTION_PRODUCTS: SubscriptionProduct[] = [
  ...MONTHLY_SUBSCRIPTIONS,
  ...MONTHLY_SUBSCRIPTIONS.map<SubscriptionProduct>((monthly) => ({
    ...monthly,
    id: ANNUAL_PRODUCT_FOR[monthly.id],
    name: `${monthly.name} (Annual)`,
    price: Math.round(monthly.price * ANNUAL_BILLING_MONTHS * (100 - ANNUAL_DISCOUNT_PERCENT)) / 100,
    listPrice: monthly.price * ANNUAL_BILLING_MONTHS,
    interval: 'year',
  })),
];

// ============================================================================
// AIVORY SUITE (per team, per month)
// ============================================================================

/**
 * Aivory Suite, one price for a whole team. Bought on /product/suite, not on the
 * pricing page, so it is kept out of {@link SUBSCRIPTION_PRODUCTS}.
 *
 * Must equal `SUITE_PLAN_PEOPLE` and its prices in avry-payments'
 * `app/services/pricing.py`. The storage is what the Suite server allows.
 */
export interface SuiteProduct extends SubscriptionProduct {
  people: number;
  storageGb: number;
}

const SUITE_GB_PER_PERSON = 20;

export const SUITE_PRODUCTS: SuiteProduct[] = [
  { people: 5, price: 10 },
  { people: 10, price: 19 },
  { people: 15, price: 29 },
].map(({ people, price }) => ({
  id: `suite_${people}`,
  name: `Aivory Suite, up to ${people} people`,
  price,
  currency: PRICING_CURRENCY,
  kind: 'subscription',
  interval: 'month',
  people,
  storageGb: people * SUITE_GB_PER_PERSON,
}));

/** Where a customer goes to use an Aivory Suite plan. */
export const SUITE_APP_URL = 'https://suite.aivory.uk/';

/** Is this product id an Aivory Suite plan? */
export function isSuiteProduct(id: string): boolean {
  return SUITE_PRODUCTS.some((product) => product.id === id);
}

// ============================================================================
// AIVORY COMPASS (monthly)
// ============================================================================

export interface CompassProduct extends SubscriptionProduct {
  companies: number;
  sourcesLabel: string;
}

export const COMPASS_PRODUCTS: CompassProduct[] = [
  { id: 'compass_starter', name: 'Aivory Compass Starter', price: 19, companies: 1, sourcesLabel: '2 data sources' },
  { id: 'compass_growth', name: 'Aivory Compass Growth', price: 39, companies: 3, sourcesLabel: '6 data sources + shop DB' },
  { id: 'compass_team', name: 'Aivory Compass Team', price: 69, companies: 10, sourcesLabel: 'Unlimited data sources' },
].map((plan) => ({
  ...plan,
  currency: PRICING_CURRENCY,
  kind: 'subscription',
  interval: 'month',
}));

/** Where a customer goes to use an Aivory Compass plan. */
export const COMPASS_APP_URL = 'https://compass.aivory.uk/';

/** Is this product id an Aivory Compass plan? */
export function isCompassProduct(id: string): boolean {
  return COMPASS_PRODUCTS.some((product) => product.id === id);
}

// ============================================================================
// AIVORY DRIVE EXTRA STORAGE ADD-ONS (monthly)
// ============================================================================

export interface DriveStorageProduct extends SubscriptionProduct {
  storageGb: number;
  label: string;
}

export const DRIVE_STORAGE_PRODUCTS: DriveStorageProduct[] = [
  { id: 'drive_storage_200', name: 'Aivory Drive +200 GB', label: '+200 GB', storageGb: 200, price: 3 },
  { id: 'drive_storage_500', name: 'Aivory Drive +500 GB', label: '+500 GB', storageGb: 500, price: 6 },
  { id: 'drive_storage_1000', name: 'Aivory Drive +1 TB', label: '+1 TB', storageGb: 1000, price: 10 },
  { id: 'drive_storage_2000', name: 'Aivory Drive +2 TB', label: '+2 TB', storageGb: 2000, price: 18 },
].map((plan) => ({
  ...plan,
  currency: PRICING_CURRENCY,
  kind: 'subscription',
  interval: 'month',
}));

/** Is this product id an Aivory Drive storage add-on? */
export function isDriveStorageProduct(id: string): boolean {
  return DRIVE_STORAGE_PRODUCTS.some((product) => product.id === id);
}

// ============================================================================
// INTELLIGENCE CREDIT PACKS (one-time)
// ============================================================================

/**
 * Credit-pack definitions as `[credits, price]` pairs, in published order.
 *
 * These must equal `CREDIT_PACKS_USD` in avry-payments' `app/services/pricing.py`,
 * which is what the gateway actually charges: the checkout call sends only a
 * product id, so a price authored here that differs from the server's is a price
 * we advertise and never collect. They must also match `creditPackages` in the
 * dashboard's `components/settings/SettingsModal.tsx`, which is where customers
 * pick a pack before being handed to this checkout.
 *
 * A credit is a slice of LLM spend (about 13k tokens at peak, 26k off-peak on
 * DeepSeek V4.1 Flash), not a message. Every pack keeps at least a 65% margin
 * over that spend; the per-credit price falls from $0.0150 at the smallest
 * pack to $0.0132 at the largest.
 */
const CREDIT_PACK_DEFINITIONS: ReadonlyArray<readonly [credits: number, price: number]> = [
  [1000, 15],
  [1700, 25],
  [3500, 50],
  [7200, 100],
  [11000, 150],
  [18500, 250],
  [37500, 500],
  [76000, 1000],
];

export const CREDIT_PACKS: CreditPackProduct[] = CREDIT_PACK_DEFINITIONS.map(
  ([credits, price]) => ({
    id: creditPackId(credits),
    name: `${credits.toLocaleString('en-US')} Intelligence Credits`,
    price,
    currency: PRICING_CURRENCY,
    kind: 'credit-pack',
    interval: 'one-time',
    credits,
  })
);

// ============================================================================
// AGGREGATE CATALOG + LOOKUPS
// ============================================================================

/** Every product defined in the pricing catalog. */
export const ALL_PRODUCTS: Product[] = [
  ...ONE_TIME_PRODUCTS,
  ...RETIRED_ONE_TIME_PRODUCTS,
  ...SUBSCRIPTION_PRODUCTS,
  ...SUITE_PRODUCTS,
  ...COMPASS_PRODUCTS,
  ...DRIVE_STORAGE_PRODUCTS,
  ...CREDIT_PACKS,
];

/** Map of product id → product for O(1) lookups. */
export const PRODUCTS_BY_ID: Readonly<Record<string, Product>> = Object.freeze(
  ALL_PRODUCTS.reduce<Record<string, Product>>((map, product) => {
    map[product.id] = product;
    return map;
  }, {})
);

// ============================================================================
// HELPERS
// ============================================================================

/**
 * Format a price amount as a USD display string.
 *
 * Renders a whole-number amount as `"$" + amount` with no decimal places,
 * matching the legacy homepage's price display (e.g. `29` → `"$29"`). This is
 * the single display formatter the marketing sections use so every shown price
 * is derived from {@link getProductPrice} / {@link CREDIT_PACKS} rather than a
 * hardcoded literal.
 *
 * @param amount - The price amount (a non-negative whole number of dollars)
 * @returns The formatted display string, e.g. `"$29"`
 */
export function formatUsd(amount: number): string {
  return `$${amount}`;
}

/**
 * Look up a product by its unique id.
 * @param id - The product id (e.g. `ai_snapshot`, `pro`, `credits_500`)
 * @returns The product, or `undefined` when no product matches
 */
export function getProductById(id: string): Product | undefined {
  return PRODUCTS_BY_ID[id];
}

/**
 * Get the price for a product by id.
 * @param id - The product id
 * @returns The positive price, or `undefined` when no product matches
 */
export function getProductPrice(id: string): number | undefined {
  return PRODUCTS_BY_ID[id]?.price;
}

/**
 * Get the canonical name for a product by id.
 * @param id - The product id
 * @returns The canonical name, or `undefined` when no product matches
 */
export function getProductName(id: string): string | undefined {
  return PRODUCTS_BY_ID[id]?.name;
}

/**
 * Look up an Intelligence Credit pack by its credit amount.
 * @param credits - Number of credits in the pack
 * @returns The matching credit pack, or `undefined` when none matches
 */
export function getCreditPackByCredits(credits: number): CreditPackProduct | undefined {
  return CREDIT_PACKS.find((pack) => pack.credits === credits);
}

/** Type guard: is the product a per-month subscription? */
export function isSubscription(product: Product): product is SubscriptionProduct {
  return product.kind === 'subscription';
}

/** "/month", "/year" (or the Indonesian equivalent) for a recurring product, else "". */
export function intervalSuffix(product: Product, language: string = 'en'): string {
  if (product.interval === 'month') return language === 'id' ? '/bulan' : '/month';
  if (product.interval === 'year') return language === 'id' ? '/tahun' : '/year';
  return '';
}

/** Type guard: is the product an Intelligence Credit pack? */
export function isCreditPack(product: Product): product is CreditPackProduct {
  return product.kind === 'credit-pack';
}
