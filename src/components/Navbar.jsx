import { Link, NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navClasses = ({ isActive }) =>
    `px-3 py-1 rounded-full text-sm font-medium ${
      isActive
        ? "bg-sky-600 text-white"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  return (
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-slate-200">
      <nav className="container flex items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl app-gradient text-white font-bold shadow">
            HU
          </span>
          <span className="font-semibold text-slate-800">
            Home Upgrade Ideas
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-2">
          <NavLink to="/" className={navClasses}>
            Home
          </NavLink>
          <NavLink to="/dashboard" className={navClasses}>
            Ideas
          </NavLink>
          <NavLink to="/add-idea" className={navClasses}>
            Add Idea
          </NavLink>
          <NavLink to="/profile" className={navClasses}>
            Profile
          </NavLink>
        </div>

        <div className="flex items-center gap-2">
          {!user ? (
            <>
              <Link
                to="/login"
                className="px-3 py-1 text-sm font-medium rounded-full border border-sky-500 text-sky-700 hover:bg-sky-50"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-3 py-1 text-sm font-medium rounded-full bg-sky-600 text-white hover:bg-sky-700"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <span className="hidden sm:inline text-sm text-slate-600">
                Hi, <span className="font-semibold">{user.name || "User"}</span>
              </span>
              <button
                onClick={handleLogout}
                className="px-3 py-1 text-sm font-medium rounded-full bg-rose-500 text-white hover:bg-rose-600"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;