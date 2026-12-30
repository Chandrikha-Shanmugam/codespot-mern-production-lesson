import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { expect, test, vi } from "vitest";
import ProtectedRoute from "../components/ProtectedRoute";
import { useAuth } from "../context/AuthContext";

vi.mock("../context/AuthContext", () => ({ useAuth: vi.fn() }));

const open = () => render(
  <MemoryRouter initialEntries={["/secret"]}>
    <Routes>
      <Route path="/login" element={<p>Login page</p>} />
      <Route path="/secret"
        element={<ProtectedRoute role="admin"><p>Secret</p></ProtectedRoute>} />
    </Routes>
  </MemoryRouter>
);

test("sends a guest to the login page", () => {
  useAuth.mockReturnValue({ user: null });
  open();
  expect(screen.getByText("Login page")).toBeTruthy();
});

test("stops an employee", () => {
  useAuth.mockReturnValue({ user: { role: "employee" } });
  open();
  expect(screen.getByRole("alert")).toBeTruthy();
});

test("lets an admin in", () => {
  useAuth.mockReturnValue({ user: { role: "admin" } });
  open();
  expect(screen.getByText("Secret")).toBeTruthy();
});
