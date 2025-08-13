import { useEffect, useState } from "react";

export default function ProjectModal({ project, isOpen, onClose }) {
  const [visible, setVisible] = useState(isOpen);

  useEffect(() => {
    if (isOpen) setVisible(true);
    else {
      const timeout = setTimeout(() => setVisible(false), 300);
      return () => clearTimeout(timeout);
    }
  }, [isOpen]);

  if (!visible) return null;

  return (
    <div
      onClick={onClose}
      className={`fixed inset-0 z-50 flex justify-end transition-opacity duration-300
        ${isOpen ? "opacity-95" : "opacity-0 pointer-events-none"}
      `}
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.1)' }} // Fond semi-transparent clair
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`bg-white text-black p-4 rounded-l-3xl shadow-2xl max-w-2xl w-full h-full overflow-auto
          transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-3 right-4 text-2xl font-bold text-gray-400 hover:text-black"
        >
          ×
        </button>

        <img
          src={project?.image}
          alt={project?.title}
          className="rounded-xl mb-4 w-full h-56 object-contain border border-gray-200 bg-[var(--color-secondary)]"
        />
        <h2 className="text-xl font-bold mb-2 text-center font-sans">{project?.title}</h2>
        <p className="text-base text-[var(--color-darkgray)] mb-4 text-center font-sans">{project?.description}</p>
      </div>
    </div>
  );
}
