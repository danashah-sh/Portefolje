function loadHome() {
  document.getElementById("app").innerHTML = `
    <section class="hero">
      <div>
        <h4>Informasjonsteknologi</h4>
        <h1>Dana Shahein</h1>
        <p>VG2 IT-student med fokus på frontend og UI/UX design.</p>

        <div class="cards">
          <div class="info-card">💻 Frontend</div>
          <div class="info-card">🎨 UI/UX</div>
          <div class="info-card">⚡ Interaktivitet</div>
        </div>
      </div>

      <div class="hero-image">
        <img src="images/profile.jpg">
      </div>
    </section>
  `;
}

function loadProjects() {
  document.getElementById("app").innerHTML = `
    <h1>Mine Prosjekter</h1>
    <div id="project-list" class="project-grid"></div>
  `;
  renderProjects();
}

function loadContact() {
  document.getElementById("app").innerHTML = `
    <h1>Kontakt</h1>
    <p>📧 danashahein@icloud.com</p>
    <p>📱 412 18 859</p>
  `;
}
