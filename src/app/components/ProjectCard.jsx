export default function ProjectCard({ project, onClick }) {
  return (
    <div
      className="bg-white text-black p-0 rounded-[24px] shadow-[0_2px_16px_0_rgba(0,0,0,0.07)] hover:shadow-[0_4px_24px_0_rgba(0,0,0,0.12)] cursor-pointer flex flex-col items-center border border-gray-200 transition duration-200 overflow-hidden min-h-[370px]"
      onClick={() => onClick(project)}
      style={{ boxShadow: '0 2px 16px 0 rgba(0,0,0,0.07)' }}
    >
      <div className="w-full h-[240px] flex items-center justify-center bg-[#f2f2f2]">
        <img src={project.image} alt={project.title} className="object-contain max-h-[220px] w-auto" />
      </div>
      <div className="w-full flex-1 flex flex-col justify-center items-center px-6 py-4">
        <h3 className="font-sans font-bold text-xl text-center mb-1 mt-2" style={{letterSpacing: '0.01em'}}>{project.title}</h3>
       {/* <p className="text-base text-[#555] text-center font-sans mb-1">{project.category}</p> */}
      </div>
    </div>
  );
}