import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import LoginPage from '../../app/login/page';
import { ClerkProvider } from '@clerk/nextjs';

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

describe('LoginPage', () => {
  it('renders SignIn component', () => {
    if (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
      render(
        <ClerkProvider publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}>
          <LoginPage></LoginPage>
        </ClerkProvider>
      );

        const loginHeader = screen.getByText('Login');
        expect(loginHeader).toBeInTheDocument();
    }
  });
});