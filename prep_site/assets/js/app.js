(function () {
  const data = window.PREP_DATA;
  const state = {
    phase: data.phases[0].id,
    topic: data.topics[0].id,
    pattern: data.patterns[0].id,
    company: data.companies[0].id,
    topicFilter: "all",
    resourceFilter: "all"
  };

  const $ = (selector) => document.querySelector(selector);

  function list(items) {
    return `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
  }

  function tags(items) {
    return items.map((item) => `<span class="tag">${item}</span>`).join("");
  }

  function buttonClass(active) {
    return active ? "active" : "";
  }

  function renderPhases() {
    const rail = $("#phaseRail");
    rail.innerHTML = data.phases.map((phase, index) => `
      <button class="phase-step ${buttonClass(phase.id === state.phase)}" type="button" data-phase="${phase.id}">
        <span class="phase-number">${String(index + 1).padStart(2, "0")}</span>
        <span>
          <strong>${phase.title}</strong>
          <small>${phase.dates}</small>
        </span>
      </button>
    `).join("");

    rail.querySelectorAll("[data-phase]").forEach((button) => {
      button.addEventListener("click", () => {
        state.phase = button.dataset.phase;
        renderPhases();
      });
    });

    const phase = data.phases.find((item) => item.id === state.phase);
    $("#phaseDetails").innerHTML = `
      <p class="panel-kicker">${phase.label} / ${phase.dates}</p>
      <h3>${phase.title}</h3>
      <p class="lead">${phase.outcome}</p>
      <div class="mini-meta">
        <span>${phase.load}</span>
      </div>
      <h4>Focus</h4>
      ${list(phase.focus)}
      <h4>Proof To Move On</h4>
      ${list(phase.proof)}
      <div class="warning"><strong>Avoid:</strong> ${phase.avoid}</div>
    `;
  }

  function renderTopicFilters() {
    document.querySelectorAll("[data-filter]").forEach((button) => {
      button.classList.toggle("active", button.dataset.filter === state.topicFilter);
      button.addEventListener("click", () => {
        state.topicFilter = button.dataset.filter;
        const visible = filteredTopics();
        if (!visible.some((topic) => topic.id === state.topic)) {
          state.topic = visible[0].id;
        }
        renderTopics();
        renderTopicFilters();
      });
    });
  }

  function filteredTopics() {
    return data.topics.filter((topic) => state.topicFilter === "all" || topic.group === state.topicFilter);
  }

  function renderTopics() {
    const topics = filteredTopics();
    $("#topicGrid").innerHTML = topics.map((topic) => `
      <button class="topic-card ${buttonClass(topic.id === state.topic)}" type="button" data-topic="${topic.id}">
        <span class="topic-group">${topic.group}</span>
        <strong>${topic.title}</strong>
        <small>${topic.level}</small>
      </button>
    `).join("");

    $("#topicGrid").querySelectorAll("[data-topic]").forEach((button) => {
      button.addEventListener("click", () => {
        state.topic = button.dataset.topic;
        renderTopics();
      });
    });

    const topic = data.topics.find((item) => item.id === state.topic) || topics[0];
    $("#topicDetails").innerHTML = `
      <p class="panel-kicker">${topic.group} / ${topic.level}</p>
      <h3>${topic.title}</h3>
      <p class="lead">${topic.summary}</p>
      <h4>Master</h4>
      ${list(topic.master)}
      <h4>How To Make It Stick</h4>
      ${list(topic.how)}
      <div class="click-box"><strong>Click model:</strong> ${topic.click}</div>
      <div class="proof-box"><strong>Proof:</strong> ${topic.proof}</div>
    `;
  }

  function renderPatterns() {
    $("#patternList").innerHTML = data.patterns.map((pattern) => `
      <button class="pattern-button ${buttonClass(pattern.id === state.pattern)}" type="button" data-pattern="${pattern.id}">
        <strong>${pattern.title}</strong>
        <span>${pattern.trigger}</span>
      </button>
    `).join("");

    $("#patternList").querySelectorAll("[data-pattern]").forEach((button) => {
      button.addEventListener("click", () => {
        state.pattern = button.dataset.pattern;
        renderPatterns();
      });
    });

    const pattern = data.patterns.find((item) => item.id === state.pattern);
    $("#patternDetails").innerHTML = `
      <p class="panel-kicker">Pattern trigger</p>
      <h3>${pattern.title}</h3>
      <p class="lead">${pattern.idea}</p>
      <h4>Why It Works</h4>
      ${list(pattern.why)}
      <h4>Template</h4>
      <pre><code>${pattern.template.join("\n")}</code></pre>
      <div class="proof-box"><strong>Drill:</strong> ${pattern.drill}</div>
    `;
  }

  function renderRetention() {
    $("#retentionGrid").innerHTML = data.retention.map((item) => `
      <article class="retention-card">
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </article>
    `).join("");
  }

  function renderWeekly() {
    $("#weeklyGrid").innerHTML = data.weekly.map((week) => `
      <article class="weekly-card">
        <p class="panel-kicker">${week.subtitle}</p>
        <h3>${week.title}</h3>
        ${list(week.allocation)}
        <div class="proof-box"><strong>Rule:</strong> ${week.rule}</div>
      </article>
    `).join("");

    $("#promptBank").innerHTML = data.promptBank.map((section) => `
      <article class="prompt-card">
        <h3>${section.title}</h3>
        <div class="prompt-list">
          ${section.prompts.map((prompt) => `<span>${prompt}</span>`).join("")}
        </div>
      </article>
    `).join("");
  }

  function renderResourceFilters() {
    document.querySelectorAll("[data-resource-filter]").forEach((button) => {
      button.classList.toggle("active", button.dataset.resourceFilter === state.resourceFilter);
      button.addEventListener("click", () => {
        state.resourceFilter = button.dataset.resourceFilter;
        renderResourceFilters();
        renderResources();
      });
    });
  }

  function renderResources() {
    const resources = data.resources.filter((resource) => state.resourceFilter === "all" || resource.type.includes(state.resourceFilter));
    $("#resourceGrid").innerHTML = resources.map((resource) => `
      <article class="resource-card">
        <div>${tags([resource.track].concat(resource.type))}</div>
        <h3><a href="${resource.url}" target="_blank" rel="noreferrer">${resource.title}</a></h3>
        <p>${resource.note}</p>
      </article>
    `).join("");
  }

  function renderProjects() {
    $("#projectGrid").innerHTML = data.projects.map((project) => `
      <article class="project-card">
        <span class="tag">${project.tag}</span>
        <h3>${project.title}</h3>
        <p>${project.value}</p>
        <h4>Hard Parts</h4>
        ${list(project.hardParts)}
        <div class="proof-box"><strong>Proof:</strong> ${project.proof}</div>
      </article>
    `).join("");
  }

  function renderBehavioral() {
    $("#behavioralBoard").innerHTML = data.behavioral.map((section) => `
      <article class="behavior-card">
        <h3>${section.title}</h3>
        ${list(section.items)}
      </article>
    `).join("");
  }

  function renderCompanies() {
    $("#companyTabs").innerHTML = data.companies.map((company) => `
      <button class="${buttonClass(company.id === state.company)}" type="button" data-company="${company.id}" role="tab">
        ${company.name}
      </button>
    `).join("");

    $("#companyTabs").querySelectorAll("[data-company]").forEach((button) => {
      button.addEventListener("click", () => {
        state.company = button.dataset.company;
        renderCompanies();
      });
    });

    const company = data.companies.find((item) => item.id === state.company);
    $("#companyDetails").innerHTML = `
      <p class="panel-kicker">${company.target}</p>
      <h3>${company.name}</h3>
      <h4>What Wins</h4>
      ${list(company.wins)}
      <div class="click-box"><strong>Prep bias:</strong> ${company.prepBias}</div>
      <div class="warning"><strong>Downlevel risk:</strong> ${company.downlevelRisk}</div>
    `;
  }

  function boot() {
    renderPhases();
    renderTopicFilters();
    renderTopics();
    renderPatterns();
    renderRetention();
    renderWeekly();
    renderResourceFilters();
    renderResources();
    renderProjects();
    renderBehavioral();
    renderCompanies();
  }

  boot();
})();
