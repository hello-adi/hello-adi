/**
 * Projects — stamp wall with full-width detail panel.
 * Data: data/projects.json
 */
(function () {
  var list = document.getElementById("projects-grid");
  var filtersEl = document.getElementById("project-filters");
  var statusEl = document.getElementById("projects-status");
  if (!list || !filtersEl) return;

  var FILTERS = [
    { id: "all", label: "All" },
    { id: "fun", label: "Fun" },
    { id: "extension", label: "Extensions" },
    { id: "app", label: "Apps" },
    { id: "data", label: "Data" },
    { id: "web", label: "Web" }
  ];

  var STATUS_LABEL = {
    live: "Live",
    wip: "WIP",
    prototype: "Prototype"
  };

  var projects = [];
  var activeFilter = "all";

  function isExternal(url) {
    return /^https?:\/\//i.test(url) || /^mailto:/i.test(url);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function primaryUrl(p) {
    if (p.links && p.links.length && p.links[0].url) return p.links[0].url;
    return "";
  }

  function linkAttrs(url) {
    return isExternal(url) ? ' target="_blank" rel="noopener noreferrer"' : "";
  }

  function tagsHtml(p) {
    return (p.tags || [])
      .map(function (t) {
        return '<span class="tag">' + escapeHtml(t) + "</span>";
      })
      .join("");
  }

  function statusHtml(p) {
    var status = STATUS_LABEL[p.status] || p.status || "";
    if (!status) return "";
    return (
      '<span class="status-badge status-' +
      escapeHtml(p.status) +
      '">' +
      escapeHtml(status) +
      "</span>"
    );
  }

  function linksHtml(p) {
    var url = primaryUrl(p);
    var linkList = p.links && p.links.length ? p.links : [];
    if (!linkList.length && url) {
      linkList = [{ label: "GitHub", url: url }];
    }
    return linkList
      .map(function (link) {
        var sr = isExternal(link.url)
          ? ' <span class="sr-only">(opens in new tab)</span>'
          : "";
        return (
          '<a class="project-link" href="' +
          escapeHtml(link.url) +
          '"' +
          linkAttrs(link.url) +
          ">" +
          escapeHtml(link.label) +
          sr +
          "</a>"
        );
      })
      .join("");
  }

  function iconHtml(p) {
    if (!p.image) {
      return (
        '<span class="project-icon project-icon--empty" aria-hidden="true"></span>'
      );
    }
    return (
      '<img class="project-icon" src="' +
      escapeHtml(p.image) +
      '" alt="" width="96" height="96" loading="lazy" decoding="async" />'
    );
  }

  function sortProjects(arr) {
    var rank = { live: 0, prototype: 1, wip: 2 };
    return arr.slice().sort(function (a, b) {
      var ra = rank[a.status] != null ? rank[a.status] : 9;
      var rb = rank[b.status] != null ? rank[b.status] : 9;
      return ra - rb;
    });
  }

  function filteredProjects() {
    return projects.filter(function (p) {
      if (activeFilter === "all") return true;
      return (p.tags || []).indexOf(activeFilter) !== -1;
    });
  }

  function renderStamps(arr) {
    var sorted = sortProjects(arr);
    var stamps = sorted
      .map(function (p, i) {
        var panelId = "hyb-panel-" + escapeHtml(p.id || String(i));
        var btnId = "hyb-btn-" + escapeHtml(p.id || String(i));
        return (
          '<button type="button" class="stamp-tile" id="' +
          btnId +
          '" aria-expanded="false" aria-controls="' +
          panelId +
          '">' +
          iconHtml(p) +
          '<span class="stamp-title">' +
          escapeHtml(p.title) +
          "</span>" +
          statusHtml(p) +
          '<span class="stamp-chevron" aria-hidden="true">▸</span>' +
          "</button>"
        );
      })
      .join("");

    var panels = sorted
      .map(function (p, i) {
        var panelId = "hyb-panel-" + escapeHtml(p.id || String(i));
        var btnId = "hyb-btn-" + escapeHtml(p.id || String(i));
        return (
          '<div class="stamp-panel" id="' +
          panelId +
          '" role="region" aria-labelledby="' +
          btnId +
          '" hidden>' +
          '<div class="stamp-panel-head">' +
          '<h2 class="stamp-panel-title">' +
          escapeHtml(p.title) +
          "</h2>" +
          '<div class="project-meta">' +
          statusHtml(p) +
          tagsHtml(p) +
          "</div></div>" +
          '<p class="project-blurb">' +
          escapeHtml(p.blurb) +
          "</p>" +
          '<div class="project-links">' +
          linksHtml(p) +
          "</div>" +
          "</div>"
        );
      })
      .join("");

    return (
      '<div class="stamp-wall">' +
      '<div class="stamp-grid">' +
      stamps +
      "</div>" +
      '<div class="stamp-detail">' +
      panels +
      "</div></div>"
    );
  }

  function bindStamps() {
    Array.prototype.forEach.call(
      list.querySelectorAll(".stamp-tile"),
      function (btn) {
        btn.addEventListener("click", function () {
          var expanded = btn.getAttribute("aria-expanded") === "true";
          var panel = document.getElementById(btn.getAttribute("aria-controls"));

          Array.prototype.forEach.call(
            list.querySelectorAll(".stamp-tile"),
            function (other) {
              if (other === btn) return;
              other.setAttribute("aria-expanded", "false");
              other.classList.remove("is-open");
              var op = document.getElementById(
                other.getAttribute("aria-controls")
              );
              if (op) op.hidden = true;
            }
          );

          btn.setAttribute("aria-expanded", expanded ? "false" : "true");
          btn.classList.toggle("is-open", !expanded);

          if (panel) {
            panel.hidden = expanded;
            if (!expanded) {
              try {
                panel.scrollIntoView({ block: "nearest", behavior: "smooth" });
              } catch (e) {
                /* ignore */
              }
            }
          }
        });
      }
    );
  }

  function renderFilters() {
    filtersEl.innerHTML = "";
    FILTERS.forEach(function (f) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-chip";
      btn.textContent = f.label;
      btn.setAttribute("aria-pressed", f.id === activeFilter ? "true" : "false");
      btn.dataset.filter = f.id;
      btn.addEventListener("click", function () {
        activeFilter = f.id;
        Array.prototype.forEach.call(
          filtersEl.querySelectorAll(".filter-chip"),
          function (el) {
            el.setAttribute(
              "aria-pressed",
              el.dataset.filter === activeFilter ? "true" : "false"
            );
          }
        );
        renderAll();
      });
      filtersEl.appendChild(btn);
    });
  }

  function renderAll() {
    var visible = filteredProjects();

    if (!visible.length) {
      list.innerHTML =
        '<p class="empty-filter">No projects in this filter yet. Try another tag.</p>';
    } else {
      list.innerHTML = renderStamps(visible);
      bindStamps();
    }

    if (statusEl) {
      statusEl.textContent =
        "Showing " + visible.length + " of " + projects.length + " projects.";
    }
  }

  function showError(msg) {
    list.innerHTML =
      '<p class="load-error" role="alert">' + escapeHtml(msg) + "</p>";
    if (statusEl) statusEl.textContent = "";
  }

  renderFilters();

  fetch("data/projects.json")
    .then(function (res) {
      if (!res.ok) throw new Error("Could not load projects (" + res.status + ")");
      return res.json();
    })
    .then(function (data) {
      projects = Array.isArray(data) ? data : [];
      var noscriptBlock = document.getElementById("projects-noscript");
      if (noscriptBlock) noscriptBlock.hidden = true;
      renderAll();
    })
    .catch(function (err) {
      showError(err.message || "Failed to load projects.");
    });
})();
