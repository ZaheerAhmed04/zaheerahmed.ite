import { useState, useEffect, useRef } from "react";
import { ExternalLink, Github } from "lucide-react";

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const projects = [
  {
    id: 1,
    num: "01",
    title: "AI Spam Detector",
    status: "Live",
    problem: "Unsolicited and fraudulent messages reduce user trust and can expose people to malicious content.",
    solution: "A Python machine-learning classifier using TF-IDF features and Naive Bayes across the complete preprocessing, training and evaluation pipeline.",
    techStack: ["Python", "Scikit-learn", "Pandas", "NumPy", "TF-IDF"],
  },
  {
    id: 2,
    num: "02",
    title: "BGSBU University Website",
    status: "Live",
    problem: "A large university needs a responsive, accessible and maintainable digital platform for thousands of students and faculty.",
    solution: "Core team contribution to the official live platform, with responsive components, improved navigation structure and accessibility.",
    techStack: ["HTML5", "CSS3", "JavaScript", "Responsive UI", "SDLC"],
    liveUrl: "https://bgsbu.ac.in",
  },
  {
    id: 3,
    num: "03",
    title: "Darul Uloom Zia-ul-Islam Website",
    status: "Live",
    problem: "An institutional organisation required a polished, accessible and independently maintained web presence.",
    solution: "Designed and deployed a responsive institutional website with domain integration, hosting, content management and cross-browser support.",
    techStack: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Hosting"],
    liveUrl: "https://darululoomziaulislam.in/",
  },
  {
    id: 4,
    num: "04",
    title: "CyberDriveX",
    status: "Live",
    problem: "Cybersecurity concepts can be difficult to explore without interactive, approachable web utilities.",
    solution: "A multi-page awareness platform with interactive utilities, clean UI and a responsive layout.",
    techStack: ["JavaScript", "HTML5", "CSS3", "Netlify"],
    liveUrl: "https://cyberdrivex.netlify.app/",
  },
  {
    id: 5,
    num: "05",
    title: "Personal Portfolio Website",
    status: "Live",
    problem: "A professional profile needs fast, accessible and SEO-ready presentation for recruiters and collaborators.",
    solution: "A React-based portfolio showcasing projects, skills, experience and contact options with responsive, accessible design.",
    techStack: ["React.js", "TypeScript", "Vite", "Vercel", "SEO"],
    githubUrl: "https://github.com/ZaheerAhmed04/zaheerahmed.ite",
  },
  {
    id: 6,
    num: "06",
    title: "Scientific Calculator Web App",
    status: "Completed",
    problem: "Learners need advanced calculator functions directly in the browser.",
    solution: "A responsive calculator with advanced mathematical functions and keyboard support.",
    techStack: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://zaheerahmed04.github.io/Scientific-Calculator/",
    githubUrl: "https://github.com/zaheerahmed04/Scientific-Calculator",
  },
  {
    id: 7,
    num: "07",
    title: "Daily Dairy App",
    status: "Live",
    problem: "People need a simple, accessible place to record and review daily diary entries.",
    solution: "A responsive web diary application for creating and managing personal daily notes.",
    techStack: ["Web App", "Responsive UI", "JavaScript", "Netlify"],
    liveUrl: "https://dailydairyapp.netlify.app/",
  },
  {
    id: 8,
    num: "08",
    title: "NxtMeds",
    status: "In Progress",
    problem: "Healthcare and medicine-related information needs a clear, organized digital interface.",
    solution: "A work-in-progress web platform being developed for medicine discovery and management.",
    techStack: ["React", "Web Development", "Vercel"],
    liveUrl: "https://nxtmeds.vercel.app/",
  },
  {
    id: 9,
    num: "09",
    title: "Swipes2PDF",
    status: "In Progress",
    problem: "Users need a convenient browser-based workflow for converting or organizing swipeable content into PDF format.",
    solution: "A work-in-progress Vercel web application focused on simplifying image-to-PDF workflows.",
    techStack: ["Web App", "PDF Workflow", "Responsive UI", "Vercel"],
    liveUrl: "https://swipes2pdf.vercel.app/",
  },
  {
    id: 10,
    num: "10",
    title: "Snaplify",
    status: "Live",
    problem: "A streamlined web experience is needed for quickly presenting or sharing visual content.",
    solution: "A responsive, live web application deployed on Vercel.",
    techStack: ["Web App", "Frontend", "Responsive Design", "Vercel"],
    liveUrl: "https://snaplify.vercel.app/",
  },
  {
    id: 11,
    num: "11",
    title: "Digital Prayer Timetable",
    status: "Live",
    problem: "Communities need a clear digital way to display daily prayer schedules.",
    solution: "A browser-based prayer timetable with a live clock, deployable on any screen.",
    techStack: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "Netlify"],
    liveUrl: "https://digitalprayerclock.netlify.app/",
  },
  {
    id: 12,
    num: "12",
    title: "TaskMate",
    status: "Live",
    problem: "Users need a simple place to organize tasks and daily activities.",
    solution: "A responsive task-management web app for creating, updating and organizing to-dos.",
    techStack: ["HTML", "CSS", "JavaScript", "Netlify"],
    liveUrl: "https://taskmate-me.netlify.app/",
  },
  {
    id: 13,
    num: "13",
    title: "Kanzul Irfan Digital Quran",
    status: "Live",
    problem: "Islamic texts and translations should be accessible in a portable, user-friendly format.",
    solution: "A responsive digital Quran and Tafsir platform with straightforward multi-device navigation.",
    techStack: ["HTML", "JavaScript", "Tailwind CSS", "CSS", "Netlify"],
    liveUrl: "https://kanzul-irfan.netlify.app/",
  },
];

const FILTERS = ["All", "Live", "Completed", "In Progress"];

/* ─────────────────────────────────────────
   TYPES
───────────────────────────────────────── */
interface Project {
  id: number;
  num: string;
  title: string;
  status: string;
  problem: string;
  solution: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
}

/* ─────────────────────────────────────────
   CSS
───────────────────────────────────────── */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Syne:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

  :root {
    --bg-deep:      rgb(255, 255, 255);
    --bg-card:        #0c0f16;
    --border:         rgba(255,255,255,0.07);
    --border-hover:   rgba(255,255,255,0.13);
    --text-primary:   #c39f46;
    --text-secondary: #74808f;
    --text-muted:     #363e4e;
    --gold:           #c9a84c;
    --gold-dim:       #6e5320;
    --live-color:     #34d399;
    --done-color:     #60a5fa;
    --plan-color:     #a78bfa;
    --font-display:   'Cormorant Garamond', Georgia, serif;
    --font-ui:        'Syne', sans-serif;
    --font-mono:      'JetBrains Mono', monospace;
    --ease:           cubic-bezier(0.4,0,0.2,1);
  }

  /* ── Page root ── */
  .pj-root {
    position: relative;
    min-height: 100vh;
    background: var(--bg-deep);
    overflow-x: hidden;
    opacity: 0;
    transform: translateY(14px);
    transition: opacity 0.65s var(--ease), transform 0.65s var(--ease);
  }
  .pj-root.in { opacity: 1; transform: translateY(0); }

  /* ── Ambient orbs only — NO grid overlay ── */
  .pj-orb {
    position: fixed;
    border-radius: 50%;
    pointer-events: none;
    z-index: 0;
  }
  .pj-orb-a {
    width: 700px; height: 700px;
    top: -250px; right: -180px;
    background: radial-gradient(circle, rgba(201,168,76,0.11) 0%, transparent 68%);
    filter: blur(80px);
    animation: orbA 20s ease-in-out infinite alternate;
  }
  .pj-orb-b {
    width: 550px; height: 550px;
    bottom: 5%; left: -220px;
    background: radial-gradient(circle, rgba(56,189,248,0.07) 0%, transparent 68%);
    filter: blur(80px);
    animation: orbB 26s ease-in-out infinite alternate;
  }
  .pj-orb-c {
    width: 420px; height: 420px;
    top: 55%; left: 45%;
    background: radial-gradient(circle, rgba(167,139,250,0.05) 0%, transparent 68%);
    filter: blur(80px);
    animation: orbC 15s ease-in-out infinite;
  }
  @keyframes orbA {
    from { transform: translate(0,0) scale(1); }
    to   { transform: translate(50px,35px) scale(1.1); }
  }
  @keyframes orbB {
    from { transform: translate(0,0); }
    to   { transform: translate(35px,-40px); }
  }
  @keyframes orbC {
    0%,100% { opacity:.5; transform: scale(1); }
    50%     { opacity:1;  transform: scale(1.18); }
  }

  /* ── Main wrap ── */
  .pj-wrap {
    position: relative;
    z-index: 1;
    max-width: 1300px;
    margin: 0 auto;
    padding: 5.5rem 2rem 7rem;
  }

  /* ══════════════════════════════
     HEADER — fully centered
  ══════════════════════════════ */
  .pj-header {
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 4.5rem;
  }

  .pj-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 1.75rem;
  }
  .pj-eyebrow-bar {
    display: inline-block;
    width: 28px; height: 1px;
    background: linear-gradient(90deg, transparent, var(--gold));
  }
  .pj-eyebrow-bar.right {
    background: linear-gradient(90deg, var(--gold), transparent);
  }
  .pj-eyebrow-text {
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: var(--gold);
  }

  .pj-title {
    font-family: var(--font-display);
    font-size: clamp(3.8rem, 9vw, 7.5rem);
    font-weight: 500;
    line-height: 1.0;
    letter-spacing: -0.01em;
    color: var(--text-primary);
    margin-bottom: 1.5rem;
    text-align: center;
  }
  .pj-title em {
    font-style: italic;
    font-weight: 400;
    color: var(--gold);
  }

  .pj-desc {
    font-family: var(--font-ui);
    font-size: 15px;
    font-weight: 400;
    line-height: 1.9;
    color: var(--text-secondary);
    max-width: 520px;
    text-align: center;
    margin-bottom: 3rem;
  }

  /* ── Stats — centered pill row ── */
  .pj-stats {
    display: inline-flex;
    align-items: stretch;
    border: 1px solid var(--border);
    border-radius: 14px;
    overflow: hidden;
    margin-bottom: 0;
  }
  .pj-stat {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 1.1rem 2.2rem;
  }
  .pj-stat + .pj-stat {
    border-left: 1px solid var(--border);
  }
  .pj-stat-num {
    font-family: var(--font-display);
    font-size: 2.6rem;
    font-weight: 500;
    line-height: 1;
    margin-bottom: 0.25rem;
    background: linear-gradient(135deg, var(--text-primary) 30%, var(--gold));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .pj-stat-label {
    font-family: var(--font-mono);
    font-size: 9px;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--text-muted);
  }

  /* ── Filter bar — centered ── */
  .pj-filters {
    display: flex;
    justify-content: center;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 3rem;
  }
  .pj-filter-btn {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 8px 20px;
    font-family: var(--font-ui);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.06em;
    border-radius: 100px;
    border: 1px solid var(--border);
    background: transparent;
    color: var(--text-secondary);
    cursor: pointer;
    transition: all 0.22s var(--ease);
  }
  .pj-filter-btn:hover {
    border-color: var(--border-hover);
    color: var(--text-primary);
    background: rgba(255,255,255,0.04);
  }
  .pj-filter-btn.active {
    background: linear-gradient(135deg, var(--gold) 0%, #e8bc55 100%);
    border-color: transparent;
    color: #080500;
    font-weight: 700;
    box-shadow: 0 0 24px rgba(201,168,76,0.38), 0 2px 8px rgba(0,0,0,0.4);
  }
  .pj-filter-count {
    font-family: var(--font-mono);
    font-size: 9px;
    opacity: 0.65;
  }

  /* ── Cards grid ── */
  .pj-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 370px), 1fr));
    gap: 1.25rem;
  }

  /* ── Card ── */
  .pj-card {
    position: relative;
    border-radius: 16px;
    background: var(--bg-card);
    border: 1px solid var(--border);
    overflow: hidden;
    transition: border-color 0.25s var(--ease), transform 0.28s var(--ease), box-shadow 0.28s var(--ease);
    animation: cardIn 0.5s var(--ease) both;
  }
  @keyframes cardIn {
    from { opacity: 0; transform: translateY(22px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* Mouse spotlight */
  .pj-card-spotlight {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    opacity: 0;
    pointer-events: none;
    z-index: 0;
    transition: opacity 0.4s;
    background: radial-gradient(
      300px circle at var(--mx, 50%) var(--my, 50%),
      rgba(237, 234, 227, 0.09),
      transparent 65%
    );
  }
  .pj-card:hover .pj-card-spotlight { opacity: 1; }

  /* Top accent bar */
  .pj-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    opacity: 0;
    transition: opacity 0.3s var(--ease);
    z-index: 2;
  }
  .pj-card.live::before      { background: linear-gradient(90deg, var(--live-color) 0%, transparent 70%); }
  .pj-card.completed::before { background: linear-gradient(90deg, var(--done-color) 0%, transparent 70%); }
  .pj-card.planned::before,
  .pj-card.in-progress::before { background: linear-gradient(90deg, var(--plan-color) 0%, transparent 70%); }

  .pj-card:hover {
    border-color: var(--border-hover);
    transform: translateY(-5px);
    box-shadow:
      0 0 0 1px rgba(201,168,76,0.08),
      0 24px 64px rgba(0,0,0,0.55),
      0 8px 20px rgba(0,0,0,0.35);
  }
  .pj-card:hover::before { opacity: 1; }

  .pj-card-inner {
    position: relative;
    z-index: 1;
    padding: 1.75rem;
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .pj-card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.2rem;
  }
  .pj-card-num {
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    color: var(--text-muted);
    letter-spacing: 0.14em;
  }

  /* Status pill */
  .pj-status {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 500;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    padding: 4px 12px;
    border-radius: 100px;
    border: 1px solid;
  }
  .pj-status.live      { color:var(--live-color); border-color:rgba(52,211,153,.28); background:rgba(52,211,153,.07); }
  .pj-status.completed { color:var(--done-color); border-color:rgba(96,165,250,.28); background:rgba(96,165,250,.07); }
  .pj-status.planned,
  .pj-status.in-progress { color:var(--plan-color); border-color:rgba(167,139,250,.28); background:rgba(167,139,250,.07); }

  .pj-live-dot {
    display: inline-block;
    width: 6px; height: 6px;
    border-radius: 50%;
    background: var(--live-color);
    flex-shrink: 0;
    animation: livePulse 2.2s ease-in-out infinite;
  }
  @keyframes livePulse {
    0%,100% { opacity:1; box-shadow:0 0 0 0 rgba(52,211,153,.5); }
    50%     { opacity:.85; box-shadow:0 0 0 5px rgba(52,211,153,0); }
  }

  .pj-card-title {
    font-family: var(--font-display);
    font-size: 1.48rem;
    font-weight: 500;
    line-height: 1.22;
    color: var(--text-primary);
    margin-bottom: 1rem;
    letter-spacing: 0.01em;
  }

  .pj-rule {
    width: 100%; height: 1px;
    background: linear-gradient(90deg, var(--border), transparent);
    margin-bottom: 1rem;
  }

  .pj-section { margin-bottom: 0.85rem; }
  .pj-section-label {
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--gold-dim);
    margin-bottom: 0.35rem;
  }
  .pj-section-body {
    font-family: var(--font-ui);
    font-size: 13px;
    font-weight: 400;
    line-height: 1.72;
    color: var(--text-secondary);
  }

  .pj-tech-row {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin: 1rem 0 1.2rem;
  }
  .pj-tech-tag {
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 500;
    padding: 3px 10px;
    border-radius: 5px;
    background: rgba(236, 230, 230, 0.04);
    border: 1px solid rgba(255,255,255,0.08);
    color: var(--text-secondary);
    letter-spacing: 0.04em;
    transition: border-color 0.22s var(--ease), color 0.22s var(--ease);
  }
  .pj-card:hover .pj-tech-tag {
    border-color: rgba(201,168,76,0.22);
    color: rgba(237,233,223,0.75);
  }

  .pj-card-footer {
    margin-top: auto;
    padding-top: 1.1rem;
    border-top: 1px solid var(--border);
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .pj-footer-dot { width:3px; height:3px; border-radius:50%; background:var(--text-muted); }
  .pj-link {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-family: var(--font-ui);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.07em;
    text-transform: uppercase;
    text-decoration: none;
    transition: color 0.2s, opacity 0.2s;
  }
  .pj-link.primary       { color: var(--gold); }
  .pj-link.primary:hover { color: #dfc06a; }
  .pj-link.ghost         { color: var(--text-secondary); }
  .pj-link.ghost:hover   { color: var(--text-primary); }

  /* ── Scrollbar ── */
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--bg-deep); }
  ::-webkit-scrollbar-thumb { background: var(--border-hover); border-radius: 2px; }
  ::-webkit-scrollbar-thumb:hover { background: rgba(201,168,76,0.45); }

  ::selection { background: rgba(201,168,76,0.22); color: var(--text-primary); }

  /* ── Responsive ── */
  @media (max-width: 768px) {
    .pj-wrap { padding: 3.5rem 1.25rem 5rem; }
    .pj-title { font-size: clamp(2.8rem, 12vw, 5rem); }
    .pj-header { margin-bottom: 3rem; }
    .pj-desc { margin-bottom: 2rem; }
    .pj-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .pj-stats { flex-direction: column; border-radius: 12px; }
    .pj-stat + .pj-stat { border-left: none; border-top: 1px solid var(--border); }
    .pj-stat { padding: 0.9rem 2rem; flex-direction: row; justify-content: space-between; align-items: center; }
    .pj-stat-num { font-size: 2rem; }
  }
  @media (max-width: 480px) {
    .pj-title { font-size: 2.6rem; }
    .pj-grid  { grid-template-columns: 1fr; }
    .pj-desc  { font-size: 14px; }
    .pj-wrap { padding-inline: 1rem; }
    .pj-card-inner { padding: 1.35rem; }
    .pj-filters { gap: 6px; }
    .pj-filter-btn { padding: 7px 13px; font-size: 11px; }
  }
`;

/* ─────────────────────────────────────────
   PROJECT CARD
───────────────────────────────────────── */
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const sc = project.status.toLowerCase().replace(/\s+/g, "-");

  return (
    <div
      ref={cardRef}
      className={`pj-card ${sc}`}
      style={{ animationDelay: `${index * 85}ms` }}
      onMouseMove={handleMouseMove}
    >
      <div className="pj-card-spotlight" />
      <div className="pj-card-inner">

        <div className="pj-card-top">
          <span className="pj-card-num">{project.num}</span>
          <span className={`pj-status ${sc}`}>
            {project.status === "Live" && <span className="pj-live-dot" />}
            {project.status}
          </span>
        </div>

        <h3 className="pj-card-title">{project.title}</h3>
        <div className="pj-rule" />

        <div className="pj-section">
          <p className="pj-section-label">Problem</p>
          <p className="pj-section-body">{project.problem}</p>
        </div>

        <div className="pj-section">
          <p className="pj-section-label">Solution</p>
          <p className="pj-section-body">{project.solution}</p>
        </div>

        <div className="pj-tech-row">
          {project.techStack.map((tech) => (
            <span key={tech} className="pj-tech-tag">{tech}</span>
          ))}
        </div>

        <div className="pj-card-footer">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pj-link primary"
            >
              <ExternalLink size={12} />
              {project.status === "Live" ? "Live Demo" : "Preview"}
            </a>
          ) : (
            <span className="pj-link primary">Listed in CV</span>
          )}
          {project.githubUrl && (
            <>
              <span className="pj-footer-dot" />
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pj-link ghost"
              >
                <Github size={12} />
                GitHub
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────── */
export function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 40);
    return () => clearTimeout(t);
  }, []);

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.status === activeFilter);

  const liveCount = projects.filter((p) => p.status === "Live").length;
  const technologyCount = new Set(projects.flatMap((p) => p.techStack)).size;

  return (
    <>
      <style>{CSS}</style>

      <div className={`pj-root${mounted ? " in" : ""}`}>
        {/* Orbs only — no grid overlay */}
        <div className="pj-orb pj-orb-a" />
        <div className="pj-orb pj-orb-b" />
        <div className="pj-orb pj-orb-c" />

        <div className="pj-wrap">

          {/* ── Header — centered ── */}
          <header className="pj-header">
            <div className="pj-eyebrow">
              <span className="pj-eyebrow-bar" />
              <span className="pj-eyebrow-text">Selected Work</span>
              <span className="pj-eyebrow-bar right" />
            </div>

            <h1 className="pj-title">
              Projects
              <br />
              <em>&amp; Builds</em>
            </h1>

            <p className="pj-desc">
              A curated set of machine learning, AI, cybersecurity and full-stack web projects,
              including live university and institutional platforms developed with a focus on
              responsiveness, accessibility and real-world usefulness.
            </p>

            <div className="pj-stats">
              {[
                { num: String(projects.length), label: "Projects" },
                { num: String(liveCount),        label: "Live" },
                { num: String(technologyCount),  label: "Technologies" },
              ].map(({ num, label }) => (
                <div key={label} className="pj-stat">
                  <span className="pj-stat-num">{num}</span>
                  <span className="pj-stat-label">{label}</span>
                </div>
              ))}
            </div>
          </header>

          {/* ── Filters — centered ── */}
          <div className="pj-filters">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`pj-filter-btn${activeFilter === f ? " active" : ""}`}
              >
                {f}
                {f !== "All" && (
                  <span className="pj-filter-count">
                    {projects.filter((p) => p.status === f).length}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* ── Cards ── */}
          <div className="pj-grid">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>

        </div>
      </div>
    </>
  );
}
