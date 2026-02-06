const app = document.getElementById("app");
const menuButtons = document.querySelectorAll(".menu button");

function loadHome() {
  app.innerHTML = `
    <section class="hero">
      <div class="hero-text">
        <h4>Informasjonsteknologi student</h4>
        <h1>Dana Shahein</h1>
        <p>VG2 IT-student med fokus på frontend-utvikling og UI/UX-design.</p>
        <div class="hero-actions">
          <button class="primary" id="toProjects">Se prosjekter</button>
          <button class="secondary" id="toContact">Kontakt meg</button>
        </div>
      </div>
      <div class="hero-image">
        <img src="images/profile.jpg" alt="Profilbilde">
      </div>
    </section>
  `;

  document.getElementById("toProjects").addEventListener("click", loadProjects);
  document.getElementById("toContact").addEventListener("click", loadContact);
}

function loadProjects() {
  let html = `<h1>Mine Prosjekter</h1><div class="project-grid">`;

  projects.forEach(p => {
    html += `
      <div class="project-card">
        <h3>${p.title}</h3>
        <p>${p.description}</p>
      </div>`;
  });

  html += `</div>`;
  app.innerHTML = html;
}

function loadContact() {
  app.innerHTML = `
    <h1>Kontakt</h1>
    <div class="contact-card">
      <p><strong>Email:</strong> danashahein@icloud.com</p>
      <p><strong>Telefon:</strong> 412 18 859</p>
    </div>
  `;
}

menuButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const page = btn.dataset.page;
    if (page === "home") loadHome();
    if (page === "projects") loadProjects();
    if (page === "contact") loadContact();
  });
});

loadHome();
