export default function ExperienceSection() {
    const experiences = [
        {
            title: "Développement Web",
            date: "Nov 2022 - Juin 2024",
            org: "IFRI",
            logo: "/img/ifri.png",
            duration: "(02 an)"
        },
        {
            title: "Stage Académique",
            date: "Juil 2024 - Août 2024",
            org: "Nextmux",
            logo: "/img/nextmux.png",
            duration: "(03 mois)"
        },
        {
            title: "Formation en UI / UX Designer",
            date: "Oct 2024 - Août 2025",
            org: "eig",
            logo: "/img/eig.png",
            duration: "(09 mois)"
        },
        {
            title: "Stage Académique",
            date: "Sept 2025 - Août 2025",
            org: "Prochaine entreprise",
            logo: "/img/next.png",
            duration: "(03 mois)"
        }
    ];

    return (
        <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
            <h2 className="font-headline text-2xl font-semibold sm:text-3xl text-center mb-12">
                Mon Expérience
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 sm:gap-8">
                {experiences.map((exp, i) => (
                    <div key={i} className="text-center">
                        <div className="relative w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 mx-auto left-2">
                            <div className="z-10 relative w-full h-full bg-white rounded-full border border-gray-300 shadow flex items-center justify-center">
                                <img
                                    src={exp.logo}
                                    alt={exp.org}
                                    className="w-1/2 h-1/2 object-contain"
                                />
                            </div>
                            <div className="absolute inset-0 -translate-x-2 -translate-y-2 bg-blue-500 rounded-full"></div>
                        </div>
                        <h3 className="font-headline text-lg sm:text-xl my-6 sm:mt-10">
                            {exp.title}
                        </h3>
                        <p className="text-sm mt-2 text-gray-600">( {exp.date} )</p>
                        {/* <p className="text-lg font-medium text-black mt-1">{exp.duration}</p> */}
                    </div>
                ))}
            </div>
        </section>
    );
}
