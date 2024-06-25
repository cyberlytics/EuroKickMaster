import { render, screen } from "@testing-library/react";
import Page from "../../app/groups/page";

describe("page", () => {
  it("should render Groustage Headline and GroupData Component", () => {
    render(<Page />);
    const heading = screen.getByRole("heading");
    const groupDataComponent = screen.getByTestId(/groupdata-component/i);

    expect(heading).toHaveTextContent(/group stage/i);
    expect(groupDataComponent).toBeInTheDocument();
  });
});
