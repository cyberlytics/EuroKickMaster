import { it, expect, describe } from "vitest";
import { render, screen } from "@testing-library/react";
import TournamentTree from "../../app/kotree/page";
import { ClerkProvider } from "@clerk/clerk-react";
import React from "react";
import dotenv from "dotenv";

dotenv.config();

describe("KOTreePage", () => {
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

    const heading = screen.getByRole("heading");
    expect(heading).toBeInTheDocument();
    
    const treeContainer = screen.getByTestId("tree-container");
    expect(treeContainer).toBeInTheDocument();
  });
});
