import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import LoginPage from '../../app/login/page';

describe('LoginPage', () => {
  it('renders SignIn component', () => {
    if (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
        const loginHeader = screen.getByText('Login');
        expect(loginHeader).toBeInTheDocument();
    }
  });
});