import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import IdeaCard from "../components/IdeaCard";
import { loadIdeas, saveIdeas } from "../utils/storage";
import axios from "axios";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [ideas, setIdeas] = useState([]);
  const [selectedIdea, setSelectedIdea] = useState(null);
  const [marketTip, setMarketTip] = useState("");
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  useEffect(() => {
    setIdeas(loadIdeas());
  }, []);

  const isAdmin = user?.role === "admin";

  const handleDelete = (id) => {
    if (!isAdmin) return;
    const updated = ideas.filter((i) => i.id !== id);
    setIdeas(updated);
    saveIdeas(updated);
  };

  const handleEdit = (idea) => {
    if (!isAdmin) return;
    setSelectedIdea(idea);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    const updated = ideas.map((i) =>
      i.id === selectedIdea.id ? selectedIdea : i
    );
    setIdeas(updated);
    saveIdeas(updated);
    setSelectedIdea(null);
  };

  const fetchMarketTip = async () => {
    setMarketTip("Loading market tip...");
    setApiError("");
    try {
      const res = await axios.get(
        "https://jsonplaceholder.typicode.com/posts/2"
      );
      setMarketTip(
        `Sample property trend (API demo): ${res.data.title}`
      );
    } catch (err) {
      setMarketTip("");
      setApiError("Could not fetch tip. Check internet connection.");
    }
  };

  if (!user) return null;

  return (
    <div className="container py-6 space-y-5">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-3">
        <div>
          <h2 className="text-xl font-semibold text-slate-800">
            Upgrade Ideas Dashboard
          </h2>
          <p className="text-xs text-slate-500">
            {isAdmin
              ? "As admin, you can edit and delete ideas."
              : "You can view ideas added by admin to plan your upgrades."}
          </p>
        </div>
        <button
          onClick={fetchMarketTip}
          className="self-start inline-flex items-center justify-center px-3 py-2 text-xs font-medium rounded-2xl bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500 text-white hover:from-indigo-600 hover:to-emerald-600"
        >
          Fetch Market Tip (API)
        </button>
      </div>

      {marketTip && (
        <div className="text-xs bg-emerald-50 border border-emerald-200 text-emerald-700 px-3 py-2 rounded-2xl">
          {marketTip}
        </div>
      )}
      {apiError && (
        <div className="text-xs bg-rose-50 border border-rose-200 text-rose-700 px-3 py-2 rounded-2xl">
          {apiError}
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ideas.length === 0 ? (
          <p className="text-sm text-slate-500">
            No ideas found. Ask admin to add some from the Add Idea page.
          </p>
        ) : (
          ideas.map((idea) => (
            <IdeaCard
              key={idea.id}
              idea={idea}
              isAdmin={isAdmin}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>

      {/* Edit popup */}
      {selectedIdea && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-40">
          <form
            onSubmit={handleUpdate}
            className="w-full max-w-lg bg-white rounded-3xl shadow-xl p-5 space-y-3 text-sm"
          >
            <h3 className="text-base font-semibold text-slate-800 mb-1">
              Edit Idea
            </h3>
            <div>
              <label className="block text-xs text-slate-600 mb-1">
                Title
              </label>
              <input
                className="w-full rounded-2xl border border-slate-300 px-3 py-2"
                value={selectedIdea.title}
                onChange={(e) =>
                  setSelectedIdea((prev) => ({
                    ...prev,
                    title: e.target.value,
                  }))
                }
              />
            </div>
            <div>
              <label className="block text-xs text-slate-600 mb-1">
                Description
              </label>
              <textarea
                className="w-full rounded-2xl border border-slate-300 px-3 py-2"
                rows={3}
                value={selectedIdea.description}
                onChange={(e) =>
                  setSelectedIdea((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
              />
            </div>
            <div className="flex gap-2">
              <div className="flex-1">
                <label className="block text-xs text-slate-600 mb-1">
                  Area
                </label>
                <input
                  className="w-full rounded-2xl border border-slate-300 px-3 py-2"
                  value={selectedIdea.area}
                  onChange={(e) =>
                    setSelectedIdea((prev) => ({
                      ...prev,
                      area: e.target.value,
                    }))
                  }
                />
              </div>
              <div className="flex-1">
                <label className="block text-xs text-slate-600 mb-1">
                  Cost
                </label>
                <input
                  className="w-full rounded-2xl border border-slate-300 px-3 py-2"
                  value={selectedIdea.cost}
                  onChange={(e) =>
                    setSelectedIdea((prev) => ({
                      ...prev,
                      cost: e.target.value,
                    }))
                  }
                />
              </div>
            </div>
            <div className="flex gap-2">
              <div className="flex-1">
                <label className="block text-xs text-slate-600 mb-1">
                  Budget Type
                </label>
                <input
                  className="w-full rounded-2xl border border-slate-300 px-3 py-2"
                  value={selectedIdea.type}
                  onChange={(e) =>
                    setSelectedIdea((prev) => ({
                      ...prev,
                      type: e.target.value,
                    }))
                  }
                />
              </div>
              <div className="flex-1">
                <label className="block text-xs text-slate-600 mb-1">
                  Impact
                </label>
                <input
                  className="w-full rounded-2xl border border-slate-300 px-3 py-2"
                  value={selectedIdea.impact}
                  onChange={(e) =>
                    setSelectedIdea((prev) => ({
                      ...prev,
                      impact: e.target.value,
                    }))
                  }
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedIdea(null)}
                className="px-3 py-1.5 text-xs rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-3 py-1.5 text-xs rounded-full bg-sky-600 text-white hover:bg-sky-700"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
