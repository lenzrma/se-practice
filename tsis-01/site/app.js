(function () {
  "use strict";

  const SUPPORTED_LANGS = ["kk", "ru", "en"];
  const VALID_TABS = ["home", "about", "works", "skills", "contact"];

  let currentLang = "en";
  let currentTab = "home";
  let audioCtx = null;
  let chimeTimer = null;
  let isPlaying = false;

  const $ = (id) => document.getElementById(id);

  function getInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    if (SUPPORTED_LANGS.includes(urlLang)) return urlLang;

    const saved = localStorage.getItem("kuralay_lang");
    if (SUPPORTED_LANGS.includes(saved)) return saved;

    return "en";
  }

  function getInitialTab() {
    const hash = window.location.hash.replace("#", "");
    return VALID_TABS.includes(hash) ? hash : "home";
  }

  function setLanguage(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) return;
    currentLang = lang;
    localStorage.setItem("kuralay_lang", lang);
    document.documentElement.setAttribute("lang", lang);

    const t = window.SITE_TRANSLATIONS[lang];
    if (!t) return;

    document.title = t.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t.meta.description);

    // Topbar & Hero
    $("topbar-brand").textContent = t.topbar.brand;
    $("topbar-est").textContent = t.topbar.est;
    $("hero-name").textContent = t.hero.name;
    $("hero-tagline").textContent = t.hero.tagline;

    // Sidebar
    $("sidebar-avatar").setAttribute("alt", t.sidebar.avatarAlt);
    $("sidebar-about-title").querySelector(".heading-text").textContent = t.sidebar.aboutTitle;
    $("role-1").textContent = t.sidebar.role1;
    $("role-2").textContent = t.sidebar.role2;
    $("sidebar-interests-title").querySelector(".heading-text").textContent = t.sidebar.interestsTitle;

    const interestsList = $("interests-list");
    interestsList.innerHTML = "";
    t.sidebar.interests.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      interestsList.appendChild(li);
    });

    // Navigation
    $("nav-home").textContent = t.nav.home;
    $("nav-about").textContent = t.nav.about;
    $("nav-works").textContent = t.nav.works;
    $("nav-skills").textContent = t.nav.skills;
    $("nav-contact").textContent = t.nav.contact;

    // Home
    $("home-heading").textContent = t.home.heading;
    $("home-lead").textContent = t.home.lead;
    $("home-quote").textContent = t.home.quote;
    $("home-intro-title").textContent = t.home.introTitle;
    $("home-intro-text").textContent = t.home.introText;
    $("home-cta").textContent = t.home.cta;
    $("home-angel-img").setAttribute("alt", t.home.angelAlt);

    // About + Piano Gallery
    $("about-heading").textContent = t.about.heading;
    $("about-edu-title").textContent = t.about.eduTitle;
    $("about-edu-text").textContent = t.about.eduText;
    $("about-creative-title").textContent = t.about.creativeTitle;
    $("about-creative-text").textContent = t.about.creativeText;
    $("about-plans-title").textContent = t.about.plansTitle;
    $("about-plans-text").textContent = t.about.plansText;
    $("about-privacy-title").textContent = t.about.privacyTitle;
    $("about-privacy-text").textContent = t.about.privacyText;
    $("about-gallery-title").textContent = t.about.galleryTitle;
    $("about-piano-1").setAttribute("alt", t.about.piano1Alt);
    $("about-piano-2").setAttribute("alt", t.about.piano2Alt);

    // Works (2 Medivoria images)
    $("works-heading").textContent = t.works.heading;
    $("works-badge").textContent = t.works.featuredBadge;
    $("works-medivoria-title").textContent = t.works.medivoriaTitle;
    $("works-medivoria-img-1").setAttribute("alt", t.works.medivoriaImgAlt + " 1");
    $("works-medivoria-img-2").setAttribute("alt", t.works.medivoriaImgAlt + " 2");
    $("works-medivoria-desc").textContent = t.works.medivoriaDesc;
    const specsList = $("works-medivoria-specs");
    specsList.innerHTML = "";
    t.works.medivoriaSpecs.forEach((spec) => {
      const li = document.createElement("li");
      li.textContent = spec;
      specsList.appendChild(li);
    });
    $("works-tech-label").textContent = t.works.techLabel;
    $("works-tech-value").textContent = t.works.techValue;

    // Skills
    $("skills-heading").textContent = t.skills.heading;
    const skillsContainer = $("skills-container");
    skillsContainer.innerHTML = "";
    t.skills.groups.forEach((group) => {
      const card = document.createElement("article");
      card.className = "skill-card";
      const h3 = document.createElement("h3");
      h3.className = "card-title";
      h3.textContent = group.title;
      card.appendChild(h3);

      const ul = document.createElement("ul");
      ul.className = "skill-list";
      group.items.forEach((skillName) => {
        const li = document.createElement("li");
        li.textContent = skillName;
        ul.appendChild(li);
      });
      card.appendChild(ul);
      skillsContainer.appendChild(card);
    });

    // Contact
    $("contact-heading").textContent = t.contact.heading;
    $("contact-desc").textContent = t.contact.desc;
    $("contact-email-label").textContent = t.contact.emailLabel;
    $("contact-github-label").textContent = t.contact.githubLabel;
    $("contact-form-title").textContent = t.contact.formTitle;
    $("label-name").textContent = t.contact.nameLabel;
    $("input-name").setAttribute("placeholder", t.contact.namePlaceholder);
    $("label-email").textContent = t.contact.emailInputLabel;
    $("input-email").setAttribute("placeholder", t.contact.emailPlaceholder);
    $("label-message").textContent = t.contact.messageLabel;
    $("input-message").setAttribute("placeholder", t.contact.messagePlaceholder);
    $("contact-submit").textContent = t.contact.submitBtn;

    // Footer
    $("player-track-name").textContent = t.footer.track;
    $("footer-email").textContent = t.footer.email;
    $("footer-github").textContent = t.footer.github;
    $("player-toggle").setAttribute("title", isPlaying ? t.footer.pause : t.footer.play);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    clearFormMessages();
  }

  function setTab(tabName) {
    if (!VALID_TABS.includes(tabName)) return;
    currentTab = tabName;

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle("is-active", active);
      if (active) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    document.querySelectorAll(".tab-panel").forEach((panel) => {
      const active = panel.dataset.panel === tabName;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });

    if (window.location.hash !== `#${tabName}`) {
      history.replaceState(null, "", `#${tabName}`);
    }
  }

  function clearFormMessages() {
    $("error-name").textContent = "";
    $("error-email").textContent = "";
    $("error-message").textContent = "";
    $("form-status").textContent = "";
  }

  function handleFormSubmit(event) {
    event.preventDefault();
    clearFormMessages();

    const t = window.SITE_TRANSLATIONS[currentLang].contact;
    const name = $("input-name").value.trim();
    const email = $("input-email").value.trim();
    const message = $("input-message").value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let valid = true;
    if (name.length < 2) {
      $("error-name").textContent = t.errName;
      valid = false;
    }
    if (!emailRegex.test(email)) {
      $("error-email").textContent = t.errEmail;
      valid = false;
    }
    if (message.length < 10) {
      $("error-message").textContent = t.errMessage;
      valid = false;
    }

    if (valid) {
      $("form-status").textContent = t.successMsg;
      $("contact-form").reset();
    }
  }

  function playSoftNote(freq) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.035, audioCtx.currentTime + 0.18);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 2.4);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 2.5);
  }

  function toggleAmbientPlayer() {
    const t = window.SITE_TRANSLATIONS[currentLang].footer;
    const btn = $("player-toggle");
    const icon = $("player-icon");

    if (!isPlaying) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = audioCtx || new AudioContext();
        const notes = [196.0, 233.08, 293.66, 392.0, 311.13, 261.63];
        let step = 0;
        playSoftNote(notes[0]);
        chimeTimer = window.setInterval(() => {
          step = (step + 1) % notes.length;
          playSoftNote(notes[step]);
        }, 1900);
      }
      isPlaying = true;
      icon.textContent = "❚❚";
      btn.setAttribute("aria-pressed", "true");
      btn.setAttribute("title", t.pause);
    } else {
      window.clearInterval(chimeTimer);
      isPlaying = false;
      icon.textContent = "▶";
      btn.setAttribute("aria-pressed", "false");
      btn.setAttribute("title", t.play);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
    });

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => setTab(btn.dataset.tab));
    });

    $("home-cta").addEventListener("click", () => setTab("about"));
    $("contact-form").addEventListener("submit", handleFormSubmit);
    $("player-toggle").addEventListener("click", toggleAmbientPlayer);

    window.addEventListener("hashchange", () => {
      setTab(getInitialTab());
    });

    setLanguage(getInitialLang());
    setTab(getInitialTab());
  });
})();
