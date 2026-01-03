import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import InputField from "./../InputField";
import { useState } from "react";

function Wrapper() {
    const [value, setValue] = useState("");
    return <InputField value={value} setValue={setValue} />;
}

describe("InputField", () => {
  test("renders input with placeholder", () => {
    render(
      <InputField
        placeholder="Enter name"
        value=""
        setValue={jest.fn()}
      />
    );

    const input = screen.getByPlaceholderText("Enter name");
    expect(input).toBeInTheDocument();
  });

  test("renders input with given value", () => {
    render(
      <InputField
        value="Pratik"
        setValue={jest.fn()}
      />
    );

    const input = screen.getByDisplayValue("Pratik");
    expect(input).toBeInTheDocument();
  });

  test("calls setValue on change", async () => {
    const user = userEvent.setup();
    const setValueMock = jest.fn();

    render(
      <InputField
        value=""
        setValue={setValueMock}
      />
    );

    const input = screen.getByRole("textbox");

    await user.type(input, "Hello");

    expect(setValueMock).toHaveBeenCalled();
  });

  test("updates value on typing", async () => {
    const user = userEvent.setup();
  
    render(<Wrapper />);
  
    const input = screen.getByRole("textbox");
    await user.type(input, "Hello");
  
    expect(input).toHaveValue("Hello");
  });
  
});
