import { Link, NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const navClasses = ({ isActive }) =>
    `px-3 py-1.5 rounded-full text-xs md:text-sm font-medium transition ${
      isActive
        ? "bg-sky-600 text-white shadow"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-slate-200">
      <nav className="container flex items-center justify-between py-3 gap-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl app-gradient text-white font-bold shadow-md">
            HU
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-slate-800">
              Home Upgrade Hub
            </p>
            <p className="text-[11px] text-slate-500">
              For Indian middle-class homes
            </p>
          </div>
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
                className="px-3 py-1.5 text-xs md:text-sm rounded-full border border-sky-500 text-sky-700 hover:bg-sky-50"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-3 py-1.5 text-xs md:text-sm rounded-full bg-sky-600 text-white hover:bg-sky-700"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <span className="hidden sm:inline text-xs text-slate-600">
                Hi,{" "}
                <span className="font-semibold">{user.name || "User"}</span>
              </span>
              <button
                onClick={handleLogout}
                className="px-3 py-1.5 text-xs md:text-sm rounded-full bg-rose-500 text-white hover:bg-rose-600"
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
