import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { expect, test, vi } from "vitest";
import ProductDetail from "../pages/ProductDetail";
import api from "../services/api";

vi.mock("../services/api", () => ({
  default: { get: vi.fn() },
  errorMessage: (error, fallback) => fallback
}));
vi.mock("../context/AuthContext", () => ({ useAuth: () => ({ user: null }) }));

// found in production: a category had been removed from the database
test("shows a product whose category no longer exists", async () => {
  api.get.mockResolvedValue({ data: { product:
    { _id: "1", name: "Old Scanner", price: 2499, category: null,
      createdBy: { name: "Admin" } } } });
  render(<MemoryRouter><ProductDetail /></MemoryRouter>);

  expect(await screen.findByText(/No category/)).toBeTruthy();
});
