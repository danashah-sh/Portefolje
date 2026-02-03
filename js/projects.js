function loadProjects() {
  const container = document.querySelector(".main");

  container.innerHTML = `<h1>Mine Prosjekter</h1>`;

  projects.forEach(p => {
    container.innerHTML += `
      <div class="card">
        <h3>${p.title}</h3>
        <p>${p.description}</p>
      </div>
    `;
  });
}
const projects = [
  {
    title: "Portfolio Nettside",
    description: "Laget med HTML, CSS og JavaScript"
  },
  {
    title: "Skole App",
    description: "Interaktiv app laget som skoleprosjekt"
  }
];
