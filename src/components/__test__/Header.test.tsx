import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Header from "../Header";
import * as reactRedux from "react-redux";
import { getWishList } from "../../store/slices/wishListSlice";
import { getCurrentTab } from "../../store/slices/activeTabSlice";

jest.mock("react-redux", () => ({
  ...jest.requireActual("react-redux"),
  useDispatch: jest.fn(),
  useSelector: jest.fn(),
}));

jest.mock("../../store/slices/wishListSlice", () => ({
  getWishList: jest.fn(),
}));

jest.mock("../../store/slices/activeTabSlice", () => ({
  getCurrentTab: jest.fn(),
  setCurrentTab: jest.fn((tab: string) => ({
    type: "activeTab/setCurrentTab",
    payload: tab,
  })),
}));

const mockUseDispatch = reactRedux.useDispatch as jest.MockedFunction<
  typeof reactRedux.useDispatch
>;

const mockUseSelector = reactRedux.useSelector as jest.MockedFunction<
  typeof reactRedux.useSelector
>;

describe("Header", () => {
  const mockDispatch = jest.fn();

  beforeEach(() => {
    mockUseDispatch.mockReturnValue(mockDispatch);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  const mockSelectors = (wishList: any[], activeTab: string) => {
    mockUseSelector.mockImplementation((selector) => {
      if (selector === getWishList) return wishList;
      if (selector === getCurrentTab) return activeTab;
      return undefined;
    });
  };

  test("renders title", () => {
    mockSelectors([], "all");
    render(<Header />);

    expect(screen.getByText("Demo Shop")).toBeInTheDocument();
  });

  test("shows wishlist count", () => {
    mockSelectors(["1", "2"], "all");
    render(<Header />);

    expect(screen.getByText("Wishlist (2)")).toBeInTheDocument();
  });

  test("dispatches setCurrentTab on Wishlist click", async () => {
    const user = userEvent.setup();
    mockSelectors([], "all");

    render(<Header />);
    await user.click(screen.getByText(/Wishlist/i));

    expect(mockDispatch).toHaveBeenCalledWith(
      expect.objectContaining({ payload: "favorites" })
    );
  });
});
