import { useEffect, useState, useRef } from "react";

export default function StatsSection() {
  const stats = [
    { number: 2, label: "Années d'expériences", prefix: "+" },
    { number: 10, label: "Projets achevés", prefix: "+" },
    { number: 2, label: "Clients", prefix: "+" },
  ];

  const [counts, setCounts] = useState(stats.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false); // Pour n'animer qu'une fois
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.3 } // déclenche quand 30% visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    const duration = 1500;
    const frameDuration = 30;
    const totalFrames = Math.round(duration / frameDuration);

    let frame = 0;

    const counter = setInterval(() => {
      frame++;

      setCounts((oldCounts) =>
        oldCounts.map((_, i) => {
          const progress = Math.min(frame / totalFrames, 1);
          return Math.floor(progress * stats[i].number);
        })
      );

      if (frame === totalFrames) clearInterval(counter);
    }, frameDuration);

    return () => clearInterval(counter);
  }, [hasAnimated]);

  return (
    <div
      ref={sectionRef}
      className="bg-gray-50 py-16 pt-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Une expérience enrichissante
          </h2>
          <p className="mt-3 text-xl text-gray-500 sm:mt-4">
            Quelques chiffres représentatifs de mon parcours professionnel.
          </p>
        </div>

        {/* Stat Cards */}
        <div className="mt-16">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center"
              >
                <span className="text-5xl font-extrabold text-gray-700">
                  {stat.prefix}
                  {counts[index]}
                </span>
                <span className="mt-2 text-lg font-medium text-gray-500">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
