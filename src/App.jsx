import React, { useEffect, useState } from "react";
import {
  createProject,
  deleteProject,
  getProjects,
  updateProject,
} from "./api.js";

const navigation = [
  { id: "crud", number: "01", label: "CRUD operations" },
  { id: "counter", number: "02", label: "Counter" },
  { id: "effect", number: "03", label: "useEffect" },
  { id: "portfolio", number: "04", label: "My portfolio" },
];

const blankProject = { name: "", description: "", status: "In progress" };

function App() {
  const [activePage, setActivePage] = useState("crud");
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState(blankProject);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  async function loadProjects() {
    setLoading(true);
    setError("");
    try {
      setProjects(await getProjects());
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProjects();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      if (editingId === null) {
        await createProject(form);
      } else {
        await updateProject(editingId, form);
      }
      setForm(blankProject);
      setEditingId(null);
      await loadProjects();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  function startEditing(project) {
    setEditingId(project.id);
    setForm({
      name: project.name,
      description: project.description,
      status: project.status,
    });
  }

  async function handleDelete(id) {
    setError("");
    try {
      await deleteProject(id);
      setProjects((current) => current.filter((project) => project.id !== id));
      if (editingId === id) {
        cancelEditing();
      }
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  function cancelEditing() {
    setEditingId(null);
    setForm(blankProject);
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="wordmark" href="#home" onClick={() => setActivePage("crud")}>
          <span className="wordmark-icon">S.</span>
          <span>SHARUK SULTHAN <small>DEVELOPER LAB</small></span>
        </a>
        <div className="topbar-note"><span className="status-dot" /> AVAILABLE FOR INTERNSHIPS</div>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <div className="sidebar-label">PLAYGROUND <span>04</span></div>
          <nav aria-label="Main navigation">
            {navigation.map((item) => (
              <button
                className={`nav-item ${activePage === item.id ? "active" : ""}`}
                key={item.id}
                onClick={() => setActivePage(item.id)}
                type="button"
              >
                <span className="nav-number">{item.number}</span>
                <span>{item.label}</span>
                {activePage === item.id && <span className="nav-arrow">↗</span>}
              </button>
            ))}
          </nav>
          <div className="sidebar-bottom">
            <span className="sidebar-label">BUILT WITH</span>
            <div className="tech-tags"><span>REACT</span><span>SPRING BOOT</span><span>JAVA</span></div>
            <p>Learning by building.<br />One feature at a time.</p>
          </div>
        </aside>

        <main className="main-content">
          <div className="breadcrumb"><span>WORKSPACE</span><span className="crumb-slash">/</span>{navigation.find((item) => item.id === activePage)?.label.toUpperCase()}</div>
          {activePage === "crud" && (
            <CrudPage
              projects={projects}
              loading={loading}
              error={error}
              form={form}
              setForm={setForm}
              editingId={editingId}
              saving={saving}
              onSubmit={handleSubmit}
              onEdit={startEditing}
              onDelete={handleDelete}
              onCancel={cancelEditing}
              onRetry={loadProjects}
            />
          )}
          {activePage === "counter" && <CounterPage />}
          {activePage === "effect" && <EffectPage />}
          {activePage === "portfolio" && <PortfolioPage />}
        </main>
      </div>
    </div>
  );
}

function PageHeading({ eyebrow, title, description, number }) {
  return (
    <div className="page-heading">
      <div>
        <div className="eyebrow"><span />{eyebrow}</div>
        <h1>{title}<span className="title-period">.</span></h1>
        <p>{description}</p>
      </div>
      <div className="section-number">{number}<span> / 04</span></div>
    </div>
  );
}

function CrudPage({ projects, loading, error, form, setForm, editingId, saving, onSubmit, onEdit, onDelete, onCancel, onRetry }) {
  return (
    <>
      <PageHeading
        eyebrow="JAVA · SPRING BOOT · REST API"
        title="Project manager"
        description="A little full-stack CRUD, backed by a Spring Boot API."
        number="01"
      />
      {error && <div className="notice error-notice" role="alert"><span>{error}</span><button type="button" onClick={onRetry}>Try again ↗</button></div>}
      <div className="crud-grid">
        <section className="panel form-panel">
          <div className="panel-heading">
            <div><span className="panel-index">{editingId === null ? "01" : "02"}</span><h2>{editingId === null ? "New project" : "Edit project"}</h2></div>
            <span className="panel-icon">＋</span>
          </div>
          <p className="panel-hint">Add a project to your workspace.</p>
          <form onSubmit={onSubmit}>
            <label htmlFor="project-name">PROJECT NAME</label>
            <input id="project-name" maxLength="80" onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="e.g. Smart garden" required value={form.name} />
            <label htmlFor="project-description">DESCRIPTION</label>
            <textarea id="project-description" maxLength="500" onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="What are you building?" required rows="4" value={form.description} />
            <label htmlFor="project-status">STATUS</label>
            <select id="project-status" onChange={(event) => setForm({ ...form, status: event.target.value })} value={form.status}>
              <option>In progress</option>
              <option>Planning</option>
              <option>Completed</option>
            </select>
            <div className="form-actions">
              <button className="button-primary" disabled={saving} type="submit">{saving ? "Saving..." : editingId === null ? "Create project ↗" : "Save changes ↗"}</button>
              {editingId !== null && <button className="button-quiet" onClick={onCancel} type="button">Cancel</button>}
            </div>
          </form>
        </section>

        <section className="panel list-panel">
          <div className="panel-heading">
            <div><span className="panel-index">02</span><h2>Your projects</h2></div>
            <span className="count-pill">{loading ? "—" : String(projects.length).padStart(2, "0")}</span>
          </div>
          <p className="panel-hint">Created and stored by your Java backend.</p>
          {loading ? <div className="empty-state"><span className="loader" />Loading projects...</div> : projects.length === 0 ? (
            <div className="empty-state"><span className="empty-icon">↳</span><strong>Nothing here yet.</strong><span>Your first project will show up here.</span></div>
          ) : (
            <div className="project-list">
              {projects.map((project, index) => (
                <article className="project-row" key={project.id}>
                  <span className="row-number">{String(index + 1).padStart(2, "0")}</span>
                  <div className="row-content">
                    <div className="row-title"><h3>{project.name}</h3><span className={`status-tag ${project.status === "Completed" ? "done" : ""}`}>{project.status}</span></div>
                    <p>{project.description}</p>
                    <div className="row-actions">
                      <button onClick={() => onEdit(project)} type="button">Edit <span>↗</span></button>
                      <button className="delete-action" onClick={() => onDelete(project.id)} type="button">Delete <span>×</span></button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
      <div className="api-footnote"><span className="status-dot" /> REST API <code>localhost:8080/api/projects</code><span className="footnote-spacer" /> H2 DATABASE</div>
    </>
  );
}

function CounterPage() {
  const [count, setCount] = useState(0);
  return (
    <section className="demo-page">
      <PageHeading eyebrow="REACT STATE · INTERACTION" title="The counter" description="A tiny demo of state that changes as you interact." number="02" />
      <div className="counter-card">
        <div className="counter-meta"><span>YOUR COUNT</span><span>USESTATE(0)</span></div>
        <div className="counter-number" aria-live="polite">{String(count).padStart(2, "0")}</div>
        <div className="counter-controls">
          <button aria-label="Decrease count" onClick={() => setCount((value) => value - 1)} type="button">−</button>
          <button className="increment-button" onClick={() => setCount((value) => value + 1)} type="button">Add one <span>＋</span></button>
          <button aria-label="Reset count" onClick={() => setCount(0)} type="button">↺</button>
        </div>
        <p>Go on. Make it a big number.</p>
      </div>
      <div className="learning-note"><span>THE IDEA</span><p><code>useState</code> gives a component its own memory. Every click updates that state, and React redraws the number for you.</p></div>
    </section>
  );
}

function EffectPage() {
  const [now, setNow] = useState(() => new Date());
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running) return undefined;
    const timerId = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timerId);
  }, [running]);

  return (
    <section className="demo-page">
      <PageHeading eyebrow="REACT EFFECTS · CLEANUP" title="A live effect" description="See useEffect set up a clock — and clean it up when paused." number="03" />
      <div className="clock-card">
        <div className="clock-decoration">✳</div>
        <span className="clock-label"><span className={`status-dot ${running ? "" : "paused-dot"}`} /> {running ? "EFFECT RUNNING" : "EFFECT PAUSED"}</span>
        <time className="clock-time">{now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}</time>
        <span className="clock-date">{now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric", year: "numeric" })}</span>
        <button className="button-primary clock-toggle" onClick={() => setRunning((value) => !value)} type="button">{running ? "Pause interval" : "Resume interval"} <span>{running ? "Ⅱ" : "▶"}</span></button>
      </div>
      <div className="learning-note"><span>SETUP + CLEANUP</span><p>The effect starts a one-second interval. Its cleanup function clears the timer before the effect reruns or the component unmounts.</p></div>
    </section>
  );
}

function PortfolioPage() {
  const stats = [["680+", "SkillRack solves"], ["150+", "LeetCode problems"], ["150+", "Bronze medals"], ["100+", "HackerRank & CodeChef"]];
  const skills = ["C / C++", "Python", "Java", "JavaScript", "HTML / CSS", "MySQL", "IoT", "AI"];
  return (
    <section className="portfolio-page">
      <PageHeading eyebrow="A LITTLE ABOUT ME" title="Built with curiosity" description="Electronics, code, and ideas that connect both." number="04" />
      <div className="portfolio-hero">
        <div className="avatar">SS<span>✳</span></div>
        <div className="portfolio-intro">
          <div className="eyebrow"><span /> ECE STUDENT · DEVELOPER</div>
          <h2>Hey, I’m Sharuk<span className="title-period">.</span></h2>
          <p>A second-year Electronics &amp; Communication Engineering student at Sri Eshwar College of Engineering. I enjoy building things where hardware meets software — from IoT sensors to AI-powered dashboards.</p>
          <div className="portfolio-links"><a href="https://serene-brigadeiros-ec9fdd.netlify.app/" rel="noreferrer" target="_blank">VISIT MY PORTFOLIO ↗</a><span>TAMIL NADU, INDIA</span></div>
        </div>
      </div>
      <div className="stats-grid">{stats.map(([value, label]) => <div className="stat-card" key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
      <div className="portfolio-columns">
        <section className="portfolio-block">
          <div className="block-heading"><span>01 / SELECTED WORK</span><span>2025</span></div>
          <article className="work-item"><div className="work-index">01</div><div><h3>Air Quality Monitoring System</h3><p>IoT sensors track air pollutants in real time, with AI-powered trend prediction and cloud storage.</p><div className="work-tags"><span>IoT</span><span>AI</span><span>CLOUD</span></div></div></article>
          <article className="work-item"><div className="work-index">02</div><div><h3>Smart Workforce Management</h3><p>A wearable-powered dashboard for worker vitals, fatigue prediction, GPS tracking, and SOS alerts.</p><div className="work-tags"><span>AI</span><span>WEARABLES</span><span>DASHBOARD</span></div></div></article>
        </section>
        <section className="portfolio-block">
          <div className="block-heading"><span>02 / EDUCATION &amp; TOOLKIT</span><span>2024—2028</span></div>
          <div className="education-item"><span>DEGREE</span><strong>B.E. Electronics &amp; Communication</strong><small>Sri Eshwar College of Engineering · CGPA 7.4</small></div>
          <div className="skill-list">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
          <div className="certification"><span>CERTIFICATIONS</span><p>Python &amp; HTML/CSS — Udemy<br />Red Hat Academy — Java<br />HackerRank — Java &amp; MySQL</p></div>
        </section>
      </div>
      <footer className="portfolio-footer"><span>LET’S BUILD SOMETHING TOGETHER.</span><a href="https://serene-brigadeiros-ec9fdd.netlify.app/" rel="noreferrer" target="_blank">MORE ABOUT ME ↗</a></footer>
    </section>
  );
}

export default App;
