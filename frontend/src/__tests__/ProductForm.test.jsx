import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import ProductForm from "../components/ProductForm";

const categories = [{ _id: "c1", name: "Accessories" }];

describe("ProductForm", () => {
  test("shows a message and does not save an empty form", async () => {
    const onSave = vi.fn();
    render(<ProductForm categories={categories} onSave={onSave} />);

    await userEvent.click(screen.getByRole("button", { name: "Save product" }));

    expect(screen.getByRole("alert").textContent).toBe("Enter a product name");
    expect(onSave).not.toHaveBeenCalled();
  });

  test("sends the typed values", async () => {
    const onSave = vi.fn().mockResolvedValue();
    render(<ProductForm categories={categories} onSave={onSave} />);
    const user = userEvent.setup();

    await user.type(screen.getByLabelText("Name"), "Mouse");
    await user.type(screen.getByLabelText("Price"), "799");
    await user.selectOptions(screen.getByLabelText("Category"), "c1");
    await user.click(screen.getByRole("button", { name: "Save product" }));

    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({ name: "Mouse", price: 799, category: "c1" }),
      null);
  });
});
