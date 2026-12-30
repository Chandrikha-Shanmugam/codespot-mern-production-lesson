import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { beforeEach, expect, test, vi } from "vitest";
import ProductList from "../pages/ProductList";
import api from "../services/api";

// no server in this test: we decide what the API answers
vi.mock("../services/api", () => ({
  default: { get: vi.fn() },
  errorMessage: (error, fallback) => fallback
}));

const answer = (products) => ({
  data: { products, pagination: { totalPages: 1 } }
});
const show = () => render(<MemoryRouter><ProductList /></MemoryRouter>);

beforeEach(() => { api.get.mockReset(); });

test("shows loading, then the products", async () => {
  api.get.mockResolvedValue(answer([
    { _id: "1", name: "Webcam", price: 1899, category: { name: "Accessories" } }
  ]));
  show();

  expect(screen.getByRole("status").textContent).toBe("Loading products...");
  expect(await screen.findByText("Webcam")).toBeTruthy();
});

test("shows an empty state", async () => {
  api.get.mockResolvedValue(answer([]));
  show();

  expect(await screen.findByText("No products found.")).toBeTruthy();
});

test("shows an error state", async () => {
  api.get.mockRejectedValue(new Error("offline"));
  show();

  expect((await screen.findByRole("alert")).textContent)
    .toBe("Could not load products");
});
