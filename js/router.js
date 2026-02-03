function loadHome() {
  document.querySelector(".main").innerHTML = `
    <div class="text">
      <h4>Frontend Developer</h4>
      <h1>Ditt Navn</h1>
      <p>Jeg lager moderne og brukervennlige nettsider.</p>
      <div class="buttons">
        <button class="primary" onclick="loadProjects()">Prosjekter</button>
        <button class="secondary" onclick="loadContact()">Kontakt</button>
      </div>
    </div>
    <div class="profile-pic">
      <img src="images/profile.jpg">
    </div>
  `;
}
