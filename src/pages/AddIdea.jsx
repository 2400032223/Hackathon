import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { loadIdeas, saveIdeas } from "../utils/storage";

const AddIdea = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    type: "Low Budget",
    area: "",
    cost: "",
    impact: "Medium",
  });

  const [error, setError] = useState("");

  // 🔐 Prevent non-admin access
  useEffect(() => {
    if (!user) {
      navigate("/login");
    } else if (user.role !== "admin") {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const validate = () => {
    if (!form.title || !form.description || !form.area || !form.cost)
      return "All fields are required";
    if (form.description.length < 20)
      return "Description must be at least 20 characters";
    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = validate();
    if (msg) {
      setError(msg);
      return;
    }

    const ideas = loadIdeas();
    const newIdea = {
      ...form,
      id: ideas.length ? ideas[ideas.length - 1].id + 1 : 1,
    };

    const updated = [...ideas, newIdea];
    saveIdeas(updated);

    navigate("/dashboard");
  };

  // If user somehow bypasses redirect, show restrictions
  if (user?.role !== "admin") {
    return (
      <div className="container py-10 text-center">
        <h2 className="text-xl font-semibold text-slate-800">
          Access Restricted
        </h2>
        <p className="text-sm text-slate-500">
          Only admins are allowed to add home upgrade ideas.
        </p>
      </div>
    );
  }

  return (
    <div className="container py-6 max-w-2xl">
      <h2 className="text-xl font-semibold text-slate-800 mb-1">
        Add New Home Upgrade Idea
      </h2>
      <p className="text-xs text-slate-500 mb-4">
        As admin, share curated ideas to help middle-class owners make their
        homes more attractive and valuable.
      </p>

      {error && (
        <div className="mb-3 text-xs text-rose-600 bg-rose-50 border border-rose-200 px-3 py-2 rounded-2xl">
          {error}
        </div>
      )}

      <form className="space-y-3 text-sm" onSubmit={handleSubmit}>
        <div>
          <label className="block text-xs text-slate-600 mb-1">Title</label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            className="w-full rounded-2xl border border-slate-300 px-3 py-2"
            placeholder="Eg. Simple false ceiling for living room"
          />
        </div>

        <div>
          <label className="block text-xs text-slate-600 mb-1">
            Description
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={4}
            className="w-full rounded-2xl border border-slate-300 px-3 py-2"
            placeholder="Explain how this idea improves the look, feel or value of the house..."
          />
        </div>

        <div className="grid md:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs text-slate-600 mb-1">
              Budget Type
            </label>
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              className="w-full rounded-2xl border border-slate-300 px-3 py-2"
            >
              <option>Low Budget</option>
              <option>Medium Budget</option>
              <option>Premium</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-slate-600 mb-1">Area</label>
            <input
              name="area"
              value={form.area}
              onChange={handleChange}
              className="w-full rounded-2xl border border-slate-300 px-3 py-2"
              placeholder="Living room, Kitchen..."
            />
          </div>

          <div>
            <label className="block text-xs text-slate-600 mb-1">
              Impact
            </label>
            <select
              name="impact"
              value={form.impact}
              onChange={handleChange}
              className="w-full rounded-2xl border border-slate-300 px-3 py-2"
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs text-slate-600 mb-1">Cost</label>
          <input
            name="cost"
            value={form.cost}
            onChange={handleChange}
            className="w-full rounded-2xl border border-slate-300 px-3 py-2"
            placeholder="Eg. ₹10,000 – ₹15,000"
          />
        </div>

        <button
          type="submit"
          className="mt-2 inline-flex items-center justify-center px-4 py-2 rounded-2xl bg-gradient-to-r from-emerald-500 via-sky-500 to-indigo-500 text-white text-sm font-medium hover:from-emerald-600 hover:to-indigo-600"
        >
          Save Idea
        </button>
      </form>
    </div>
  );
};

export default AddIdea;
