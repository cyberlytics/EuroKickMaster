import { it, expect, describe } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { ClerkProvider } from "@clerk/nextjs";
import { MatchDataContext } from "../../app/context/MatchDataContext";
import KOTree from "../../app/kotree/TreeContainer";
import mockKOMatchData from "./mockKOMatchData";
import dotenv from "dotenv";

dotenv.config();

vi.mock("next/navigation", async () => {
  const actual = await vi.importActual("next/navigation");
  return {
    ...actual,
    useRouter: vi.fn(() => ({
      push: vi.fn(),
      replace: vi.fn(),
    })),
    useSearchParams: vi.fn(() => ({})),
    usePathname: vi.fn(),
  };
});

describe("KOTreeContainer", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterAll(() => {
    vi.resetAllMocks();
  });

  it("should render loading state when match data is not yet available", () => {
    const mockContextValue = {
      matchData: null,
      checkForUpdate: vi.fn(),
    };

    render(
      <MatchDataContext.Provider value={mockContextValue}>
        <KOTree />
      </MatchDataContext.Provider>
    );

    const loading = screen.getByText(/lade spiele/i);
    expect(loading).toBeInTheDocument();
  });

  it("should not show loading state, but render the actual KO tree.", async () => {
    if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
      console.log("Not authenticated");
    }

    const contextValue = {
      matchData: mockKOMatchData,
      checkForUpdate: vi.fn(),
    };

    if (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY)
      render(
        <ClerkProvider
          publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}
        >
          <MatchDataContext.Provider value={contextValue}>
            <KOTree />
          </MatchDataContext.Provider>
        </ClerkProvider>
      );

    expect(2).toBe(2);

    const treeContainer = screen.getByTestId("tree-container");
    expect(treeContainer).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.queryByText(/lade spiele/i)).not.toBeInTheDocument();
    });
  });
});
