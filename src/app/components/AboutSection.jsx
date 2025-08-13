export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-16 px-4">
      <div className="flex flex-col md:flex-row items-center gap-10 max-w-6xl mx-auto">
        <img
          src="/liz-profile.jpg"
          alt="Liz Aho"
          className="w-56 h-56 object-cover rounded-full border-4 border-[var(--color-accent)] shadow-lg mb-4 md:mb-0"
        />
        <div className="flex-1 flex flex-col justify-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3 font-sans">
            Je m’appelle <span className="text-[var(--color-accent)]">Liz AHO - GLELE</span>
          </h2>
          <p className="mb-2 text-[var(--color-darkgray)] text-lg font-sans">
            J’aide les marques, startups et entrepreneurs à transformer leurs idées en interfaces digitales modernes, claires et engageantes.
          </p>
          <p className="text-[var(--color-darkgray)] text-lg font-sans">
            Mon objectif est de créer des designs captivants, qui simplifient la navigation et donnent de la valeur à chaque interaction.
          </p>
        </div>
      </div>
    </section>
  );
}
