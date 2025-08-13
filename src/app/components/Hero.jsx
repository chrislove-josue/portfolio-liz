export default function Hero() {
  return (
  <section id="hero" className="bg-[var(--color-secondary)] py-12 px-4">
  <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12">
        <div className="flex-shrink-0 flex flex-col items-center">
          <img
            src="/liz-profile.jpg"
            alt="Liz Aho"
            className="w-56 h-56 object-cover rounded-full border-4 border-[var(--color-accent)] shadow-lg mb-4"
          />
        </div>
        <div className="flex-1">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
            <div>
              <h1 className="font-script mb-2">UI & UX<br/>Designer</h1>
            </div>
            <span className="inline-block bg-[var(--color-accent-light)] text-black font-semibold px-4 py-2 rounded-full text-xl mb-4 md:mb-0">Je m'appelle <span className="font-bold">Liz AHO - GLELE</span></span>
          </div>
          <p className="mb-2 text-[var(--color-darkgray)] text-lg">
            J'aide les marques, startups et entrepreneurs à transformer leurs idées en interfaces digitales claires, modernes et engageantes.<br/>
            Mon objectif est de créer des designs qui captivent, simplifient la navigation et donnent de la valeur à chaque interaction.
          </p>
          <p className="mb-2 text-[var(--color-darkgray)] text-lg">
            Formée à la conception UI/UX, j'ai travaillé sur divers projets allant de la refonte d'applications à la création de sites vitrines modernes.
          </p>
          <div className="flex gap-4 mt-4">
            <a href="#" aria-label="Facebook" className="text-black hover:text-[var(--color-accent)] text-2xl">📘</a>
            <a href="#" aria-label="TikTok" className="text-black hover:text-[var(--color-accent)] text-2xl">🎵</a>
            <a href="#" aria-label="LinkedIn" className="text-black hover:text-[var(--color-accent)] text-2xl">💼</a>
            <a href="#" aria-label="Email" className="text-black hover:text-[var(--color-accent)] text-2xl">✉️</a>
          </div>
        </div>
      </div>
    </section>
  );
}
