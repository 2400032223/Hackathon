import { useEffect, useState } from "react";
import { initialIdeas } from "../data/ideas";
import { loadIdeas, saveIdeas } from "../utils/storage";
import IdeaCard from "../components/IdeaCard";

const Home = () => {
  const [ideas, setIdeas] = useState([]);
  const [selectedBudget, setSelectedBudget] = useState("All");

  useEffect(() => {
    const stored = loadIdeas();
    if (!stored || stored.length === 0) {
      saveIdeas(initialIdeas);
      setIdeas(initialIdeas);
    } else {
      setIdeas(stored);
    }
  }, []);

  const budgets = ["All", "Low Budget", "Medium Budget", "Premium"];

  const filtered =
    selectedBudget === "All"
      ? ideas
      : ideas.filter((i) => i.type === selectedBudget);

  return (
    <main>
      {/* Hero */}
      <section className="app-gradient text-white">
        <div className="container py-10 md:py-14 flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1 space-y-4">
            <p className="text-[11px] tracking-[0.25em] uppercase text-white/80">
              PROPERTY VALUE • INDIA
            </p>
            <h1 className="text-3xl md:text-4xl font-bold leading-tight">
              Upgrade your{" "}
              <span className="underline decoration-amber-300 decoration-4">
                middle-class home
              </span>{" "}
              like a premium apartment.
            </h1>
            <p className="text-sm md:text-base text-white/90">
              Get curated, cost-effective ideas to improve your flat or
              independent house. Admins add ideas, users pick upgrades based on
              budget and area.
            </p>
            <div className="flex flex-wrap gap-2 text-[11px]">
              <span className="px-3 py-1 rounded-full bg-white/15 border border-white/30 backdrop-blur">
                Tailored to Indian homes
              </span>
              <span className="px-3 py-1 rounded-full bg-white/15 border border-white/30 backdrop-blur">
                Budget wise suggestions
              </span>
              <span className="px-3 py-1 rounded-full bg-white/15 border border-white/30 backdrop-blur">
                Easy to apply upgrades
              </span>
            </div>
          </div>

          <div className="flex-1">
            <div className="bg-white/95 text-slate-900 rounded-3xl p-5 shadow-xl space-y-3">
              <h2 className="text-sm font-semibold text-slate-800">
                Quick “First Impression” Checklist
              </h2>
              <ul className="text-xs space-y-2 text-slate-600">
                <li>✅ Repaint main door with rich walnut or teak shade</li>
                <li>✅ Use warm LED bulbs in hall instead of cool white</li>
                <li>✅ Declutter balcony, add 4–5 plants + fairy lights</li>
                <li>✅ Match curtains in living + dining for uniform look</li>
              </ul>
              <p className="text-[11px] text-slate-500">
                Explore detailed ideas below by budget and home area.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Idea list preview */}
      <section className="container py-8 space-y-4">
        <div className="flex flex-col md:flex-row justify-between gap-3 md:items-end">
          <div>
            <h2 className="text-xl font-semibold text-slate-800">
              Curated Home Upgrade Ideas
            </h2>
            <p className="text-xs text-slate-500">
              Filter by budget to see what’s realistic for your home.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-[11px]">
            {budgets.map((b) => (
              <button
                key={b}
                onClick={() => setSelectedBudget(b)}
                className={`px-3 py-1.5 rounded-full border transition ${
                  selectedBudget === b
                    ? "bg-sky-600 text-white border-sky-600 shadow-sm"
                    : "border-slate-300 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="text-sm text-slate-500">
            No ideas yet. Login as admin and add some upgrades!
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.slice(0, 6).map((idea) => (
              <IdeaCard key={idea.id} idea={idea} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default Home;
