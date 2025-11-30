import { Link } from "react-router-dom";

const IdeaCard = ({ idea, isAdmin, onEdit, onDelete }) => {
  // Load image from /assets folder using Vite dynamic URL
  let imageSrc = "";
  try {
    imageSrc = new URL(`../assets/${idea.image}`, import.meta.url).href;
  } catch (err) {
    imageSrc = "";
  }

  return (
    <Link to={`/idea/${idea.id}`} className="block hover:no-underline">
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-shadow p-4 flex flex-col gap-2 cursor-pointer">

        {/* IMAGE BLOCK */}
        <div className="h-40 rounded-2xl bg-slate-100 mb-3 overflow-hidden">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={idea.title}
              className="w-full h-full object-cover transform transition-transform duration-300 hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">
              No image
            </div>
          )}
        </div>

        {/* TITLE + TYPE */}
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-semibold text-slate-900">{idea.title}</h3>
          <span className="text-[11px] px-2 py-1 rounded-full bg-sky-100 text-sky-700">
            {idea.type}
          </span>
        </div>

        {/* DESCRIPTION */}
        <p className="text-sm text-slate-600">{idea.description}</p>

        {/* TAGS */}
        <div className="flex flex-wrap gap-2 text-[11px] mt-1">
          <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">
            Area: {idea.area}
          </span>
          <span className="px-2 py-1 rounded-full bg-emerald-100 text-emerald-700">
            Cost: {idea.cost}
          </span>
          <span className="px-2 py-1 rounded-full bg-amber-100 text-amber-700">
            Impact: {idea.impact}
          </span>
        </div>

        {/* ADMIN ACTION BUTTONS */}
        {isAdmin && (
          <div className="mt-3 flex gap-2 justify-end">
            <button
              onClick={(e) => {
                e.preventDefault();
                onEdit(idea);
              }}
              className="text-xs px-3 py-1.5 rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100"
            >
              Edit
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                onDelete(idea.id);
              }}
              className="text-xs px-3 py-1.5 rounded-full bg-gradient-to-r from-rose-500 to-orange-500 text-white hover:from-rose-600 hover:to-orange-600"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </Link>
  );
};

export default IdeaCard;
