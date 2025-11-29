const IdeaCard = ({ idea, isAdmin, onEdit, onDelete }) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow p-4 flex flex-col gap-2">
      <div className="flex justify-between items-start gap-2">
        <h3 className="font-semibold text-slate-900">{idea.title}</h3>
        <span className="text-[11px] px-2 py-1 rounded-full bg-gradient-to-r from-sky-100 to-indigo-100 text-sky-700 border border-sky-200">
          {idea.type}
        </span>
      </div>
      <p className="text-sm text-slate-600">{idea.description}</p>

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

      {isAdmin && (
        <div className="mt-3 flex gap-2 justify-end">
          <button
            onClick={() => onEdit(idea)}
            className="text-xs px-3 py-1.5 rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(idea.id)}
            className="text-xs px-3 py-1.5 rounded-full bg-gradient-to-r from-rose-500 to-orange-500 text-white hover:from-rose-600 hover:to-orange-600"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default IdeaCard;
