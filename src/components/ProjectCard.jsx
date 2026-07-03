function ProjectCard(props) {
  return (
    <div className="card">
      <img src={props.image} alt={props.title} />

      <h3 style={{ color: "#ff4fa3" }}>{props.title}</h3>

      <p>{props.description}</p>

      <p>
        <strong>Technologies:</strong> {props.tech}
      </p>

      <a href={props.link} target="_blank">
        View Project
      </a>
    </div>
  );
}

export default ProjectCard;