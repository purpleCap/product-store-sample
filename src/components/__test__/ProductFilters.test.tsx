import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProductFilters from "../ProductFilters";
import { useState } from "react";

jest.mock("../InputField", () => {
  return ({ value, setValue, placeholder }: any) => (
    <input
      placeholder={placeholder}
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
});

describe("ProductFilters", () => {
  const setup = (overrides = {}) => {
    const props = {
      searchTerm: "",
      setSearchTerm: jest.fn(),
      categoryFilter: "all",
      setCategoryFilter: jest.fn(),
      categories: ["all", "electronics", "books"],
      sortOrder: "none" as const,
      setSortOrder: jest.fn(),
      ...overrides,
    };

    render(<ProductFilters {...props} />);
    return props;
  };

  test("renders search input with placeholder", () => {
    setup();

    expect(
      screen.getByPlaceholderText("What are you looking for?")
    ).toBeInTheDocument();
  });

  test("calls setSearchTerm when typing", async () => {
    const user = userEvent.setup();
  
    const Wrapper = () => {
      const [searchTerm, setSearchTerm] = useState("");
      return (
        <ProductFilters
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          categoryFilter="all"
          setCategoryFilter={jest.fn()}
          categories={["all", "electronics"]}
          sortOrder="none"
          setSortOrder={jest.fn()}
        />
      );
    };
  
    render(<Wrapper />);
  
    const input = screen.getByRole("textbox");
    await user.type(input, "phone");
  
    expect(input).toHaveValue("phone");
  });

  test("renders all category buttons", () => {
    setup();

    expect(screen.getByText("All Items")).toBeInTheDocument();
    expect(screen.getByText("electronics")).toBeInTheDocument();
    expect(screen.getByText("books")).toBeInTheDocument();
  });

  test("calls setCategoryFilter when category clicked", async () => {
    const user = userEvent.setup();
    const setCategoryFilter = jest.fn();

    setup({ setCategoryFilter });

    await user.click(screen.getByText("electronics"));

    expect(setCategoryFilter).toHaveBeenCalledWith("electronics");
  });

  test("renders sort dropdown with selected value", () => {
    setup({ sortOrder: "asc" });

    const select = screen.getByRole("combobox");
    expect(select).toHaveValue("asc");
  });

  test("calls setSortOrder when selection changes", async () => {
    const user = userEvent.setup();
    const setSortOrder = jest.fn();

    setup({ setSortOrder });

    const select = screen.getByRole("combobox");
    await user.selectOptions(select, "desc");

    expect(setSortOrder).toHaveBeenCalledWith("desc");
  });
});
