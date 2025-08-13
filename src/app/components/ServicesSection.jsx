export default function ServicesSection() {
  const services = [
    {
      title: "UX / UI Design",
      description: "Je conçois des interfaces web et mobile modernes, épurées et adaptées à vos utilisateurs avec Figma."
    },
    {
      title: "UX / UI Design",
      description: "Analyse du parcours utilisateur, création de wireframes, et tests utilisateurs pour optimiser l'expérience."
    },
    {
      title: "UX / UI Design",
      description: "Tous mes designs sont pensés pour s'adapter à tous les écrans smartphones, tablettes et ordinateurs."
    }
  ];

  return (
    <section id="services" className="bg-[var(--color-secondary)] text-black py-16 px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 font-sans">Mes Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {services.map((s, i) => (
          <div key={i} className="p-8 bg-white rounded-2xl shadow-lg border border-gray-100 flex flex-col items-center hover:shadow-xl transition">
            <span className="text-3xl mb-3">✏️</span>
            <h3 className="font-semibold text-xl mb-2 text-center font-sans">{s.title}</h3>
            <p className="text-[var(--color-darkgray)] text-base text-center font-sans">{s.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
