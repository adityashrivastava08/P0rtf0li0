import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { profile } from "../config/profile";

export default function Works() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "AI / ML", "Web & Full-Stack"];

  const filteredProjects = activeFilter === "All"
    ? profile.projects
    : profile.projects.filter((project) => {
        const type = project.type.toLowerCase();
        const tags = project.tags.map(t => t.toLowerCase());

        if (activeFilter === "AI / ML") {
          return type.includes("ai") || type.includes("ml") || type.includes("estimator") || tags.includes("machine learning");
        }
        if (activeFilter === "Web & Full-Stack") {
          return type.includes("commerce") || type.includes("web") || type.includes("game") || type.includes("frontend") || (tags.includes("react") && !type.includes("ai"));
        }
        return false;
      });

  return (
    <div className="container works-container">
      {/* Back navigation */}
      <div style={{ marginBottom: "24px" }}>
        <Link to="/" className="project-link" style={{ fontSize: "14px", gap: "8px" }}>
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>

      <div className="works-header">
        <h1 className="section-title" style={{ marginBottom: "8px" }}>Works Archive</h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "16px" }}>
          A compiled index of applications, system automation pipelines, and core intelligence servers.
        </p>
      </div>

      {/* Filter Options */}
      <div className="works-filters">
        {filters.map((filter, idx) => (
          <button
            key={idx}
            className={`works-filter-btn ${activeFilter === filter ? "active" : ""}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Grid of Filtered Projects */}
      <div className="works-grid">
        {filteredProjects.map((project, idx) => (
          <div key={idx} className="project-card glass-card works-card">
            {/* Sliding Key Features Overlay */}
            {project.features && (
              <div className="project-card-features-overlay">
                <h4 className="features-overlay-title">Key Features</h4>
                <ul className="features-overlay-list">
                  {project.features.map((feature, fIdx) => {
                    const [title, desc] = feature.split(": ");
                    return (
                      <li key={fIdx}>
                        <strong>{title}:</strong> {desc}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            <div className="project-card-num">{project.id}</div>
            <div>
              <span className="project-card-type">{project.type}</span>
              <h3 className="project-card-title" style={{ marginTop: "4px" }}>{project.title}</h3>
              <p className="project-card-desc" style={{ fontSize: "14px", marginTop: "8px" }}>
                {project.desc}
              </p>
            </div>
            
            <div style={{ marginTop: "20px" }}>
              <div className="project-tags">
                {project.tags.map((tag, tIdx) => (
                  <span key={tIdx}>{tag}</span>
                ))}
              </div>
              <div className="project-links">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
                    GitHub
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-link">
                    <ExternalLink size={16} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px 0", color: "var(--text-secondary)", fontFamily: "var(--font-mono)" }}>
          No projects found matching the selected filter.
        </div>
      )}
    </div>
  );
}
