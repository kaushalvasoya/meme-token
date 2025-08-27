import { render, screen, fireEvent } from "@testing-library/react";
import BuyForm from "../components/BuyForm";

describe("BuyForm", () => {
  it("renders input and button", () => {
    render(<BuyForm />);
    expect(screen.getByPlaceholderText("Amount in ETH")).toBeInTheDocument();
    expect(screen.getByText("Buy MEME")).toBeInTheDocument();
  });

  it("updates input value", () => {
    render(<BuyForm />);
    const input = screen.getByPlaceholderText("Amount in ETH") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "0.5" } });
    expect(input.value).toBe("0.5");
  });
});
