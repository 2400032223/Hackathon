import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const { user, login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  // If already logged in → redirect to dashboard
  useEffect(() => {
    if (user) navigate("/dashboard");
  }, [user, navigate]);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(form.email, form.password);
    if (!success) return setError("Invalid Credentials");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white border rounded-3xl shadow-md p-6 space-y-4">

        <h2 className="text-xl font-semibold text-slate-800 text-center">
          Login to Account
        </h2>

        {error && (
          <div className="text-xs text-red-600 bg-red-50 border border-red-300 px-3 py-2 rounded-xl">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3 text-sm">
          <div>
            <label className="block text-xs mb-1">Email</label>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border rounded-xl px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-xs mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="w-full border rounded-xl px-3 py-2"
            />
          </div>

          <button
            className="w-full bg-sky-600 text-white py-2 rounded-2xl font-medium text-sm"
            type="submit"
          >
            Login
          </button>
        </form>

        <p className="text-xs text-center text-slate-600">
          Don’t have an account?{" "}
          <Link className="text-sky-600 font-medium" to="/register">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
