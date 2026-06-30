import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, Mail, MapPin } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { profile } from "../config/profile";
import profileImg from "../assets/profile.jpeg";

export default function Home() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  // Futuristic AI Command Center Background logic
  useEffect(() => {
    const container = document.getElementById("bg-canvas-container");
    if (!container) return;

    const canvas = document.createElement("canvas");
    canvas.style.position = "absolute";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";
    canvas.className = "ai-grid-canvas";
    container.innerHTML = "";
    container.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let width = (canvas.width = container.offsetWidth || window.innerWidth);
    let height = (canvas.height = container.offsetHeight || window.innerHeight);

    let mouse = { x: null, y: null, radius: 150 };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY + window.scrollY;
    };
    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    const handleResize = () => {
      width = canvas.width = container.offsetWidth || window.innerWidth;
      height = canvas.height = container.offsetHeight || window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Grid properties
    const fov = 300;
    const linesX = 25;
    const linesZ = 20;
    let time = 0;

    // Floating data nodes
    const nodes = Array.from({ length: 40 }).map(() => ({
      x: (Math.random() - 0.5) * 2000,
      y: (Math.random() - 0.5) * 1000 - 200,
      z: Math.random() * 1000 + 100,
      vz: -(Math.random() * 2 + 1),
      size: Math.random() * 3 + 1
    }));

    const drawGrid = () => {
      ctx.strokeStyle = "rgba(0, 212, 255, 0.05)";
      ctx.lineWidth = 1;

      const cx = width / 2;
      const cy = height / 2 + 100;
      
      const speed = 2;
      const zSpacing = 100;
      const xSpacing = 150;
      const offsetZ = (time * speed) % zSpacing;

      ctx.beginPath();
      // Draw horizontal lines (moving forward)
      for (let i = 1; i < linesZ; i++) {
        const z = i * zSpacing - offsetZ;
        if (z < 10) continue; // Don't draw too close to camera
        const scale = fov / z;
        const y = cy + 200 * scale;
        
        const x1 = cx - (linesX * xSpacing / 2) * scale;
        const x2 = cx + (linesX * xSpacing / 2) * scale;
        
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
      }
      
      // Draw vertical lines (radiating)
      for (let i = -linesX/2; i <= linesX/2; i++) {
        const x = i * xSpacing;
        
        // Far point
        const zFar = linesZ * zSpacing;
        const scaleFar = fov / zFar;
        const xFar = cx + x * scaleFar;
        const yFar = cy + 200 * scaleFar;

        // Near point
        const zNear = 10;
        const scaleNear = fov / zNear;
        const xNear = cx + x * scaleNear;
        const yNear = cy + 200 * scaleNear;

        ctx.moveTo(xNear, yNear);
        ctx.lineTo(xFar, yFar);
      }
      ctx.stroke();
    };

    const drawNodes = () => {
      const cx = width / 2;
      const cy = height / 2;
      
      nodes.forEach(node => {
        node.z += node.vz;
        if (node.z < 10) {
          node.z = 1000;
          node.x = (Math.random() - 0.5) * 2000;
          node.y = (Math.random() - 0.5) * 1000 - 200;
        }

        const scale = fov / node.z;
        const px = cx + node.x * scale;
        const py = cy + node.y * scale;
        const r = node.size * scale;

        if (px > 0 && px < width && py > 0 && py < height) {
          // Interactive mouse repel
          if (mouse.x && mouse.y) {
            const dx = px - mouse.x;
            const dy = py - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < mouse.radius) {
              const force = (mouse.radius - dist) / mouse.radius;
              node.x += (dx / scale) * force * 0.1;
              node.y += (dy / scale) * force * 0.1;
            }
          }

          ctx.fillStyle = "rgba(124, 58, 237, 0.6)";
          ctx.beginPath();
          ctx.arc(px, py, r, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      time++;
      drawGrid();
      drawNodes();

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Horizontal scrolling translation logic
  useEffect(() => {
    const handleScrollTranslation = () => {
      if (window.innerWidth <= 900) return;
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const viewportHeight = window.innerHeight;

      const scrolled = window.scrollY - sectionTop;
      const maxScroll = sectionHeight - viewportHeight;

      if (scrolled >= 0 && scrolled <= maxScroll) {
        const percentage = scrolled / maxScroll;
        const trackWidth = track.scrollWidth;
        const maxTranslate = Math.max(0, trackWidth - window.innerWidth + 80);
        track.style.transform = `translateX(-${percentage * maxTranslate}px)`;
      } else if (scrolled < 0) {
        track.style.transform = `translateX(0px)`;
      } else {
        const trackWidth = track.scrollWidth;
        const maxTranslate = Math.max(0, trackWidth - window.innerWidth + 80);
        track.style.transform = `translateX(-${maxTranslate}px)`;
      }
    };

    window.addEventListener("scroll", handleScrollTranslation);
    window.addEventListener("resize", handleScrollTranslation);

    return () => {
      window.removeEventListener("scroll", handleScrollTranslation);
      window.removeEventListener("resize", handleScrollTranslation);
    };
  }, []);

  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <section className="hero-section" id="hero">
        {/* Ambient Glowing Orbs */}
        <div className="ambient-orb orb-1"></div>
        <div className="ambient-orb orb-2"></div>
        <div className="ambient-orb orb-3"></div>

        {/* Scrolling Code Streams */}
        <div className="code-stream-container">
          <div className="code-stream code-1">
            {`function integrateAI(data) {\n  const model = new NeuralNet();\n  model.train(data, { epochs: 100 });\n  return model.predict();\n}\n\n// Optimization loop\nwhile (loss > 0.01) {\n  backpropagate();\n  updateWeights();\n}`}
          </div>
          <div className="code-stream code-2">
            {`SELECT id, embedding FROM vectors\nWHERE cosine_distance(embedding, target) < 0.1\nORDER BY distance ASC\nLIMIT 10;\n\n// Connection established...`}
          </div>
          <div className="code-stream code-3">
            {`export const Stream = () => {\n  const { data } = useSuspenseQuery(query);\n  return <Canvas><Environment preset="city"/>...</Canvas>\n}`}
          </div>
        </div>

        {/* Floating Holographic Panels */}
        <div className="hologram-panel panel-2">
          <div style={{ color: 'var(--text-secondary)', fontSize: '10px', fontFamily: 'var(--font-mono)' }}>NET.TRAFFIC //</div>
          <div style={{ height: '30px', display: 'flex', alignItems: 'flex-end', gap: '4px', marginTop: '8px' }}>
            {[40, 70, 45, 90, 60, 85, 30].map((h, i) => (
              <div key={i} style={{ width: '8px', height: `${h}%`, background: 'var(--accent-cyan)', opacity: 0.6 + (Math.random() * 0.4) }}></div>
            ))}
          </div>
          <div className="line" style={{ animationDelay: '-1s' }}></div>
        </div>

        {/* Floating Tech Icons */}
        <div className="floating-tech-icon tech-icon-1">
          <LucideIcons.Code2 size={24} />
        </div>
        <div className="floating-tech-icon tech-icon-2">
          <LucideIcons.Database size={20} />
        </div>
        <div className="floating-tech-icon tech-icon-3">
          <LucideIcons.Cpu size={28} />
        </div>

        <div className="container hero-grid-layout">
          <div className="hero-content">
            <p className="hero-tagline">Welcome to my space</p>
            <h1 className="hero-title">
              Hello! I'm <br />
              <span>{profile.name}</span>
            </h1>
            <h2 className="hero-subtitle">{profile.title}</h2>
            <p className="hero-desc">
              I develop scalable, responsive, and high-performance full-stack web applications while integrating AI and automation technologies to solve real-world problems.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn-primary">
                View My Projects <ArrowRight size={16} />
              </a>
              <a href="#about" className="btn-primary">
                About Me
              </a>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <div className="hero-image-border">
              <img src={profileImg} alt={profile.name} className="hero-profile-img" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. About Section */}
      <section className="about-section" id="about">
        <div className="container">
          <h2 className="section-title"> About Me</h2>
          <div className="about-content-wrapper">
            <div className="about-text">
              {profile.about.paragraphs.map((para, idx) => (
                <p key={idx} className={idx === 0 ? "about-highlight" : ""}>
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Experience Timeline Section */}
      <section className="experience-section" id="experience">
        <div className="container">
          <h2 className="section-title"> Career Timeline</h2>
          <div className="timeline">
            {profile.experience.map((item, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <div className="timeline-header">
                    <div>
                      <h3 className="timeline-role">{item.role}</h3>
                      <span className="timeline-company">{item.company}</span>
                    </div>
                    <span className="timeline-date">{item.year}</span>
                  </div>
                  <ul className="timeline-bullets">
                    {item.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Projects Sticky Horizontal Scroll Section */}
      <section className="projects-scroll-section" ref={sectionRef} id="projects">
        <div className="projects-sticky-container">
          <div className="container projects-section-header">
            <h2 className="section-title"> Project</h2>
          </div>
          <div className="projects-viewport">
            <div className="projects-track" ref={trackRef}>
              {profile.projects.map((project, idx) => (
                <div key={idx} className="project-card glass-card">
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
                    <h3 className="project-card-title">{project.title}</h3>
                    <p className="project-card-desc">{project.desc}</p>
                  </div>
                  <div>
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
              
              {/* CTA Card leading to Works list page */}
              <div className="projects-cta-card glass-card">
                <h3>Looking for more?</h3>
                <p>I have built various small scripts, utilities, and applications throughout my journey.</p>
                <Link to="/myworks" className="btn-primary">
                  View All Works <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Tech Stack Section */}
      <section className="tech-section" id="skills">
        <div className="container">
          <h2 className="section-title"> Skill Set</h2>
          <div className="tech-grid">
            {profile.skills.map((categoryObj, idx) => (
              <div key={idx}>
                <h3 className="tech-category-title">
                  <span>//</span> {categoryObj.category}
                </h3>
                <div className="tech-items">
                  {categoryObj.items.map((item, itemIdx) => {
                    const IconComponent = LucideIcons[item.iconName] || LucideIcons.Code;
                    return (
                      <div key={itemIdx} className="tech-item">
                        <IconComponent className="tech-item-icon" />
                        <span className="tech-item-name">{item.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Certifications Section */}
      <section className="certifications-section" id="certifications">
        <div className="container">
          <h2 className="section-title"> Certifications</h2>
          <div className="cert-grid">
            {profile.certifications.map((cert, idx) => (
              <div key={idx} className="glass-card cert-card">
                <div className="cert-content">
                  <div className="cert-icon">
                    <LucideIcons.Award size={32} />
                  </div>
                  <div>
                    <h3 className="cert-title">{cert.title}</h3>
                    <p className="cert-issuer">{cert.issuer} • {cert.year}</p>
                  </div>
                </div>
                {cert.link !== "#" && (
                  <a href={cert.link} target="_blank" rel="noopener noreferrer" className="cert-link">
                    View Certificate <ExternalLink size={14} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Contact Section & Footer */}
      <section className="contact-section" id="contact">
        <div className="container">
          <h2 className="section-title">06. Get In Touch</h2>
          
          <div className="contact-grid-simple">
            <div className="contact-detail-item glass-card">
              <div className="contact-detail-icon">
                <LucideIcons.MessageCircle size={24} />
              </div>
              <div className="contact-detail-info">
                <h4>WhatsApp</h4>
                <p>
                  <a href={`https://wa.me/91${profile.phone}`} target="_blank" rel="noopener noreferrer">
                    +91 {profile.phone}
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-detail-item glass-card">
              <div className="contact-detail-icon">
                <Mail size={24} />
              </div>
              <div className="contact-detail-info">
                <h4>Direct Email</h4>
                <p>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </p>
              </div>
            </div>
            
            <div className="contact-detail-item glass-card">
              <div className="contact-detail-icon">
                <MapPin size={24} />
              </div>
              <div className="contact-detail-info">
                <h4>Location</h4>
                <p>{profile.location}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer container">
        <p>Designed and Developed by {profile.name} </p>
      </footer>
    </div>
  );
}
