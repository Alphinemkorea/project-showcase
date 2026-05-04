function ProjectCard({ project, deleteProject }) {
    return (
        <div className="card">
            {/* Neon glowing title */}
            <h3 className="card-title">{project.title}</h3>

            {/* Description */}
            <p className="card-description">{project.description}</p>

            {/* Action button */}
            <button
                className="delete-btn"
                onClick={() => deleteProject(project.id)}
            >
                Delete
            </button>
        </div>
    );
}

export default ProjectCard;