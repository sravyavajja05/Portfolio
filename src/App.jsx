import React, { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  Braces,
  BriefcaseBusiness,
  CalendarDays,
  Code2,
  ExternalLink,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  ScanLine,
  Send,
  Sparkles,
  Terminal,
  Video,
  WandSparkles,
  X,
} from "lucide-react";
import {
  achievements,
  certifications,
  education,
  experience,
  navigation,
  personal,
  projects,
  skillGroups,
} from "./data";

const skillMarks = {
  Python: ["Py", "python"],
  JavaScript: ["JS", "javascript"],
  SQL: ["SQ", "database"],
  HTML5: ["H5", "html"],
  CSS3: ["C3", "css"],
  "React.js": ["Re", "react"],
  "Node.js": ["No", "node"],
  "Express.js": ["Ex", "express"],
  MongoDB: ["Mg", "mongo"],
  Git: ["Gi", "git"],
  GitHub: ["GH", "github"],
  "VS Code": ["VS", "vscode"],
  Antigravity: ["An", "antigravity"],
  Claude: ["Cl", "claude"],
  "GitHub Copilot": ["Co", "copilot"],
  Cursor: ["Cu", "cursor"],
};

const projectIcons = [Video, WandSparkles, ScanLine, Sparkles, Layers3];

function ResumeLink({ className = "", children }) {
  return (
    <a
      className={className}
      href={personal.resume}
      download="Vajja-Lakshmi-Sravya-Resume.pdf"
    >
      {children}
    </a>
  );
}

function SocialLinks({ labeled = false }) {
  return (
    <div className={`social-links${labeled ? " social-links-labeled" : ""}`}>
      <a
        href={personal.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile"
      >
        <Github size={18} />
        {labeled && <span>GitHub</span>}
      </a>
      <a
        href={personal.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn profile"
      >
        <Linkedin size={18} />
        {labeled && <span>LinkedIn</span>}
      </a>
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.1, 0.35] },
    );

    navigation.forEach(([, id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
          <span className="brand-name">{personal.name}</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav
          className={`main-nav${menuOpen ? " main-nav-open" : ""}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {navigation.map(([label, id]) => (
            <a
              className={activeSection === id ? "nav-link nav-link-active" : "nav-link"}
              href={`#${id}`}
              key={id}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <ResumeLink className="nav-resume">Resume <ArrowDown size={14} /></ResumeLink>
        </nav>
      </div>
    </header>
  );
}

function HeroArtwork() {
  return (
    <div className="hero-artwork" role="img" aria-label="Illustration of a developer workspace and code editor">
      <div className="art-glow" />
      <div className="art-orbit art-orbit-one" />
      <div className="art-orbit art-orbit-two" />
      <div className="art-float art-float-code"><Code2 size={21} /></div>
      <div className="art-float art-float-braces"><Braces size={22} /></div>
      <div className="art-float art-float-terminal"><Terminal size={20} /></div>
      <div className="art-window">
        <div className="art-window-bar">
          <span /><span /><span />
          <div className="art-window-title">sravya.dev / portfolio</div>
        </div>
        <div className="art-window-content">
          <div className="art-code-tag">&lt;developer&gt;</div>
          <div className="art-code-line art-code-long" />
          <div className="art-code-line art-code-medium" />
          <div className="art-code-line art-code-short" />
          <div className="art-code-gap" />
          <div className="art-code-function"><span>const</span> build = <span>() =&gt;</span> &#123;</div>
          <div className="art-code-line art-code-medium" />
          <div className="art-code-line art-code-long" />
          <div className="art-code-function art-code-close">&#125;</div>
          <div className="art-code-tag art-code-end">&lt;/developer&gt;</div>
          <div className="art-status"><i /> Ready to create</div>
        </div>
      </div>
      <div className="art-caption">
        <span className="art-caption-icon"><Sparkles size={16} /></span>
        <span><strong>Curiosity meets code</strong><small>Learning by building</small></span>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero page-width" id="home">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-line" /> Hello, I am</p>
        <h1>Vajja Lakshmi <span>Sravya</span></h1>
        <p className="hero-role">{personal.title}</p>
        <p className="hero-intro">
          I enjoy building responsive web applications, exploring new technologies,
          and developing practical solutions to real-world problems.
        </p>
        <div className="hero-actions">
          <ResumeLink className="button button-primary">Download Resume <ArrowDown size={16} /></ResumeLink>
          <a className="button button-secondary" href="#projects">View My Projects <ArrowRight size={16} /></a>
        </div>
        <div className="hero-socials"><SocialLinks /></div>
      </div>
      <HeroArtwork />
    </section>
  );
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading${centered ? " section-heading-centered" : ""}`}>
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function About() {
  const highlights = [
    { value: `${projects.length}`, label: "Projects", icon: <Code2 size={19} /> },
    { value: `${skillGroups.length - 1}`, label: "Skill categories", icon: <Layers3 size={19} /> },
    { value: `${education.length}`, label: "Education", icon: <GraduationCap size={19} /> },
  ];

  return (
    <>
      <section className="section about-section" id="about">
        <div className="page-width">
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title="About Me" />
          <div className="about-layout">
            <div className="about-copy">
              <p>{personal.summary}</p>
              <a className="text-link" href="#experience">More about my experience <ArrowRight size={16} /></a>
            </div>
            <div className="highlight-grid">
              {highlights.map((item) => (
                <article className="highlight-card" key={item.label}>
                  <span className="highlight-icon">{item.icon}</span>
                  <strong>{item.value}</strong>
                  <p>{item.label}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Education />
    </>
  );
}

function Education() {
  return (
    <section className="section education-section" id="education">
      <div className="page-width">
        <SectionHeading eyebrow="MY JOURNEY" title="Education" description="The experiences and learning that shaped my path." />
        <ol className="education-timeline">
          {education.map((item, index) => (
            <li className="timeline-item" key={item.degree}>
              <span className={`timeline-dot${index === 0 ? " timeline-dot-current" : ""}`} />
              <article className="timeline-card">
                <span className="timeline-years">{item.years}</span>
                <div className="timeline-card-heading">
                  <h3>{item.degree}</h3>
                  <strong>{item.result}</strong>
                </div>
                <p>{item.institution}</p>
                <span className="timeline-location"><MapPin size={14} />{item.place}</span>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Skills() {
  const categories = skillGroups.filter((group) => group.title !== "Core Skills");
  return (
    <section className="section skills-section" id="skills">
      <div className="page-width">
        <SectionHeading eyebrow="WHAT I WORK WITH" title="Skills & technologies" description="The technologies and tools I use to bring ideas to life." />
        <div className="skill-category-grid">
          {categories.map((group, index) => (
            <article className="skill-category-card" key={group.title}>
              <h3>{group.title}</h3>
              <ul className="skill-tiles">
                {group.skills.map((skill) => {
                  const [mark, tone] = skillMarks[skill] || [skill.slice(0, 2), "default"];
                  return (
                    <li key={skill}>
                      <span className={`skill-mark skill-mark-${tone}`}>{mark}</span>
                      <span>{skill}</span>
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>
        <div className="core-skills">
          <span>Core skills</span>
          {skillGroups.find((group) => group.title === "Core Skills")?.skills.map((skill) => (
            <span className="core-skill-chip" key={skill}>{skill}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="page-width">
        <SectionHeading eyebrow="WHERE I HAVE GROWN" title="Experience" description="Learning, collaborating, and contributing to real products." />
        <article className="experience-card">
          <div className="experience-card-accent"><BriefcaseBusiness size={26} /></div>
          <div className="experience-card-content">
            <div className="experience-heading">
              <div>
                <h3>{experience.role}</h3>
                <p>{experience.company}</p>
              </div>
              <span className="experience-period"><CalendarDays size={15} />{experience.period}</span>
            </div>
            <p className="experience-product">{experience.summary}</p>
            <ul className="responsibility-list">
              {experience.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
            </ul>
            <span className="experience-location"><MapPin size={14} />{experience.location}</span>
          </div>
        </article>
      </div>
    </section>
  );
}

function Projects() {
  const [showAll, setShowAll] = useState(false);
  const displayedProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <section className="section projects-section" id="projects">
      <div className="page-width">
        <SectionHeading eyebrow="A FEW THINGS I HAVE BUILT" title="Featured projects" description="A selection of ideas turned into practical applications." />
        <div className="project-grid">
          {displayedProjects.map((project, index) => {
            const ProjectIcon = projectIcons[index % projectIcons.length];
            return (
              <article className="project-card" key={project.name}>
                <div className={`project-cover project-cover-${index + 1}`}>
                  <div className="project-cover-orbit" />
                  <div className="project-window">
                    <div className="project-window-top"><i /><i /><i /><span>{project.technologies[0]}</span></div>
                    <div className="project-window-content">
                      <span className="project-window-icon"><ProjectIcon size={34} strokeWidth={1.7} /></span>
                      <div className="project-window-lines"><i /><i /><i /></div>
                    </div>
                  </div>
                  <span className="project-cover-index">0{index + 1}</span>
                </div>
                <div className="project-card-content">
                  <h3>{project.name}</h3>
                  <ul className="project-description-list">
                    {project.description.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                  <ul className="technology-list" aria-label={`${project.name} technologies`}>
                    {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                  <div className="project-card-actions">
                    {project.github && (
                      <a className="button button-project" href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github size={15} /> GitHub <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        {projects.length > 3 && (
          <div className="project-more">
            <button className="button button-secondary" type="button" onClick={() => setShowAll((shown) => !shown)}>
              {showAll ? "Show fewer projects" : "View all projects"}
              <ArrowRight className={showAll ? "arrow-rotated" : ""} size={16} />
            </button>
          </div>
        )}
        <GitHubShowcase />
      </div>
    </section>
  );
}

function GitHubShowcase() {
  const [profile, setProfile] = useState(null);
  const [repositories, setRepositories] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function loadGithubData() {
      try {
        const headers = { Accept: "application/vnd.github+json" };
        const [profileResponse, repositoriesResponse] = await Promise.all([
          fetch("https://api.github.com/users/sravyavajja05", { headers, signal: controller.signal }),
          fetch("https://api.github.com/users/sravyavajja05/repos?per_page=100&sort=updated", { headers, signal: controller.signal }),
        ]);
        if (!profileResponse.ok || !repositoriesResponse.ok) {
          throw new Error("GitHub's public profile data is temporarily unavailable.");
        }
        const [profileData, repositoryData] = await Promise.all([
          profileResponse.json(),
          repositoriesResponse.json(),
        ]);
        setProfile(profileData);
        setRepositories(repositoryData.filter((repo) => !repo.fork).slice(0, 3));
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setError(requestError.message || "GitHub data could not be loaded.");
        }
      }
    }

    loadGithubData();
    return () => controller.abort();
  }, []);

  return (
    <div className="github-showcase">
      <div className="github-showcase-heading">
        <div><p className="section-eyebrow">OPEN SOURCE & MORE</p><h3>On GitHub</h3></div>
        <a className="text-link" href={personal.github} target="_blank" rel="noopener noreferrer">Visit my profile <ArrowUpRight size={16} /></a>
      </div>
      {profile ? (
        <div className="github-stats">
          <article><strong>{profile.public_repos}</strong><span>Public repositories</span></article>
          <article><strong>{profile.followers}</strong><span>Followers</span></article>
          <article><strong>{profile.following}</strong><span>Following</span></article>
        </div>
      ) : (
        <p className={`github-status${error ? " github-status-error" : ""}`} role="status">{error || "Loading live GitHub profile details…"}</p>
      )}
      {repositories.length > 0 && (
        <div className="github-repositories">
          {repositories.map((repository) => (
            <a className="github-repository" href={repository.html_url} target="_blank" rel="noopener noreferrer" key={repository.id}>
              <span className="repository-icon"><Github size={17} /></span>
              <span className="repository-copy"><strong>{repository.name}</strong><small>{repository.description || repository.language || "Public repository"}</small></span>
              <span className="repository-language">{repository.language || "Code"}</span>
              <ExternalLink size={15} />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function Certifications() {
  return (
    <section className="section recognition-section" id="certifications">
      <div className="page-width">
        <SectionHeading eyebrow="MILESTONES & LEARNING" title="Certifications & achievements" description="A few meaningful moments from my learning and university journey." />
        <div className="recognition-layout">
          <div className="recognition-column">
            <h3 className="subsection-title"><Award size={18} /> Certifications</h3>
            <div className="certification-grid">
              {certifications.map((certification, index) => (
                <article className="certification-card" key={certification.issuer}>
                  <span className={`certification-mark certification-mark-${index % 4}`}><Award size={19} /></span>
                  <span><strong>{certification.issuer}</strong><small>{certification.name}</small></span>
                </article>
              ))}
            </div>
          </div>
          <div className="recognition-column">
            <h3 className="subsection-title"><Sparkles size={18} /> Achievements</h3>
            <div className="achievement-grid">
              {achievements.map((achievement, index) => (
                <article className="achievement-card" key={achievement.title}>
                  <span className={`achievement-number achievement-number-${index}`}>0{index + 1}</span>
                  <div><h4>{achievement.title}</h4><p>{achievement.detail}</p></div>
                </article>
              ))}
            </div>
            <p className="languages-line"><strong>Languages</strong><span>English</span><span>Telugu</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [draftLink, setDraftLink] = useState("");
  const [draftReady, setDraftReady] = useState(false);

  function prepareEmail(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const value = (key) => String(formData.get(key) || "").trim();
    const name = value("name");
    const email = value("email");
    const subject = value("subject");
    const message = value("message");
    const body = `Hi Sravya,\n\n${message}\n\n${name}\n${email}`;
    setDraftLink(`mailto:${personal.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    setDraftReady(true);
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="page-width">
        <SectionHeading eyebrow="LET'S TALK" title="Have a project in mind?" description="I'm always happy to connect about opportunities, projects, or technology." centered />
        <div className="contact-card">
          <div className="contact-details">
            <h3>Get in touch</h3>
            <a href={`mailto:${personal.email}`}><span className="contact-icon"><Mail size={18} /></span><span><small>Email</small><strong>{personal.email}</strong></span><ArrowUpRight size={15} /></a>
            <a href="tel:+919347644029"><span className="contact-icon"><Phone size={18} /></span><span><small>Phone</small><strong>{personal.phone}</strong></span><ArrowUpRight size={15} /></a>
            <div className="contact-location"><span className="contact-icon"><MapPin size={18} /></span><span><small>Location</small><strong>{personal.location}</strong></span></div>
            <SocialLinks labeled />
          </div>
          <form className="contact-form" onSubmit={prepareEmail}>
            <h3>Send me a message</h3>
            <label>Name<input name="name" autoComplete="name" placeholder="Your name" required maxLength={100} /></label>
            <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} /></label>
            <label>Subject<input name="subject" placeholder="What would you like to discuss?" required maxLength={150} /></label>
            <label>Message<textarea name="message" rows="4" placeholder="Write your message…" required minLength={10} maxLength={3000} /></label>
            <button className="button button-primary" type="submit">Prepare email draft <Send size={15} /></button>
            {draftReady && <p className="form-status" role="status">Your draft is ready; it has not been sent. <a href={draftLink}>Open it in your email app.</a></p>}
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-top">
        <div className="footer-brand"><a className="brand-name" href="#home">{personal.name}</a><p>{personal.title}</p></div>
        <nav className="footer-nav" aria-label="Footer navigation">
          {navigation.map(([label, id]) => <a href={`#${id}`} key={id}>{label}</a>)}
        </nav>
        <SocialLinks />
      </div>
      <div className="page-width footer-bottom"><span>© {new Date().getFullYear()} {personal.name}. Made with care.</span><a href="#home">Back to top <ArrowUpRight size={14} /></a></div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
