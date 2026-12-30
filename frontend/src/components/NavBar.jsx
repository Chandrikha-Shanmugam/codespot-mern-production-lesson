import { Link, NavLink } from "react-router";
import { useAuth } from "../context/AuthContext";

function NavBar() {
  const { user, logout } = useAuth();

  return (
    <header>
      <Link to="/" className="brand">Product Manager</Link>
      <nav aria-label="Main">
        <NavLink to="/" end>Products</NavLink>
        {user?.role === "admin" && <NavLink to="/products/new">Add product</NavLink>}
        {user ? (
          <>
            <span>{user.name} ({user.role})</span>
            <button type="button" onClick={logout}>Log out</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Log in</NavLink>
            <NavLink to="/register">Register</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}

export default NavBar;
