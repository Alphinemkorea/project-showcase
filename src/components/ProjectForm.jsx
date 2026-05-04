import { useState } from "react";

function ProjectForm({ addProject }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    // submit form
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title || !description) return;

        addProject({ title, description });

        setTitle("");
        setDescription("");
    };

    return (
        <form className="form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Project title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <input
                type="text"
                placeholder="Project description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <button type="submit">Add Project</button>
        </form>
    );
}

export default ProjectForm;