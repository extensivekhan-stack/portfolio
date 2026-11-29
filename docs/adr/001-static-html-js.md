# ADR-001: Build the portfolio with static HTML, CSS and JavaScript

Status: Accepted

Context: The project needs a small, fast, reliable single-page site. The course accepts plain HTML/CSS/JS, and there is no need for server-side logic or a build pipeline.

Decision: Use three static files — index.html, styles.css, app.js.

Alternatives: React + Vite (more setup, unnecessary for this size); a website builder (less control).

Consequences: Zero build step, instant load, trivially deployable to any static host. Trade-off: no component framework if the site grows large.
