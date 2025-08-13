export default function SkillsSection() {
  const skills = [
    { title: "Recherche Utilisateur", icon: "👥" },
    { title: "Design Thinking", icon: "🧠" },
    { title: "Conception d’Expérience", icon: "😊" },
  ];

  return (
    <section className="bg-[var(--color-secondary)] py-16 px-4 text-black">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 font-sans">Mes points forts</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {skills.map((skill, i) => (
          <div key={i} className="text-center p-8 bg-white rounded-2xl shadow-lg border border-gray-100 flex flex-col items-center">
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[var(--color-accent-light)] text-4xl mb-4">{skill.icon}</div>
            <p className="font-semibold text-lg font-sans">{skill.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
