import { render, screen } from "@testing-library/react";
import { Hello } from "@/components/Hello";

describe("Hello", () => {
  test("Matches snapshot", () => {
    render(<Hello />);
    expect(screen.getByTestId("hello")).toMatchSnapshot();
  });
});
