import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import DefaultButton from "../../app/components/DefaultButton";

describe("DefaultButton", () => {
  it("should render button with given text", () => {
    render(<DefaultButton text="Click me" />);

    const buttonElement = screen.getByText("Click me");
    expect(buttonElement).toBeInTheDocument();
  });

  it("should render outlined button by default", () => {
    render(<DefaultButton text="Outlined Button" />);

    const buttonElement = screen.getByText("Outlined Button");
    expect(buttonElement).toHaveClass("MuiButton-outlined");
  });

  it("should render contained button when specified", () => {
    render(<DefaultButton text="Contained Button" contained={true} />);

    const buttonElement = screen.getByText("Contained Button");
    expect(buttonElement).toHaveClass("MuiButton-contained");
  });

  it("should call onClick function when clicked", () => {
    const handleClick = vi.fn();
    render(<DefaultButton text="Click me" onClick={handleClick} />);

    const buttonElement = screen.getByText("Click me");
    fireEvent.click(buttonElement);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
