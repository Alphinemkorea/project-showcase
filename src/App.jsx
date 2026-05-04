import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import ProjectForm from "./components/ProjectForm";
import ProjectList from "./components/ProjectList";

function App() {
  const [projects, setProjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // LOAD DATA
  useEffect(() => {
    const savedProjects = localStorage.getItem("projects");

    if (savedProjects) {
      setProjects(JSON.parse(savedProjects));
    }
  }, []);

  // SAVE DATA
  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  // ADD PROJECT
  const addProject = (project) => {
    setProjects([...projects, { id: uuidv4(), ...project }]);
  };

  // DELETE PROJECT (if you added step 14)
  const deleteProject = (id) => {
    setProjects(projects.filter((p) => p.id !== id));
  };

  // SEARCH FILTER
  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <Header />

      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <ProjectForm addProject={addProject} />

      <ProjectList
        projects={filteredProjects}
        deleteProject={deleteProject}
      />
    </div>
  );
}

export default App;