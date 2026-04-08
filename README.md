:root {
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  color: #f3f4f6;
  background:
    radial-gradient(circle at top, rgba(99, 102, 241, 0.35), transparent 35%),
    linear-gradient(180deg, #0f172a 0%, #111827 100%);
  line-height: 1.5;
  font-weight: 400;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
}

button,
input,
select {
  font: inherit;
}

button {
  cursor: pointer;
}

#app {
  min-height: 100vh;
}

.app-shell {
  width: min(1100px, calc(100% - 2rem));
  margin: 0 auto;
  padding: 1.25rem 0 2rem;
}

.topbar {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.14em;
  font-size: 0.72rem;
  color: #a5b4fc;
  margin: 0 0 0.35rem;
}

h1, h2, h3, p {
  margin-top: 0;
}

h1 {
  margin-bottom: 0.35rem;
  font-size: clamp(2rem, 3vw, 3rem);
}

.subtitle {
  color: #cbd5e1;
  margin-bottom: 0;
}

.nav-links {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.nav-link {
  text-decoration: none;
  color: #e5e7eb;
  padding: 0.65rem 1rem;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,0.16);
  background: rgba(255,255,255,0.05);
}

.nav-link.router-link-exact-active {
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  border-color: transparent;
}

.card {
  background: rgba(15, 23, 42, 0.75);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 20px;
  padding: 1rem;
  backdrop-filter: blur(12px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.25);
}

.grid {
  display: grid;
  grid-template-columns: 360px 1fr;
  gap: 1rem;
}

.stack {
  display: grid;
  gap: 1rem;
}

label {
  display: grid;
  gap: 0.45rem;
  color: #dbeafe;
  font-size: 0.95rem;
}

input,
select {
  width: 100%;
  padding: 0.85rem 1rem;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.12);
  background: rgba(255,255,255,0.06);
  color: #f8fafc;
}

input::placeholder {
  color: #94a3b8;
}

.btn,
button {
  border: none;
  border-radius: 12px;
  padding: 0.8rem 1rem;
  color: white;
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
}

.btn.secondary,
button.secondary {
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.12);
}

.row {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.row.center {
  align-items: center;
}

.filters {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.filter-pill {
  border-radius: 999px;
  padding: 0.55rem 0.9rem;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.08);
}

.filter-pill.active {
  background: linear-gradient(135deg, #0ea5e9, #8b5cf6);
}

.task-list {
  display: grid;
  gap: 0.8rem;
}

.task-item {
  display: grid;
  gap: 0.8rem;
  padding: 1rem;
  border-radius: 16px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
}

.task-top {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  align-items: start;
}

.task-title {
  font-size: 1.05rem;
  font-weight: 700;
  margin-bottom: 0.25rem;
}

.task-title.done {
  text-decoration: line-through;
  color: #94a3b8;
}

.meta {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.35rem 0.65rem;
  border-radius: 999px;
  font-size: 0.8rem;
  border: 1px solid rgba(255,255,255,0.08);
  background: rgba(255,255,255,0.06);
}

.badge.high { color: #fecaca; }
.badge.medium { color: #fde68a; }
.badge.low { color: #bbf7d0; }

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
}

.stat-box {
  padding: 0.9rem;
  border-radius: 16px;
  background: rgba(255,255,255,0.05);
}

.stat-box strong {
  display: block;
  font-size: 1.6rem;
}

.muted {
  color: #94a3b8;
}

.timer {
  color: #c4b5fd;
  font-weight: 600;
}

.empty {
  text-align: center;
  color: #cbd5e1;
  padding: 2rem 1rem;
  border: 1px dashed rgba(255,255,255,0.15);
  border-radius: 16px;
}

@media (max-width: 850px) {
  .grid {
    grid-template-columns: 1fr;
  }

  .topbar {
    align-items: start;
    flex-direction: column;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }
}
