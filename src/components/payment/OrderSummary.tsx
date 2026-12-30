'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/components/context/LanguageContext';
import { formatCheckoutPrice, type CheckoutCurrency } from '@/lib/checkout-format';
import { getServiceInfo } from '@/lib/checkout-catalog';
import { ANNUAL_DISCOUNT_PERCENT, isSuiteProduct } from '@/lib/pricing';
import { validatePromoCode, type PromoQuote } from '@/lib/payment';

export interface OrderSummaryProps {
  productId: string;
  productName: string;
  priceUsd: number;
  /** Price before the annual discount, when `priceUsd` already includes one. */
  listPriceUsd?: number;
  invoiceNumber: string;
  /** 'subscription' shows a `/month` (or `/year`) suffix and billing note. */
  recurring: boolean;
  /** Billing period of a subscription; defaults to monthly. */
  interval?: 'one-time' | 'month' | 'year';
  /** The applied promo, if any. A preview: the server re-derives the charge. */
  promo?: PromoQuote | null;
  onPromoChange?: (promo: PromoQuote | null) => void;
}

export function OrderSummary({
  productId,
  productName,
  priceUsd,
  listPriceUsd,
  invoiceNumber,
  recurring,
  interval = 'month',
  promo = null,
  onPromoChange,
}: OrderSummaryProps) {
  const { language, exchangeRate } = useLanguage();
  const currency: CheckoutCurrency = language === 'id' ? 'IDR' : 'USD';
  const priceLabel = formatCheckoutPrice(priceUsd, currency, exchangeRate);
  const annualSavingUsd = listPriceUsd && listPriceUsd > priceUsd ? listPriceUsd - priceUsd : 0;
  const discountLabel = promo
    ? formatCheckoutPrice(promo.discountUsd, currency, exchangeRate)
    : '';
  const totalLabel = promo
    ? formatCheckoutPrice(promo.finalUsd, currency, exchangeRate)
    : priceLabel;

  const [codeDraft, setCodeDraft] = useState('');
  const [promoError, setPromoError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);

  const applyPromo = async () => {
    const code = codeDraft.trim().toUpperCase();
    if (!code || !onPromoChange) return;
    setChecking(true);
    setPromoError(null);
    const result = await validatePromoCode(productId, code);
    setChecking(false);
    if (result.valid) {
      onPromoChange(result.quote);
      setCodeDraft('');
    } else {
      setPromoError(result.error);
    }
  };
  const info = getServiceInfo(productId);

  const payBefore = new Date();
  payBefore.setDate(payBefore.getDate() + 1);
  const formattedDate = payBefore.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const annual = recurring && interval === 'year';
  const intervalSuffix = !recurring
    ? ''
    : annual
      ? language === 'id' ? '/tahun' : '/year'
      : language === 'id' ? '/bulan' : '/month';

  return (
    <div className="relative isolate flex min-h-[560px] w-full flex-col justify-between overflow-hidden bg-[#f8fafc] text-slate-900 lg:min-h-screen">
      <div className="p-8 pb-6 lg:p-12 lg:pb-6">
      <h2 className="mb-2 text-2xl font-medium tracking-[-0.02em] text-slate-900">Order Summary</h2>
      <p className="text-sm font-medium text-slate-500 mb-8">Invoice #: {invoiceNumber}</p>

      <div className="flex items-center gap-2 text-sm font-medium text-slate-600 mb-8 pb-6 border-b border-slate-200/80">
        <svg
          className="w-4 h-4 shrink-0 text-slate-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        Pay before {formattedDate}
      </div>

      <div className="flex justify-between items-start mb-2">
        <div className="pr-4">
          <span className="font-semibold text-slate-900 block">{productName}</span>
          <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
            {recurring ? 'Subscription' : 'One-time purchase'}
          </span>
        </div>
        <span className="font-semibold text-slate-900 whitespace-nowrap">
          {annualSavingUsd ? formatCheckoutPrice(listPriceUsd!, currency, exchangeRate) : priceLabel}
          {intervalSuffix && (
            <span className="text-xs font-medium text-slate-500">{intervalSuffix}</span>
          )}
        </span>
      </div>

      {info && (
        <>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">{info.description}</p>
          <ul className="space-y-2 mb-6">
            {info.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700">
                <svg
                  className="w-4 h-4 mt-0.5 text-slate-900 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {f}
              </li>
            ))}
          </ul>
        </>
      )}

      {isSuiteProduct(productId) && (
        <div className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_10px_28px_-18px_rgba(15,23,42,0.14)]">
          <div className="flex items-start gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/app-icons/compass.svg"
              alt="Aivory Compass"
              width={32}
              height={32}
              className="h-8 w-8 shrink-0 rounded-lg object-contain"
              decoding="async"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-slate-900">Aivory Compass</span>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10.5px] font-medium text-slate-600">
                  Optional
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                Connect sales, sheets, and CRM data for live AI business insights. Plans start at $19/month.
              </p>
              <a
                href="https://compass.aivory.uk/#pricing"
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-slate-900 hover:underline underline-offset-2"
              >
                View Compass plans <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      )}

      </div>

      <div className="px-6 pb-6 lg:px-8 lg:pb-8">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.12)]">
      {onPromoChange && (
        <div className="mb-4">
          {promo ? (
            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm">
              <span className="text-slate-900">
                <span className="font-mono font-semibold">{promo.code}</span> applied
              </span>
              <button
                type="button"
                onClick={() => onPromoChange(null)}
                className="text-xs text-slate-500 underline-offset-2 hover:text-slate-900 hover:underline"
              >
                Remove
              </button>
            </div>
          ) : (
            <>
              <div className="flex gap-2">
                <input
                  value={codeDraft}
                  onChange={(e) => {
                    setCodeDraft(e.target.value.toUpperCase());
                    if (promoError) setPromoError(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      void applyPromo();
                    }
                  }}
                  placeholder="Promo code"
                  aria-label="Promo code"
                  maxLength={32}
                  className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 font-mono text-sm text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-900"
                />
                <button
                  type="button"
                  onClick={() => void applyPromo()}
                  disabled={checking || !codeDraft.trim()}
                  className="rounded-lg bg-[#0f172a] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1e293b] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {checking ? '…' : 'Apply'}
                </button>
              </div>
              {promoError && (
                <p className="mt-2 rounded-md bg-red-50 px-2.5 py-1.5 text-xs text-red-700">{promoError}</p>
              )}
            </>
          )}
        </div>
      )}

      {annualSavingUsd > 0 && (
        <div className="mb-4 flex justify-between text-sm text-slate-600">
          <span>Annual discount ({ANNUAL_DISCOUNT_PERCENT}%)</span>
          <span className="whitespace-nowrap">−{formatCheckoutPrice(annualSavingUsd, currency, exchangeRate)}</span>
        </div>
      )}

      {promo && (
        <div className="mb-4 flex justify-between text-sm text-slate-600">
          <span>Promo {promo.code}</span>
          <span className="whitespace-nowrap">−{discountLabel}</span>
        </div>
      )}

      <div className="flex justify-between items-center">
        <span className="font-semibold text-slate-900">Total Amount Due</span>
        <span className="text-xl font-bold text-slate-900 whitespace-nowrap">
          {totalLabel}
          {intervalSuffix && (
            <span className="text-sm font-normal text-slate-500">{intervalSuffix}</span>
          )}
        </span>
      </div>

      {recurring && (
        <p className="mt-3 text-xs text-slate-500 leading-relaxed">
          {annual
            ? 'Billed annually, 12 months of access in one payment.'
            : isSuiteProduct(productId)
              ? 'One payment for one month. It does not renew by itself.'
              : 'Billed monthly. You can cancel anytime from your dashboard.'}
        </p>
      )}
        </div>
      </div>
    </div>
  );
}
