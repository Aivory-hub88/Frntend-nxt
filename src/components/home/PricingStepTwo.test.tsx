import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock('@/components/context/LanguageContext', () => ({
  useLanguage: () => ({ language: 'en', exchangeRate: 16000 }),
}));
vi.mock('@/hooks/useScrollAnimation', () => ({ useScrollAnimation: () => ({ ref: { current: null }, isVisible: true }) }));

import PricingStepTwo from './PricingStepTwo';

describe('PricingStepTwo billing period', () => {
  it('starts monthly and shows discounted annual prices once Annually is chosen', () => {
    render(<PricingStepTwo currency="USD" />);
    expect(screen.getByText('$15')).toBeTruthy();

    const toggle = screen.getByRole('button', { name: /annually/i });
    expect(toggle.getAttribute('aria-pressed')).toBe('false');
    fireEvent.click(toggle);
    expect(toggle.getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByText('$162')).toBeTruthy();
    expect(screen.getByText('$810')).toBeTruthy();
    expect(screen.getByText('Save 10%, was $900. Billed annually')).toBeTruthy();
    expect(screen.queryByText('$15')).toBeNull();

    fireEvent.click(screen.getByText('Monthly'));
    expect(screen.getByText('$15')).toBeTruthy();
  });
});
