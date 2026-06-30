import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { profile } from "../config/profile";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (sectionId) => {
    setMobileMenuOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container navbar-inner">
        <a href={`mailto:${profile.email}`} className="nav-email">
          {profile.email}
        </a>

        <div className="nav-links">
          <button 
            onClick={() => handleNavClick("about")} 
          >
            About
          </button>
          <button 
            onClick={() => handleNavClick("projects")} 
          >
            Project
          </button>
          <button 
            onClick={() => handleNavClick("skills")} 
          >
            Skills
          </button>
          <button 
            onClick={() => handleNavClick("certifications")} 
          >
            Certification
          </button>
          <button 
            onClick={() => handleNavClick("contact")} 
          >
            Contact
          </button>
        </div>

        <button 
          className="mobile-menu-btn" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div style={mobileMenuStyles.overlay}>
          <div style={mobileMenuStyles.menuList}>
            <button onClick={() => handleNavClick("about")} style={mobileMenuStyles.link}>About</button>
            <button onClick={() => handleNavClick("projects")} style={mobileMenuStyles.link}>Project</button>
            <button onClick={() => handleNavClick("skills")} style={mobileMenuStyles.link}>Skills</button>
            <button onClick={() => handleNavClick("certifications")} style={mobileMenuStyles.link}>Certification</button>
            <button onClick={() => handleNavClick("contact")} style={mobileMenuStyles.link}>Contact</button>
            <a href={`mailto:${profile.email}`} style={mobileMenuStyles.email}>{profile.email}</a>
          </div>
        </div>
      )}
    </nav>
  );
}

const mobileMenuStyles = {
  overlay: {
    position: "fixed",
    top: "var(--nav-height)",
    left: 0,
    width: "100%",
    backgroundColor: "rgba(30, 30, 36, 0.95)",
    backdropFilter: "blur(24px)",
    borderBottom: "1px solid var(--border-color)",
    zIndex: 99,
  },
  menuList: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "40px 20px",
    gap: "24px",
  },
  link: {
    background: "none",
    border: "none",
    color: "var(--text-secondary)",
    fontFamily: "var(--font-mono)",
    fontSize: "18px",
    textTransform: "uppercase",
    cursor: "pointer",
    padding: "8px",
  },
  email: {
    color: "var(--text-secondary)",
    fontSize: "14px",
    fontFamily: "var(--font-mono)",
    marginTop: "20px",
    borderTop: "1px solid var(--border-color)",
    paddingTop: "20px",
    width: "100%",
    textAlign: "center",
  }
};
