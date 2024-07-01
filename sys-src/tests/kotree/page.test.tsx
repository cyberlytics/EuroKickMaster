import { it, expect, describe } from "vitest";
import { render, screen } from "@testing-library/react";
import TournamentTree from "../../app/kotree/page";
import { ClerkProvider } from "@clerk/nextjs";
import React from "react";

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

describe("KOTreePage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.resetAllMocks();
  });


  it("should render heading and ko tree component", () => {
    if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
        console.log("Not authenticated");
    }
    
    if (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
        render(
            <ClerkProvider publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}>
                <TournamentTree />
            </ClerkProvider>
        );
    }

    expect(screen.getByText(/KO/i)).toBeInTheDocument();

    const heading = screen.getByRole("heading");
    expect(heading).toBeInTheDocument();
    
    const treeContainer = screen.getByTestId("tree-container");
    expect(treeContainer).toBeInTheDocument();
  });
});
