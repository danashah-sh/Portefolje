import { projects } from "../data/projects.js";

const container = document.getElementById("project-list");

projects.forEach(project => {
  container.innerHTML += `
    <div class="project-card">
      <img src="${project.image}">
      <h3>${project.title}</h3>
      <p>${project.description}</p>
    </div>
  `;
});
const projects = [
  {
    title: "Portfolio Nettside",
    description: "Laget med HTML, CSS og JavaScript.",
    image: "images/project1.jpg"
  },
  {
    title: "Skoleprosjekt App",
    description: "Interaktiv app laget som skoleoppgave.",
    image: "images/project2.jpg"
  }
];

function renderProjects() {
  const container = document.getElementById("project-list");
  if (!container) return;

  projects.forEach(project => {
    const card = document.createElement("div");
    card.className = "project-card";
    card.innerHTML = `
      <img src="${project.image}">
      <h3>${project.title}</h3>
      <p>${project.description}</p>
    `;
    container.appendChild(card);
  });
}
