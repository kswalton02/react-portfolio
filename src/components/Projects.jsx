import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "Weather App",
    description: "Five-day weather forecast built with Vue and Chart.js.",
    tech: "Vue, JavaScript, Chart.js",
    image: "/images/weather.png",
    link: "https://kswalton02.github.io/weather-app/"
  },
  {
    title: "Final Project",
    description: "Responsive Meal Plan site developed for WEB115.",
    tech: "HTML, CSS, JavaScript",
    image: "/images/finalProject.png",
    link: "https://wcet.waketech.edu/kswalton/WEB115/FinalProject/finalProject.html"
  },
  {
    title: "WordPress Website",
    description: "Responsive WordPress site developed for WEB250.",
    tech: "WordPress, HTML, CSS",
    image: "/images/wordpress.png",
    link: "https://wcet.waketech.edu/kswalton/WEB250/wordpress/"
  }
];

function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>

      {projects.map((project, index) => (
        <ProjectCard
          key={index}
          title={project.title}
          description={project.description}
          tech={project.tech}
          image={project.image}
          link={project.link}
        />
      ))}
    </section>
  );
}

export default Projects;