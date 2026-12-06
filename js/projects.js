(function () {
  if (!Array.isArray(window.PROJECTS)) {
    console.error("Project data is missing or invalid.");
    return;
  }

  const projects = window.PROJECTS;
  const featuredGrid = document.getElementById("featured-projects");
  const projectsGrid = document.getElementById("projects-grid");
  const projectsList = document.getElementById("projects-list");
  const detail = document.getElementById("project-detail");

  function element(tagName, className, text) {
    const node = document.createElement(tagName);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function createCard(project) {
    const card = element("article", "card project-card");
    card.appendChild(element("span", "badge", project.category));
    card.appendChild(element("h3", "", project.title));
    card.appendChild(element("p", "", project.summary));

    const tags = element("div", "tags");
    project.technologies.forEach((technology) => {
      tags.appendChild(element("span", "tag", technology));
    });
    card.appendChild(tags);

    const link = element("a", "btn btn-outline project-link", "مشاهده جزئیات");
    link.href = `projects.html?project=${encodeURIComponent(project.id)}`;
    card.appendChild(link);
    return card;
  }

  function createDetail(project) {
    detail.replaceChildren();

    const card = element("div", "card project-detail-card");
    const header = element("div", "project-detail-header");
    const heading = document.createElement("div");
    heading.appendChild(element("span", "badge", project.category));
    heading.appendChild(element("h1", "", project.title));

    const backLink = element("a", "btn btn-outline", "بازگشت به پروژه‌ها");
    backLink.href = "projects.html";
    header.append(heading, backLink);

    card.appendChild(header);
    card.appendChild(element("p", "project-detail-description", project.description));

    const content = element("div", "project-detail-content");
    const features = document.createElement("section");
    features.appendChild(element("h2", "", "ویژگی‌ها"));
    const featureList = element("ul", "project-feature-list");
    project.features.forEach((feature) => {
      featureList.appendChild(element("li", "", feature));
    });
    features.appendChild(featureList);

    const technologySection = document.createElement("section");
    technologySection.appendChild(element("h2", "", "فناوری‌ها"));
    const tags = element("div", "tags");
    project.technologies.forEach((technology) => {
      tags.appendChild(element("span", "tag", technology));
    });
    technologySection.appendChild(tags);
    content.append(features, technologySection);
    card.appendChild(content);

    const links = element("div", "project-detail-links");
    project.links.forEach((projectLink) => {
      const link = element("a", "btn btn-primary", projectLink.label);
      link.href = projectLink.href;
      if (projectLink.external) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      links.appendChild(link);
    });
    card.appendChild(links);
    detail.appendChild(card);
  }

  function showNotFound() {
    detail.replaceChildren();
    const card = element("div", "card project-detail-card project-not-found");
    card.appendChild(element("h1", "", "پروژه پیدا نشد"));
    card.appendChild(element("p", "", "این پروژه در فهرست موجود نیست یا پیوند آن نادرست است."));
    const backLink = element("a", "btn btn-primary", "مشاهده همه پروژه‌ها");
    backLink.href = "projects.html";
    card.appendChild(backLink);
    detail.appendChild(card);
    document.title = "پروژه پیدا نشد | MASHRACE.IR";
  }

  if (featuredGrid) {
    projects.slice(0, 3).forEach((project) => featuredGrid.appendChild(createCard(project)));
  }

  if (projectsGrid) {
    projects.forEach((project) => projectsGrid.appendChild(createCard(project)));
  }

  if (projectsList && detail) {
    const selectedId = new URLSearchParams(window.location.search).get("project");
    if (selectedId) {
      const selectedProject = projects.find((project) => project.id === selectedId);
      projectsList.hidden = true;
      detail.hidden = false;

      if (selectedProject) {
        createDetail(selectedProject);
        document.title = `${selectedProject.title} | پروژه‌ها | MASHRACE.IR`;
      } else {
        showNotFound();
      }
    }
  }
})();
