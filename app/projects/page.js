
export default function Projects() {
  const projects = [
    {
      title: "Restaurant Website",
      description: "A responsive restaurant website built with HTML, CSS and Bootstrap.",
      image: "/images/project1.jpg",
    },
    {
      title: "Online Store",
      description: "An online shopping website with a clean and modern design.",
      image: "/images/project2.jpg",
    },
    {
      title: "Portfolio Website",
      description: "A personal portfolio website built using Next.js.",
      image: "/images/project3.jpg",
    },
  ];

  return (
    <main className="page-container">
      <h1>My Projects</h1>
      <p className="page-subtitle">Some of the projects I have worked on</p>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <img src={project.image} alt={project.title} />
            <div className="project-info">
              <h2>{project.title}</h2>
              <p>{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
