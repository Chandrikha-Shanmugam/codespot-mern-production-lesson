import { renderHook, waitFor } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import useProducts from "../hooks/useProducts";
import api from "../services/api";

vi.mock("../services/api", () => ({
  default: { get: vi.fn() },
  errorMessage: (error, fallback) => fallback
}));

test("asks the API for the chosen search and page", async () => {
  api.get.mockResolvedValue(
    { data: { products: [], pagination: { totalPages: 3 } } });

  const { result } = renderHook(() => useProducts("mouse", 2));

  await waitFor(() => expect(result.current.loading).toBe(false));
  expect(result.current.pages).toBe(3);
  expect(api.get).toHaveBeenCalledWith("/products",
    { params: { search: "mouse", page: 2, limit: 5 } });
});
