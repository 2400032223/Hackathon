import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    gender: "",
    phone: "",
    place: "",
    address: "",
    role: "user",
  });

  const [error, setError] = useState("");

  // Redirect if already logged in
  useEffect(() => {
    if (user) navigate("/dashboard");
  }, [user, navigate]);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const validate = () => {
    if (
      !form.name ||
      !form.email ||
      !form.password ||
      !form.gender ||
      !form.phone ||
      !form.place ||
      !form.address
    )
      return "All fields are required";

    if (form.password.length < 6)
      return "Password must be at least 6 characters";

    if (form.phone.length !== 10)
      return "Phone number must be 10 digits";

    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = validate();
    if (msg) return setError(msg);

    localStorage.setItem("registeredUser", JSON.stringify(form));
    localStorage.setItem("user", JSON.stringify(form));
    setUser(form);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-lg w-full bg-white border rounded-3xl shadow-md p-6 space-y-4">

        <h2 className="text-xl font-semibold text-center text-slate-800">
          Create Account
        </h2>

        {error && (
          <div className="text-xs text-red-600 bg-red-50 border border-red-300 px-3 py-2 rounded-xl">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3 text-sm">

          <div>
            <label className="block text-xs text-slate-600 mb-1">Full Name</label>
            <input
              name="name"
              className="w-full border rounded-xl px-3 py-2"
              placeholder="Enter full name"
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-xs text-slate-600 mb-1">Email Address</label>
            <input
              name="email"
              className="w-full border rounded-xl px-3 py-2"
              placeholder="Enter email"
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-xs text-slate-600 mb-1">Password</label>
            <input
              type="password"
              name="password"
              className="w-full border rounded-xl px-3 py-2"
              placeholder="Enter password"
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-xs text-slate-600 mb-1">Gender</label>
            <select
              name="gender"
              className="w-full border rounded-xl px-3 py-2"
              onChange={handleChange}
            >
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-slate-600 mb-1">Phone Number</label>
            <input
              name="phone"
              className="w-full border rounded-xl px-3 py-2"
              placeholder="10 digit number"
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-xs text-slate-600 mb-1">City / Town</label>
            <input
              name="place"
              className="w-full border rounded-xl px-3 py-2"
              placeholder="Enter place"
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-xs text-slate-600 mb-1">Full Address</label>
            <textarea
              name="address"
              rows="3"
              className="w-full border rounded-xl px-3 py-2"
              placeholder="Enter address"
              onChange={handleChange}
            ></textarea>
          </div>

          <div>
            <label className="block text-xs text-slate-600 mb-1">Role</label>
            <select
              name="role"
              className="w-full border rounded-xl px-3 py-2"
              onChange={handleChange}
            >
              <option value="user">User</option>
              <option value="admin">Admin (Demo)</option>
            </select>
          </div>

          <button className="w-full bg-gradient-to-r from-sky-600 to-emerald-500 text-white py-2 rounded-2xl font-medium text-sm">
            Register
          </button>
        </form>

        <p className="text-xs text-center text-slate-600">
          Already have an account?{" "}
          <Link className="text-sky-600 font-medium" to="/login">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
