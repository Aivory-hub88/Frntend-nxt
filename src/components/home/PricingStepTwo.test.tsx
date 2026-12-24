import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock('@/components/context/LanguageContext', () => ({
  useLanguage: () => ({ language: 'en', exchangeRate: 16000 }),
}));
vi.mock('@/hooks/useScrollAnimation', () => ({ useScrollAnimation: () => ({ ref: { current: null }, isVisible: true }) }));

import PricingStepTwo from './PricingStepTwo';

describe('PricingStepTwo billing period', () => {
  it('starts monthly and shows discounted annual prices once the switch is on', () => {
    render(<PricingStepTwo currency="USD" />);
    expect(screen.getByText('$15')).toBeTruthy();

    const toggle = screen.getByRole('switch', { name: /annual billing/i });
    expect(toggle.getAttribute('aria-checked')).toBe('false');
    fireEvent.click(toggle);
    expect(toggle.getAttribute('aria-checked')).toBe('true');
    expect(screen.getByText('$162')).toBeTruthy();
    expect(screen.getByText('$540')).toBeTruthy();
    expect(screen.getByText('Save 10%, was $600. Billed annually')).toBeTruthy();
    expect(screen.queryByText('$15')).toBeNull();

    fireEvent.click(screen.getByText('Monthly'));
    expect(screen.getByText('$15')).toBeTruthy();
  });
});
