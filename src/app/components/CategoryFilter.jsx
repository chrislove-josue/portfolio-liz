export default function CategoryFilter({ selected, onSelect }) {
  const categories = ["all", "UX/UI", "App Design", "Design graphics"];

  // Pour un affichage plus lisible, tu peux transformer "all" en "Tous"
  const labelMap = {
    all: "Tous",
    "UX/UI": "UX/UI",
    "App Design": "App Design",
    "Design graphics": "Design graphique",
  };

  return (
    <div className="flex flex-wrap justify-center gap-4 mb-4">
      {categories.map((cat) => (
        <button
          key={cat}
          className={`px-6 py-2 rounded-full font-medium border-2 transition text-lg ${
            selected === cat
              ? "bg-[var(--color-linkblue)] text-white border-[var(--color-linkblue)] shadow"
              : "bg-white text-black border-gray-200 hover:bg-[var(--color-accent-light)]"
          }`}
          onClick={() => onSelect(cat)}
        >
          {labelMap[cat]}
        </button>
      ))}
    </div>
  );
}
