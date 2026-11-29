const projects = [
  { name: "Portfolio Site", desc: "Static site deployed automatically with Vercel." },
  { name: "Focus Timer", desc: "Small timer app built with JavaScript." },
  { name: "Recipe Search", desc: "API client with retry and error handling." }
];

const container = document.getElementById("projects");

projects.forEach(function (project) {
  const card = document.createElement("article");
  const title = document.createElement("h3");
  title.textContent = project.name;
  const desc = document.createElement("p");
  desc.textContent = project.desc;
  card.appendChild(title);
  card.appendChild(desc);
  container.appendChild(card);
});

document.getElementById("year").textContent = new Date().getFullYear();
