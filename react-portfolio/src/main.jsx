import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const skills = [
  ["☁", "Cloud Platforms", "AWS · Microsoft Azure", 88],
  ["▦", "Containers", "Docker · Kubernetes · Helm", 86],
  ["⌘", "Infrastructure as Code", "Terraform · Ansible", 84],
  ["⟳", "CI/CD & GitOps", "Jenkins · GitHub Actions · Harness · Argo CD", 87],
  ["◉", "Monitoring", "Prometheus · Grafana · CloudWatch", 78],
  ["⌁", "Scripting & OS", "Linux · Bash · Python · Git", 82],
];

const projects = [
  {
    n: "01 / CLOUD",
    art: "cloud",
    title: "AWS Cloud Infrastructure & EKS Deployment",
    desc: "Infrastructure automation with Terraform and containerized application deployment to Amazon EKS using Kubernetes and Helm.",
    tags: ["AWS", "Terraform", "EKS", "Helm"],
  },
  {
    n: "02 / DELIVERY",
    art: "pipeline",
    title: "Automated CI/CD Pipeline",
    desc: "Pipeline workflow using Jenkins and GitHub Actions to automate build, validation, container image creation and deployment stages.",
    tags: ["Jenkins", "GitHub Actions", "Docker", "CI/CD"],
  },
  {
    n: "03 / SECURITY",
    art: "security",
    title: "DevSecOps Pipeline",
    desc: "Integrating code quality and container security checks into delivery workflows with tools such as SonarQube and Trivy.",
    tags: ["SonarQube", "Trivy", "Docker", "DevSecOps"],
  },
];

function Tags({ items }) {
  return (
    <div className="tag-row">
      {items.map((x) => (
        <span key={x}>{x}</span>
      ))}
    </div>
  );
}

// Separate component for project artwork
function ProjectVisual({ art }) {
  let visual;
  let caption;

  if (art === "cloud") {
    visual = <div className="cloud-shape">☁</div>;
    caption = "AWS · TERRAFORM · EKS";
  } else if (art === "pipeline") {
    visual = (
      <div className="pipeline">
        <i /><i /><i /><i /><i />
      </div>
    );
    caption = "BUILD · TEST · DEPLOY";
  } else {
    visual = <div className="shield">◇</div>;
    caption = "SHIFT LEFT SECURITY";
  }

  return (
    <>
      {visual}
      <div className="art-caption">{caption}</div>
    </>
  );
}

function Header() {
  const [open, setOpen] = React.useState(false);

  return (
    <header className="nav-wrap">
      <nav className="nav container">
        <a className="brand" href="#home">
          <span className="brand-mark">VK</span>
          <span>Vishwajeet<span className="accent">.</span></span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <div className={`nav-links ${open ? "open" : ""}`}>
          {["About", "Skills", "Experience", "Projects", "Contact"].map((x) => (
            <a
              key={x}
              href={`#${x.toLowerCase()}`}
              onClick={() => setOpen(false)}
            >
              {x}
            </a>
          ))}

          <a
            href="#contact"
            className="nav-cta"
            onClick={() => setOpen(false)}
          >
            Let's connect <span>↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero container" id="home">
      <div className="hero-copy">
        <div className="eyebrow">
          <span className="pulse"></span>
          OPEN TO DEVOPS / CLOUD OPPORTUNITIES
        </div>

        <p className="hello">Hello, I'm</p>

        <h1>
          Vishwajeet <span className="gradient-text">Kumar</span>
        </h1>

        <h2>
          DevOps Engineer <span className="muted">|</span> Cloud & Automation
        </h2>

        <p className="hero-text">
          I build reliable cloud infrastructure, automate delivery pipelines,
          and help teams ship applications with confidence.
        </p>

        <Tags items={["AWS", "Azure", "Kubernetes", "Terraform", "CI/CD"]} />

        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">
            Explore my work <span>↘</span>
          </a>
          <a className="btn btn-ghost" href="mailto:vishwajeetkumar706514@gmail.com">
            Contact me
          </a>
        </div>

        <div className="socials">
          <a
            href="https://www.linkedin.com/in/vishwajeet-kumar-devops/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
          <a
            href="https://github.com/vishwajeet937"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
          <a href="mailto:vishwajeetkumar706514@gmail.com">Email ↗</a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="orbit orbit-a"></div>
        <div className="orbit orbit-b"></div>

        <div className="terminal">
          <div className="terminal-top">
            <div className="dots"><i /><i /><i /></div>
            <span>deployment.yaml</span>
            <span>•••</span>
          </div>

          <div className="terminal-body">
            <p><b className="line-no">01</b><span className="code-purple">apiVersion:</span> apps/v1</p>
            <p><b className="line-no">02</b><span className="code-purple">kind:</span> Deployment</p>
            <p><b className="line-no">03</b><span className="code-purple">metadata:</span></p>
            <p><b className="line-no">04</b>&nbsp;&nbsp;<span className="code-blue">name:</span> resilient-app</p>
            <p><b className="line-no">05</b><span className="code-purple">spec:</span></p>
            <p><b className="line-no">06</b>&nbsp;&nbsp;<span className="code-blue">replicas:</span> <span className="code-green">3</span></p>
            <p><b className="line-no">07</b>&nbsp;&nbsp;<span className="code-blue">strategy:</span> RollingUpdate</p>
            <p><b className="line-no">08</b><span className="code-green"># automate • deploy • monitor</span></p>

            <div className="terminal-status">
              <span className="pulse"></span>
              pipeline_status: <strong>SUCCESS</strong>
            </div>
          </div>
        </div>

        <div className="float-card float-aws">
          <span className="float-icon">☁</span>
          <div><b>Cloud</b><small>AWS · Azure</small></div>
        </div>

        <div className="float-card float-k8s">
          <span className="float-icon">⎈</span>
          <div><b>Orchestration</b><small>Kubernetes</small></div>
        </div>

        <div className="hero-glow"></div>
      </div>

      <div className="hero-bottom">
        <span>SCROLL TO EXPLORE</span>
        <span className="scroll-line"></span>
        <span>01 / 05</span>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section container" id="about">
      <div className="section-kicker">01 — ABOUT ME</div>

      <div className="section-heading">
        <h2>
          Turning infrastructure<br />
          <span className="gradient-text">into an advantage.</span>
        </h2>
        <p>Practical engineering. Thoughtful automation. Reliable delivery.</p>
      </div>

      <div className="about-grid">
        <div className="about-card">
          <div className="big-number">4.5<span>+</span></div>
          <h3>Years of experience</h3>
          <p>
            Working across cloud, automation, containerization and deployment
            workflows.
          </p>
        </div>

        <div className="about-copy">
          <p className="lead">
            I'm a DevOps Engineer focused on building and maintaining
            cloud-native environments and dependable CI/CD workflows.
          </p>
          <p>
            My work spans infrastructure provisioning with Terraform,
            containerization with Docker, Kubernetes deployments, pipeline
            automation, monitoring and production troubleshooting. I enjoy
            collaborating with development teams to make releases smoother,
            safer and more repeatable.
          </p>

          <div className="about-facts">
            <div><small>FOCUS</small><b>Cloud & DevOps</b></div>
            <div><small>PLATFORMS</small><b>AWS · Azure</b></div>
            <div><small>LOCATION</small><b>India · Open to Pan-India</b></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section section-alt" id="skills">
      <div className="container">
        <div className="section-kicker">02 — TOOLKIT</div>

        <div className="section-heading">
          <h2>Tools I work <span className="gradient-text">with.</span></h2>
          <p>A practical toolkit for modern infrastructure and software delivery.</p>
        </div>

        <div className="skill-grid">
          {skills.map(([icon, title, desc, width]) => (
            <article className="skill-card" key={title}>
              <div className="skill-icon">{icon}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
              <div className="skill-bar">
                <i style={{ width: `${width}%` }} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section container" id="experience">
      <div className="section-kicker">03 — EXPERIENCE</div>

      <div className="section-heading">
        <h2>Where I've <span className="gradient-text">contributed.</span></h2>
        <p>Professional experience in DevOps engineering and cloud operations.</p>
      </div>

      <div className="timeline">
        <div className="timeline-dot"></div>

        <div className="experience-card">
          <div className="exp-top">
            <div>
              <span className="exp-label">PROFESSIONAL EXPERIENCE</span>
              <h3>DevOps Engineer</h3>
              <p className="company">VZURE SOFTWARE NETWORK SOLUTION</p>
            </div>
            <span className="date-pill">Oct 2022 – Dec 2026</span>
          </div>

          <ul>
            <li>Worked on CI/CD pipeline management and application release automation.</li>
            <li>Provisioned and managed cloud infrastructure using Terraform.</li>
            <li>Supported Docker containerization and Kubernetes-based deployments.</li>
            <li>Worked with monitoring, troubleshooting and production support activities.</li>
            <li>Collaborated with development teams to improve deployment reliability and release workflows.</li>
          </ul>

          <Tags items={["AWS", "Azure", "Terraform", "Docker", "Kubernetes", "Jenkins"]} />
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section section-alt" id="projects">
      <div className="container">
        <div className="section-kicker">04 — SELECTED WORK</div>

        <div className="section-heading">
          <h2>
            Projects that show<br />
            <span className="gradient-text">how I build.</span>
          </h2>
          <p>Representative project summaries. Add your repository and demo links before publishing.</p>
        </div>

        <div className="project-grid">
          {projects.map((p) => (
            <article className="project-card" key={p.title}>
              <div className={`project-art art-${p.art}`}>
                <span className="art-label">{p.n}</span>
                <ProjectVisual art={p.art} />
              </div>

              <div className="project-content">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <Tags items={p.tags} />

                <a
                  className="project-link"
                  href="https://github.com/vishwajeet937"
                  target="_blank"
                  rel="noreferrer"
                >
                  Explore GitHub <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section container" id="contact">
      <div className="contact-panel">
        <div className="section-kicker">05 — CONTACT</div>

        <h2>
          Let's build something<br />
          <span className="gradient-text">reliable together.</span>
        </h2>

        <p>
          Open to DevOps Engineer, Cloud Engineer and SRE opportunities
          across India.
        </p>

        <div className="contact-actions">
          <a className="btn btn-primary" href="mailto:vishwajeetkumar706514@gmail.com">
            Send an email ↗
          </a>
          <a
            className="btn btn-ghost"
            href="https://www.linkedin.com/in/vishwajeet-kumar-devops/"
            target="_blank"
            rel="noreferrer"
          >
            Connect on LinkedIn ↗
          </a>
        </div>

        <div className="contact-email">
          vishwajeetkumar706514@gmail.com
        </div>
      </div>
    </section>
  );
}

function App() {
  return (
    <>
      <div className="ambient ambient-one"></div>
      <div className="ambient ambient-two"></div>
      <Header />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <footer className="footer container">
        <a className="brand" href="#home">
          <span className="brand-mark">VK</span>
          <span>Vishwajeet<span className="accent">.</span></span>
        </a>

        <span>
          Designed & built with care · © {new Date().getFullYear()} Vishwajeet Kumar
        </span>

        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
