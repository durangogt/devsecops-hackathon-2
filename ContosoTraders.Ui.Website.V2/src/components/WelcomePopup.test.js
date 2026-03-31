import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import WelcomePopup from "./WelcomePopup";

describe("WelcomePopup", () => {
  test("renders the modal on initial mount", () => {
    const { container } = render(<WelcomePopup />);
    const modal = container.querySelector(".modal");
    expect(modal).toBeInTheDocument();
  });

  test('renders the "WELCOME" heading', () => {
    render(<WelcomePopup />);
    expect(screen.getByText("WELCOME")).toBeInTheDocument();
  });

  test('renders "The DevSecOps Day 2 Hackathon!" text', () => {
    render(<WelcomePopup />);
    expect(
      screen.getByText("The DevSecOps Day 2 Hackathon!")
    ).toBeInTheDocument();
  });

  test('renders the "Get Started" button', () => {
    render(<WelcomePopup />);
    expect(
      screen.getByRole("button", { name: /get started/i })
    ).toBeInTheDocument();
  });

  test('clicking "Get Started" hides the modal', () => {
    const { container } = render(<WelcomePopup />);
    const button = screen.getByRole("button", { name: /get started/i });
    fireEvent.click(button);
    const modal = container.querySelector(".modal");
    expect(modal).not.toBeInTheDocument();
  });

  test('renders "TO" text between headings', () => {
    render(<WelcomePopup />);
    expect(screen.getByText("TO")).toBeInTheDocument();
  });
});
