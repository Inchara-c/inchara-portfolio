$(function () {
  const P = window.PORTFOLIO;

  /* ---------- 1. Fill single values: <span data-bind="name"> ---------- */
  $("[data-bind]").each(function () {
    const value = P[$(this).data("bind")];
    if (value !== undefined) $(this).text(value);
  });

  $("[data-mailto]").attr("href", "mailto:" + P.email);
  $("[data-link='linkedin']").attr("href", P.linkedin);
  $("[data-link='github']").attr("href", P.github);

  /* ---------- 2. Render lists from data ---------- */
  P.highlights.forEach(h =>
    $("#highlights").append(
      `<div class="card stat reveal"><h3>${h.label}</h3><p>${h.value}</p></div>`
    )
  );

  P.education.forEach(e =>
    $("#edu-body").append(
      `<tr><td>${e.qualification}</td><td>${e.institution}</td><td>${e.year}</td></tr>`
    )
  );

  P.skills.forEach(s =>
    $("#skills-list").append(
      `<div class="skill">
         <div class="skill-head"><span>${s.name}</span><span>${s.level}%</span></div>
         <div class="bar" data-level="${s.level}"><span></span></div>
       </div>`
    )
  );

  P.bio.forEach(([label, value]) =>
    $("#bio-body").append(`<tr><th>${label}</th><td>${value}</td></tr>`)
  );

  P.projects.forEach(p => {
    $("#projects-list").append(
      `<div class="card reveal">
         <h3>${p.title}</h3>
         <p>${p.desc}</p>
         <p>${p.tech.map(t => `<span class="tag">${t}</span>`).join("")}</p>
         <a class="btn alt" href="${p.repo}" target="_blank" rel="noopener">GitHub</a>
         <a class="btn" href="${p.demo}" target="_blank" rel="noopener">Live Demo</a>
       </div>`
    );
    $("#resume-projects").append(
      `<tr><td>${p.title}</td><td>${p.desc}</td><td>${p.tech.join(", ")}</td></tr>`
    );
  });

  P.certifications.forEach(c => $("#cert-list").append(`<li>${c}</li>`));
  P.achievements.forEach(a => $("#ach-list").append(`<li>${a}</li>`));

  /* ---------- 3. Animate XP bars ---------- */
  $(".bar").each(function () {
    const level = $(this).data("level");
    $(this).find("span").css("width", level + "%");
  });

  /* ---------- 4. Mobile menu ---------- */
  $(".menu-toggle").on("click", () => $(".nav-links").toggleClass("open"));

  /* ---------- 5. Highlight current page in nav ---------- */
  const page = location.pathname.split("/").pop() || "index.html";
  $(".nav-links a").each(function () {
    if ($(this).attr("href") === page) $(this).addClass("active");
  });

  /* ---------- 6. Light / dark theme (remembered) ---------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    $(".theme-toggle").text(theme === "light" ? "☀ LIGHT" : "🌙 DARK");
  }
  applyTheme(localStorage.getItem("theme") || "dark");

  $(".theme-toggle").on("click", function () {
    const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    localStorage.setItem("theme", next);
    applyTheme(next);
  });

  /* ---------- 7. Contact form validation (jQuery) ---------- */
  $("#contact-form").on("submit", function (e) {
    e.preventDefault();
    $(".error").text("");
    $("#form-success").text("");

    const name = $.trim($("#name").val());
    const email = $.trim($("#email").val());
    const subject = $.trim($("#subject").val());
    const message = $.trim($("#message").val());
    let valid = true;

    if (!name) { $("#err-name").text("Name is required."); valid = false; }
    if (!email) {
      $("#err-email").text("Email is required."); valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      $("#err-email").text("Enter a valid email address."); valid = false;
    }
    if (!subject) { $("#err-subject").text("Subject is required."); valid = false; }
    if (!message) {
      $("#err-message").text("Message is required."); valid = false;
    } else if (message.length < 10) {
      $("#err-message").text("Message must be at least 10 characters."); valid = false;
    }

    if (valid) {
      $("#form-success").text("Message ready! (Not yet connected to an email service.)");
      this.reset();
    }
  });
});
