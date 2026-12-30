import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import NavBar from "./components/NavBar";
import Notifications from "./components/Notifications";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import Login from "./pages/Login";
import ProductDetail from "./pages/ProductDetail";
import ProductList from "./pages/ProductList";
import Register from "./pages/Register";

// only downloaded when an admin needs it: a separate chunk
const ProductEditor = lazy(() => import("./pages/ProductEditor"));

const admin = (page) => <ProtectedRoute role="admin">{page}</ProtectedRoute>;

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <NavBar />
        <main>
          <Notifications />
          <Suspense fallback={<p role="status">Loading...</p>}>
            <Routes>
              <Route path="/" element={<ProductList />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/products/new" element={admin(<ProductEditor />)} />
              <Route path="/products/:id" element={<ProductDetail />} />
              <Route path="/products/:id/edit" element={admin(<ProductEditor />)} />
              <Route path="*" element={<p>Page not found.</p>} />
            </Routes>
          </Suspense>
        </main>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
