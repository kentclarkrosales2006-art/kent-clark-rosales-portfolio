const DATA_URL = "data/portfolio.json";

const $ = (selector, root = document) => root.querySelector(selector);
const createElement = (tag, className, text) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
};

async function loadPortfolio() {
  const loading = $("#loading-state");
  const error = $("#error-state");
  const content = $("#portfolio-content");
  loading.hidden = false;
  error.hidden = true;
  content.hidden = true;

  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`Could not load portfolio data (HTTP ${response.status}).`);
    }
    const data = await response.json();
    renderPortfolio(data);
    loading.hidden = true;
    content.hidden = false;
  } catch (err) {
    console.error("Portfolio loading error:", err);
    loading.hidden = true;
    error.hidden = false;
  }
}

function renderPortfolio(data) {
  const person = data.personalInfo;
  document.title = `${person.name} | ${person.role}`;
  document.querySelectorAll('[data-personal="name"]').forEach(node => node.textContent = person.name.toUpperCase());

  $("#hero-name").textContent = person.name;
  $("#hero-role").textContent = person.role;
  $("#hero-tagline").textContent = person.tagline;
  $("#hero-location").textContent = person.location;
  $("#profile-image").src = person.profileImage;
  $("#profile-image").alt = `Portrait of ${person.name}`;
  $("#about-copy").textContent = person.about;
  $("#about-goal").textContent = person.goal;

  const interests = $("#interest-list");
  interests.replaceChildren();
  person.interests.forEach(item => interests.append(createElement("span", "", item)));

  renderSkills(data.skills);
  renderProjects(data.projects);
  renderEducation(data.education);
  renderSocialLinks(data.socialLinks, person.email);
  $("#contact-email").textContent = person.email;
  $("#contact-email").href = `mailto:${person.email}`;
  $("#email-button").href = `mailto:${person.email}`;
  $("#footer-copy").textContent = data.footer.copyright;
}

function renderSkills(skills) {
  const container = $("#skills-grid");
  container.replaceChildren();
  skills.forEach((group, index) => {
    const card = createElement("article", "skill-card");
    card.append(createElement("span", "skill-number", `0${index + 1}`));
    card.append(createElement("h3", "", group.category));
    const items = createElement("div", "skill-items");
    group.items.forEach(skill => items.append(createElement("span", "", skill)));
    card.append(items);
    container.append(card);
  });
}

function renderProjects(projects) {
  const filters = $("#project-filters");
  const container = $("#projects-grid");
  const categories = ["All", ...new Set(projects.map(project => project.category))];
  filters.replaceChildren();
  categories.forEach(category => {
    const button = createElement("button", "filter-button", category);
    button.type = "button";
    button.setAttribute("aria-pressed", String(category === "All"));
    button.addEventListener("click", () => {
      filters.querySelectorAll("button").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
      renderProjectCards(projects, category);
    });
    filters.append(button);
  });
  renderProjectCards(projects, "All");
}

function renderProjectCards(projects, category) {
  const container = $("#projects-grid");
  container.replaceChildren();
  const visibleProjects = category === "All" ? projects : projects.filter(project => project.category === category);
  visibleProjects.forEach((project, index) => {
    const card = createElement("article", "project-card");
    const imageWrap = createElement("div", "project-image");
    const image = createElement("img");
    image.src = project.image;
    image.alt = `${project.title} project preview`;
    image.loading = "lazy";
    imageWrap.append(image);

    const body = createElement("div", "project-body");
    const topline = createElement("div", "project-topline");
    topline.append(createElement("span", "project-category", project.category.toUpperCase()));
    topline.append(createElement("span", "project-index", `PROJECT 0${index + 1}`));
    body.append(topline, createElement("h3", "", project.title), createElement("p", "", project.description));

    const technologies = createElement("div", "tech-list");
    project.technologies.forEach(technology => technologies.append(createElement("span", "", technology)));
    body.append(technologies);

    const link = createElement("a", "project-link", "VIEW SOURCE CODE ↗");
    link.href = project.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    body.append(link);
    card.append(imageWrap, body);
    container.append(card);
  });
}

function renderEducation(records) {
  const container = $("#education-list");
  container.replaceChildren();
  records.forEach(record => {
    const item = createElement("article", "education-item");
    item.append(createElement("div", "education-date", record.dates));
    const details = createElement("div");
    details.append(createElement("h3", "", record.institution));
    details.append(createElement("strong", "", record.program));
    details.append(createElement("p", "", record.description));
    item.append(details);
    container.append(item);
  });
}

function renderSocialLinks(links) {
  const container = $("#social-links");
  container.replaceChildren();
  links.forEach(linkData => {
    const link = createElement("a");
    link.href = linkData.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.append(createElement("span", "", linkData.label), createElement("span", "", "↗"));
    container.append(link);
  });
}

// Additional interaction 1: responsive mobile navigation.
const menuToggle = $("#menu-toggle");
const navLinks = $("#nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}));

// Additional interaction 2: dark/light theme toggle, saved for this browser session.
const themeToggle = $("#theme-toggle");
themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light-theme");
  themeToggle.textContent = isLight ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
});

// Additional interaction 3: project category filters are rendered from JSON categories.
// Additional interaction 4: back-to-top link and scroll visibility.
const backTop = $("#back-top");
window.addEventListener("scroll", () => {
  backTop.style.opacity = window.scrollY > 500 ? "1" : ".55";
}, { passive: true });

// Additional interaction 5: active navigation section indicator.
const observedSections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.querySelectorAll("a").forEach(link => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  observedSections.forEach(section => observer.observe(section));
}

$("#retry-button").addEventListener("click", loadPortfolio);
loadPortfolio();
