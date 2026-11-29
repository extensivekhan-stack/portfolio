# ADR-002: Deploy automatically from GitHub to Vercel on every push

Status: Accepted

Context: Deployability is the main quality attribute. Manual deploys are slow and error-prone, and the live site can drift from the repository.

Decision: Connect the GitHub repository to Vercel. Every push to main triggers an automatic build and deploy.

Alternatives: Manual upload of files to a host; GitHub Pages with a manual step.

Consequences: The live site always matches the latest commit, deploy times are visible and measurable, and rollback is one click in the Vercel deployment history. Trade-off: dependency on Vercel as a service.
