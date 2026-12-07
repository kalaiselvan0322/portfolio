"use strict";

const setText = (id, value) => {
  document.getElementById(id).textContent = value;
};

const element = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};

const addTags = (container, tags) => {
  tags.forEach((tag) => container.append(element("span", "tag", tag)));
};

const safeUrl = (value, allowRelative = false) => {
  if (!value) return null;
  try {
    const url = new URL(value, document.baseURI);
    if (allowRelative && url.protocol === "file:" && !/^(?:[a-z][a-z\d+.-]*:|[\\/]{2})/i.test(value)) {
      return value;
    }
    if (url.protocol === "https:" || url.protocol === "http:") {
      if (allowRelative || /^https?:\/\//i.test(value)) return value;
    }
  } catch (error) {
    console.error("Invalid portfolio link:", value, error);
    return null;
  }
  console.error("Unsupported portfolio link:", value);
  return null;
};

const link = (label, href, className, newTab = false) => {
  const node = element("a", className, label);
  node.href = href;
  if (newTab || /^https?:\/\//i.test(href)) {
    node.target = "_blank";
    node.rel = "noopener noreferrer";
  }
  return node;
};

const renderEntries = (id, entries) => {
  const container = document.getElementById(id);
  if (!entries.length) {
    container.append(element("p", "empty-state", "Details coming soon."));
    return;
  }
  entries.forEach((entry) => {
    const article = element("article", "entry");
    const content = element("div", "entry-content");
    article.append(element("p", "entry-period", entry.period));
    content.append(element("h3", "", entry.title));
    content.append(element("p", "entry-org", entry.organization));
    if (entry.score) content.append(element("p", "entry-score", entry.score));
    content.append(element("p", "entry-description", entry.description));
    if (entry.tags && entry.tags.length) {
      const tags = element("div", "tags");
      addTags(tags, entry.tags);
      content.append(tags);
    }
    article.append(content);
    container.append(article);
  });
};

setText("name", portfolio.name);
setText("initials", portfolio.initials);
setText("role", portfolio.role);
setText("availability", portfolio.availability);
setText("intro", portfolio.intro);
setText("headline", portfolio.headline);
setText("about-text", portfolio.about);
setText("contact-text", portfolio.contact);
setText("year", new Date().getFullYear());
document.title = `${portfolio.name} | Portfolio`;
addTags(document.getElementById("skills"), portfolio.skills);
renderEntries("experience-list", portfolio.experience);
renderEntries("education-list", portfolio.education);

const projects = document.getElementById("project-list");
if (!portfolio.projects.length) {
  projects.append(element("p", "empty-state", "Projects coming soon."));
}
portfolio.projects.forEach((project) => {
  const card = element("article", "project");
  card.append(element("h3", "", project.title));
  card.append(element("p", "project-description", project.description));
  if (project.tags && project.tags.length) {
    const tags = element("div", "tags");
    addTags(tags, project.tags);
    card.append(tags);
  }
  const url = safeUrl(project.url);
  if (url) card.append(link("View project ↗", url, "project-link"));
  projects.append(card);
});

const certificates = document.getElementById("certificate-list");
if (!portfolio.certificates.length) {
  certificates.append(element("p", "empty-state", "Details coming soon."));
}
portfolio.certificates.forEach((certificate, index) => {
  const card = element("article", "certificate");
  const top = element("div", "certificate-top");
  top.append(element("span", "certificate-icon", "✳"), element("span", "", String(index + 1).padStart(2, "0")));
  card.append(top, element("h3", "", certificate.title));
  card.append(element("p", "certificate-issuer", certificate.issuer));
  const bottom = element("div", "certificate-bottom");
  bottom.append(element("span", "", certificate.year));
  const url = safeUrl(certificate.url, true);
  if (url) {
    const certificateLink = link("View certificate ↗", url, "certificate-link", true);
    certificateLink.setAttribute("aria-label", `View ${certificate.title} certificate (opens in a new tab)`);
    bottom.append(certificateLink);
  }
  card.append(bottom);
  certificates.append(card);
});

const profileLinks = document.getElementById("profile-links");
const contactLinks = document.getElementById("contact-links");
if (portfolio.links.email) {
  const email = `mailto:${portfolio.links.email}`;
  profileLinks.append(link("Email ↗", email, "profile-link"));
  contactLinks.append(link("Say hello ↗", email, "contact-button"));
}
[
  ["LinkedIn", portfolio.links.linkedin],
  ["GitHub", portfolio.links.github]
].forEach(([label, value]) => {
  const url = safeUrl(value);
  if (url) {
    profileLinks.append(link(`${label} ↗`, url, "profile-link"));
    contactLinks.append(link(`${label} ↗`, url, "contact-social"));
  }
});

const navigationLinks = [...document.querySelectorAll(".navigation a")];
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navigationLinks.forEach((item) => {
        const active = item.getAttribute("href") === `#${entry.target.id}`;
        item.classList.toggle("active", active);
        if (active) item.setAttribute("aria-current", "location");
        else item.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-25% 0px -65% 0px" });
  document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
}
