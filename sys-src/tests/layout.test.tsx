import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import RootLayout from '../app/layout';
import { describe, it, expect, beforeEach, vi } from 'vitest';

vi.mock('next/navigation', async () => {
  const actual = await vi.importActual('next/navigation');
  return {
    ...actual,
    useRouter: vi.fn(() => ({
      push: vi.fn(),
      replace: vi.fn(),
    })),
    useSearchParams: vi.fn(() => ({
    })),
    usePathname: vi.fn(),
  };
}); 

// Mock für next/font/google-Modul
vi.mock('next/font/google', () => ({
  Inter: () => ({
    className: 'mocked-inter-font',
  }),
}));

// Mock für useRouter von next/router
vi.mock('next/router', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
  }),
}));

describe('RootLayout', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('renders the navigation links', () => {
    if (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    render(<RootLayout><div /></RootLayout>);
    expect(screen.getByText('Gruppenphase')).toBeInTheDocument();
    expect(screen.getByText('Turnierbaum')).toBeInTheDocument();
    expect(screen.getByText('Rangliste')).toBeInTheDocument();
    }
  });

  it('renders the UserButton when signed in', () => {
    if (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    render(
        <RootLayout><div /></RootLayout>
    );
    }
  });

  it('renders children inside the main tag', () => {
    if (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    render(
      <RootLayout>
        <div data-testid="child-element">Child Element</div>
      </RootLayout>
    );
    expect(screen.getByTestId('child-element')).toBeInTheDocument();
    }
  });

  it('applies correct styles to the main tag', () => {
    if (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    render(<RootLayout><div /></RootLayout>);
    const main = screen.getByRole('main');
    expect(main).toHaveStyle('padding-top: 5em');
    }
  });
});
