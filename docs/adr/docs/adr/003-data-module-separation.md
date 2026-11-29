# ADR-003: Keep project data separate from the page structure

Status: Accepted

Context: Project cards must be easy to add or change without editing markup, and the code structure should match the component view in the architecture report.

Decision: Store projects in an array in app.js and render cards into a single container in index.html at page load.

Alternatives: Hard-code each card in index.html (harder to maintain); fetch project data from an external API (unnecessary complexity).

Consequences: Adding a project is a one-line change to the data array. Trade-off: content requires editing JavaScript rather than just HTML.
