import React from "react";
import { render, screen } from "@testing-library/react";
import Page from "../../app/groups/page";

describe("page", () => {
  it("should render Groustage Headline and display lade spiele", () => {
    render(<Page />);
    const heading = screen.getByRole("heading");

    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent(/group stage/i);
  });
});
