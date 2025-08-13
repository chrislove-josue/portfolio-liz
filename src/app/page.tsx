'use client';
import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import ExperienceSection from "./components/ExperienceSection";
import SkillsSection from "./components/SkillsSection";
import CategoryFilter from "./components/CategoryFilter";
import ProjectCard from "./components/ProjectCard";
import ProjectModal from "./components/ProjectModal";
import ContactForm from "./components/ContactForm";
import StatsSection from "./components/StatsSection";

import { projects as allProjects } from "./data/projects";

export default function Page() {
  const [filter, setFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    filter === "all"
      ? allProjects
      : allProjects.filter((p) => p.category === filter);

  return (
    <>
      <Navbar />
      <Hero />
      {/* Section stats */}
      <StatsSection />
      {/* <AboutSection /> */}
      <ServicesSection />
      <ExperienceSection />
      <SkillsSection />

      <section id="projects" className="py-16 px-4 bg-[var(--color-secondary)] min-h-screen">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center font-sans">Mes Réalisations</h2>
        <p className="text-center text-[var(--color-darkgray)] mb-6">Découvrez mon univers créatif à travers mon portfolio et laissez vous inspirer par mes réalisations</p>
        <CategoryFilter selected={filter} onSelect={setFilter} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={setSelectedProject}
            />
          ))}
        </div>
        <ProjectModal
          project={selectedProject}
          isOpen={selectedProject !== null}
          onClose={() => setSelectedProject(null)}
        />
      </section>

      <section id="contact" className="py-16 px-6 bg-white text-black">
        <h2 className="text-3xl font-semibold mb-6 text-center">Contact</h2>
        <ContactForm />
      </section>

      {/* Footer doré */}
     <footer className="bg-[var(--color-accent-light)] text-black text-center py-5 mt-8 font-sans text-lg tracking-wide p-2">
 Copyright October 2025, Designed by  <a
    href="mailto:lizahoglele08@gmail.com"
    className="hover:text-[var(--color-linkblue)] transition"
    target="_blank"
    rel="noopener noreferrer"
  >
   Liz AHO–GLELE and
  </a>  
    <span> Implemented by{" "} </span>
  <a
    href="mailto:sounesatchougo@gmail.com"
    className="hover:text-[var(--color-linkblue)] transition"
    target="_blank"
    rel="noopener noreferrer"
  >
    Chrislove Nestor Josué
  </a>
</footer>

    </>
  );
}
