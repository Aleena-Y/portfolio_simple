import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import educationImage from '../assets/pen_vector_image.png';
import projectsImage from '../assets/pencil_vector_image.avif';
import experienceImage from '../assets/orange-marker-supply-free-vector.jpg';
import honorsImage from '../assets/pendrive_image.png';
import portraitImage from '../assets/portrait-cutout.png';
import educationIllustration from '../assets/secondbg.webp';
import projectIllustration from '../assets/thirdbg.webp';
import experienceIllustration from '../assets/4thbg.jpg';
import achievementIllustration from '../assets/images.png';

const navigation = [
  { label: 'EDUCATION', id: 'education', image: educationImage },
  { label: 'PROJECTS', id: 'projects', image: projectsImage },
  { label: 'EXPERIENCE', id: 'experience', image: experienceImage },
  { label: 'HONORS', id: 'achievements', image: honorsImage },
];

function NavigationTabs() {
  return (
    <nav className="tabs" aria-label="Primary navigation">
      {navigation.map((item) => (
        <a className="tab" href={`#${item.id}`} key={item.id}>
          <img src={item.image} alt="" />
          <span>{item.label}</span>
        </a>
      ))}
    </nav>
  );
}

function AndroidMascot() {
  return (
    <div className="android" aria-hidden="true">
      <span className="antenna antenna-left" />
      <span className="antenna antenna-right" />
      <div className="android-head"><span /><span /></div>
      <span className="android-arm arm-left" />
      <span className="android-arm arm-right" />
      <div className="android-body" />
      <span className="android-leg leg-left" />
      <span className="android-leg leg-right" />
    </div>
  );
}

function Hero() {
  return (
    <section className="hero section-grid" id="home">
      <div className="hero-art" />
      <NavigationTabs />
      <div className="intro">
        <p className="eyebrow">hey, I&apos;m</p>
        <h1>ALEENA YOGINDAR</h1>
        <p className="role">A Data Scientist</p>
      </div>
      <div className="portrait-wrap">
        <img className="portrait" src={portraitImage} alt="Aleena Yogindar" />
        <a className="contact" href="mailto:aleenayogi@gmail.com">aleenayogi@gmail.com</a>
      </div>
      <AndroidMascot />
    </section>
  );
}

function SectionHeading({ children, className = '' }) {
  return <h2 className={`section-heading ${className}`}>{children}</h2>;
}

function Education() {
  return (
    <section className="content-section about-section" id="education">
      <div className="about-illustration"><img src={educationIllustration} alt="" /></div>
      <div className="paper about-paper">
        <SectionHeading>Education</SectionHeading>
        <h3>Vellore Institute of Technology (VIT), Chennai</h3>
        <p>May 2023 — Present<br />B.Tech in Computer Science Engineering (Data Science)<br />CGPA: 8.46</p>
        <h3>Lake Montfort School, Bengaluru, Karnataka</h3>
        <p>March 2007 — March 2023<br />10th Grade: 95.8%<br />12th Grade: 91.4%</p>
        <h3>Technical Skills</h3>
        <div className="skill-row">
          <span>Java</span><span>Python</span><span>SQL</span><span>JavaScript</span><span>TypeScript</span><span>C++</span>
          <span>FastAPI</span><span>REST APIs</span><span>RAG</span><span>Image Processing</span><span>GenAI</span><span>XAI</span>
          <span>PostgreSQL</span><span>MySQL</span><span>Excel</span><span>Tableau</span><span>KNIME</span><span>Orange Data Mining</span>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="content-section projects-section" id="projects">
      <div className="project-doodle"><img src={projectIllustration} alt="" /></div>
      <div className="project-copy">
        <SectionHeading>Projects</SectionHeading>
        <div className="project-grid">
          <article className="project-card blue-card">
            <span className="card-number">01</span>
            <h3>Agentic Honeypot API Endpoint</h3>
            <p>Developed an agentic honeypot system using Python and FastAPI to detect and analyze scam URLs, phishing attempts, and malicious QR codes. Integrated Telegram Bot APIs for real-time scam reporting, automated threat responses, and user interaction tracking. Designed RESTful API endpoints for threat intelligence extraction, scam metadata logging, and attacker behavior monitoring to support cybersecurity analysis.</p>
            <span className="card-tag">PYTHON · FASTAPI · TELEGRAM BOT API · QR CODE ANALYSIS · CYBERSECURITY</span>
          </article>
          <article className="project-card yellow-card">
            <span className="card-number">02</span>
            <h3>Fixit — Real-Time Fixed Deposit Recommender for Senior Citizens</h3>
            <p>Built a real-time fixed-deposit recommendation dashboard using automated web-scraping pipelines across multiple Indian banking websites. Extracted and parsed interest rates, tenures, and eligibility criteria, then integrated Hugging Face&apos;s Mistral LLM into a RAG pipeline to generate natural-language insights and rank FD options according to user queries.</p>
            <span className="card-tag">TYPESCRIPT · TABLEAU · WEB SCRAPING · HUGGING FACE MISTRAL · RAG</span>
          </article>
          <article className="project-card green-card">
            <span className="card-number">03</span>
            <h3>LLM Guardrail &amp; Prompt Security Engine</h3>
            <p>Developed a real-time AI security dashboard integrating a locally hosted Ollama Gemma 2B model with React for prompt analysis. Combined LLM-based classification with heuristic security rules to detect prompt injection, jailbreak, role-escalation, and data-extraction attacks. Implemented interactive prompt logs, policy management, monitoring dashboards, and TanStack Query-based telemetry for security visibility.</p>
            <span className="card-tag">REACT · OLLAMA · GEMMA 2B · TAILWINDCSS</span>
          </article>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="content-section experience-section" id="experience">
      <div className="experience-copy">
        <SectionHeading>Experience</SectionHeading>
        <div className="timeline">
          <article><span className="year">JULY — OCTOBER 2026</span><div><h3>Project Intern — SKU Digital Solutions LLP</h3><p>Remote</p><p>Developed an LLM-powered Android testing platform to automate mobile UI interactions using React, Tauri, Python, Appium, UiAutomator2, and Ollama Cloud, with PostgreSQL for persistent storage. Designed a perception-to-action loop to parse screens, execute actions, detect UI changes, and dynamically re-plan subsequent interactions across mobile interfaces. Supported 30+ automated iterations per run by implementing persistent execution history, screen logging, project management, and reusable workflows for repeated test execution.</p></div></article>
        </div>
      </div>
      <img className="experience-art" src={experienceIllustration} alt="" />
    </section>
  );
}

function Achievements() {
  return (
    <section className="content-section achievements-section" id="achievements">
      <img className="achievement-art" src={achievementIllustration} alt="" />
      <div className="achievement-copy">
        <SectionHeading>Achievements and Honors</SectionHeading>
        <ul className="achievement-list">
          <li><b>01</b><span>Top 850 — India AI Impact Buildathon 2026: Selected among 38,000+ participants nationwide for the Grand Finale after developing an AI-driven cybersecurity solution.</span></li>
          <li><b>02</b><span>Zonal 7th and International 115th Rank — SOF National Science Olympiad 2022</span></li>
          <li><b>03</b><span>Patent Publication: Neuromorphic and Bio-Adaptive System to Control Movement of a Lower Limb Prosthetic. Patent Publication No. 202641053539, May 2026</span></li>
        </ul>
      </div>
    </section>
  );
}

function Contact() {
  return <footer className="contact-section" id="contact"><p>ALEENA YOGINDAR</p><a href="mailto:aleenayogi@gmail.com">aleenayogi@gmail.com</a><span>+91 8660722427 · Chennai, Tamil Nadu · GitHub</span></footer>;
}

function App() {
  return <><Hero /><Education /><Projects /><Experience /><Achievements /><Contact /></>;
}

createRoot(document.getElementById('root')).render(<App />);
