import { useParams, Link } from "react-router-dom";
import "./ProjectDetail.css";

export default function ProjectDetail() {
  const { slug } = useParams();

  // 🔥 Fake database (tu pourras remplacer par un vrai JSON plus tard)
  const projects = {
    "autochat-discord": {
      title: "AutoChat-Discord",
      description:
        "AutoChat est une solution d’automatisation permettant d’envoyer des messages programmés sur Discord 24/7 sans intervention humaine. Idéal pour la gestion de communauté et la communication automatisée.",
      technologies: [
        "React",
        "Node.js",
        "Discord API",
        "Bootstrap",
        "MongoDB",
        "Express"
      ],
      features: [
        "Envoi automatique programmé",
        "Multi-serveurs Discord",
        "Intervalle personnalisable",
        "Fonctionnement 24/7"
      ],
      demo: "https://example.com",
      github: "https://github.com/example/autochat"
    }
  };

  const project = projects[slug];

  if (!project) {
    return (
      <div className="project-page d-flex justify-content-center align-items-center text-white">
        <h2>Projet non trouvé</h2>
      </div>
    );
  }

  return (
    <div className="project-page text-white">
      <div className="container py-5">

        {/* Back */}
        <Link to="/" className="back-link">
          ← Back to Portfolio
        </Link>

        <div className="row align-items-center mt-4">

          {/* LEFT SIDE */}
          <div className="col-lg-6 mb-5 mb-lg-0">
            <h1 className="project-title">{project.title}</h1>

            <p className="project-description">
              {project.description}
            </p>

            {/* Stats */}
            <div className="d-flex gap-3 my-4 flex-wrap">
              <div className="stat-box">
                <strong>{project.technologies.length}</strong>
                <span>Technologies</span>
              </div>

              <div className="stat-box">
                <strong>{project.features.length}</strong>
                <span>Features</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="d-flex gap-3 flex-wrap">
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                Live Demo
              </a>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-secondary"
              >
                GitHub
              </a>
            </div>

            {/* Technologies */}
            <div className="tech-list mt-4">
              {project.technologies.map((tech, index) => (
                <span key={index} className="tech-badge">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE (Mockup placeholder) */}
          <div className="col-lg-6">
            <div className="mockup-box">
              <div className="mockup-placeholder">
                Project Preview
              </div>
            </div>
          </div>
        </div>

        {/* FEATURES SECTION */}
        <div className="row mt-5">
          <div className="col-lg-8">
            <div className="features-box">
              <h4 className="mb-4">Key Features</h4>
              <ul>
                {project.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
