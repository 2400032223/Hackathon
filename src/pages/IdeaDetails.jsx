import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { loadIdeas } from "../utils/storage";
import { initialIdeas } from "../data/ideas";

const IdeaDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [idea, setIdea] = useState(null);
  const [imgSrc, setImgSrc] = useState("");

  useEffect(() => {
    const saved = loadIdeas();
    const all = saved && saved.length ? saved : initialIdeas;
    const found = all.find((i) => String(i.id) === String(id));

    if (!found) {
      setIdea(null);
      return;
    }

    setIdea(found);

    try {
      const resolved = new URL(`../assets/${found.image}`, import.meta.url).href;
      setImgSrc(resolved);
    } catch (err) {
      setImgSrc("");
    }
  }, [id]);

  if (!idea) {
    return (
      <div className="container py-10">
        <div className="bg-white rounded-2xl border p-6 text-center">
          <p className="text-slate-600">Idea not found.</p>
          <button
            onClick={() => navigate(-1)}
            className="mt-4 px-4 py-2 rounded-2xl bg-sky-600 text-white"
          >
            Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8 max-w-4xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 text-sm text-slate-600 px-4 py-1 rounded-full border border-slate-200 hover:bg-slate-100"
      >
        ← Back
      </button>

      <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow">
        <img
          src={imgSrc}
          alt={idea.title}
          className="w-full h-80 object-cover"
        />
        <div className="p-6 space-y-3">
          <h1 className="text-2xl font-bold text-slate-900">{idea.title}</h1>

          <div className="flex items-center gap-2 mt-2 flex-wrap">
            <span className="text-xs px-2 py-1 rounded-full bg-sky-100 text-sky-700">
              {idea.type}
            </span>
            <span className="text-xs px-2 py-1 rounded-full bg-slate-100">
              Area: {idea.area}
            </span>
            <span className="text-xs px-2 py-1 rounded-full bg-emerald-100">
              Cost: {idea.cost}
            </span>
            <span className="text-xs px-2 py-1 rounded-full bg-amber-100">
              Impact: {idea.impact}
            </span>
          </div>

          <p className="text-sm text-slate-700">{idea.description}</p>

          <div className="mt-5 flex gap-3">
            <button
              className="px-4 py-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-sky-500 text-white text-sm"
              onClick={() => alert("Idea saved to plan!")}
            >
              Save to my plan
            </button>

            <button
              className="px-4 py-2 rounded-2xl border border-slate-300 text-sm"
              onClick={() => window.open(imgSrc, "_blank")}
            >
              View full image
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdeaDetails;
