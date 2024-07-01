import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { MatchDataContext, MatchDataProvider } from "../../app/context/MatchDataContext";

const mockMatchData = [
  { group: { groupName: "1. Runde Gruppenphase" } },
  { group: { groupName: "2. Runde Gruppenphase" } },
  { group: { groupName: "3. Runde Gruppenphase" } },
  { group: { groupName: "Achtelfinale" } },
  { group: { groupName: "Viertelfinale" } },
  { group: { groupName: "Halbfinale" } },
  { group: { groupName: "Finale" } },
];

const mockFetch = (url: string) => {
  if (url.includes("getmatchdata")) {
    return mockMatchData;
  }
  if (url.includes("getlastchangedate")) {
    return mockMatchData;
  }
  return null;
};

vi.mock("global", () => ({
  ...globalThis,
  fetch: vi.fn().mockImplementation((url) => mockFetch(url)),
}));

const TestComponent = () => {
  return (
    <MatchDataContext.Consumer>
      {(context) => {
        if (!context) {
            return <div>No context</div>;
        }
        return (
          <div>
            <div data-testid="match-data">
              {JSON.stringify(context.matchData)}
            </div>
          </div>
        );
      }}
    </MatchDataContext.Consumer>
  );
};

describe("MatchDataProvider", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date());
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.useRealTimers();
  });

  it("should initialize with null matchData", () => {
    render(
      <MatchDataProvider>
        <TestComponent />
      </MatchDataProvider>
    );
    const matchDataElement = screen.getByTestId("match-data");
    expect(matchDataElement).toHaveTextContent("null");
  });
});
