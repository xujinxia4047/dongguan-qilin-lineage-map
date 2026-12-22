(function () {
  "use strict";

  const DATA = window.LINEAGE_DATA;
  if (!DATA) return;

  const categoryByName = Object.fromEntries(DATA.categories.map((c, i) => [c.name, { ...c, index: i }]));
  const nodeById = Object.fromEntries(DATA.nodes.map((n) => [n.id, n]));
  const adjacency = Object.fromEntries(DATA.nodes.map((n) => [n.id, []]));
  DATA.links.forEach((link) => {
    adjacency[link.source].push(link.target);
    adjacency[link.target].push(link.source);
  });

  const edgeColors = { affiliation: "#B65036", model: "#7563A8", training: "#1F6F63", school: "#C28A2C", craft: "#8A5A3C" };
  const graphEl = document.getElementById("graph");
  const chart = echarts.init(graphEl, null, { renderer: "canvas" });
  let currentFilter = "all";
  let selectedNodeId = null;

  function neighborhood(seeds, depth) {
    const allowed = new Set(seeds);
    let frontier = new Set(seeds);
    for (let d = 0; d < depth; d += 1) {
      const next = new Set();
      frontier.forEach((id) => {
        (adjacency[id] || []).forEach((neighbor) => {
          if (!allowed.has(neighbor)) { allowed.add(neighbor); next.add(neighbor); }
        });
      });
      frontier = next;
      if (!frontier.size) break;
    }
    return allowed;
  }

  function idsForFilter(filter) {
    if (filter === "all") return new Set(DATA.nodes.map((n) => n.id));
    const baseMap = { Zhangmutou: "base_liuwu", Qingxi: "base_qingxi", Tangxia: "base_tangxia" };
    if (baseMap[filter]) return neighborhood([baseMap[filter]], 2);
    const categoryNodes = DATA.nodes.filter((n) => n.categoryName === filter).map((n) => n.id);
    return neighborhood(categoryNodes, 1);
  }

  function buildOption(filter) {
    const allowed = idsForFilter(filter);
    const nodes = DATA.nodes.filter((n) => allowed.has(n.id)).map((n) => {
      const cat = categoryByName[n.categoryName];
      return {
        name: n.id, displayName: n.displayName, node: n, category: cat.index, symbolSize: n.size,
        itemStyle: { color: cat.color, borderColor: "#fffdf8", borderWidth: 2, shadowBlur: 8, shadowColor: "rgba(35, 25, 15, 0.16)" },
        label: {
          show: true, position: "bottom", distance: 7,
          formatter: function (params) { return params.data.displayName; },
          color: "#342e27", fontSize: n.categoryName === "Inheritance base" ? 11 : 10,
          fontWeight: n.categoryName === "Inheritance base" ? 700 : 500, lineHeight: 13,
          backgroundColor: "rgba(255,253,248,.82)", borderRadius: 2, padding: [2, 4]
        }
      };
    });
    const links = DATA.links.filter((l) => allowed.has(l.source) && allowed.has(l.target)).map((l) => {
      const directed = ["training", "model", "school"].includes(l.kind);
      return {
        source: l.source, target: l.target, relation: l.relation, kind: l.kind,
        symbol: directed ? ["none", "arrow"] : ["none", "none"], symbolSize: directed ? 7 : 0,
        lineStyle: { color: edgeColors[l.kind] || "#746b5f", width: l.kind === "training" ? 2 : 1.4, opacity: 0.56, curveness: l.kind === "training" ? 0.12 : 0.06, type: l.kind === "school" ? "dashed" : "solid" },
        label: { show: false },
        emphasis: { label: { show: true, formatter: l.relation, fontSize: 9, color: "#342e27" }, lineStyle: { width: 2.6, opacity: 0.95 } }
      };
    });

    return {
      animationDuration: 700, animationDurationUpdate: 350,
      tooltip: {
        trigger: "item", backgroundColor: "rgba(36,32,27,.95)", borderWidth: 0,
        textStyle: { color: "#fffdf8", fontFamily: "Inter, sans-serif", fontSize: 12 },
        formatter: function (params) {
          if (params.dataType === "node") {
            const n = params.data.node;
            return "<strong>" + n.name + "</strong><br>" + n.zh + "<br><span style='color:#e7b896'>" + n.role + "</span>";
          }
          return params.data.relation || "";
        }
      },
      series: [{
        type: "graph", layout: "force", roam: true, draggable: true, focusNodeAdjacency: true,
        categories: DATA.categories.map((c) => ({ name: c.name, itemStyle: { color: c.color } })),
        data: nodes, links: links, zoom: filter === "all" ? 0.92 : 1.0,
        force: { repulsion: filter === "all" ? 1500 : 900, edgeLength: filter === "all" ? [105, 190] : [90, 160], gravity: 0.075, layoutAnimation: true },
        lineStyle: { opacity: 0.56 },
        emphasis: { focus: "adjacency", itemStyle: { borderColor: "#24201b", borderWidth: 3, shadowBlur: 16 }, lineStyle: { opacity: 0.95, width: 2.6 }, label: { show: true, fontSize: 11 } },
        blur: { itemStyle: { opacity: 0.22 }, lineStyle: { opacity: 0.12 }, label: { opacity: 0.28 } }
      }]
    };
  }

  function redraw() {
    chart.setOption(buildOption(currentFilter), true);
    if (selectedNodeId && idsForFilter(currentFilter).has(selectedNodeId)) chart.dispatchAction({ type: "highlight", name: selectedNodeId });
  }

  function selectNode(id) {
    const n = nodeById[id];
    if (!n) return;
    selectedNodeId = id;
    document.getElementById("detail-category").textContent = n.categoryName;
    document.getElementById("detail-base").textContent = n.base || "";
    document.getElementById("detail-name").textContent = n.name;
    document.getElementById("detail-zh").textContent = n.zh || "";
    document.getElementById("detail-description").textContent = n.description || "";
    document.getElementById("detail-role").textContent = n.role || "—";
    document.getElementById("detail-evidence").textContent = n.evidence || "—";
    chart.dispatchAction({ type: "downplay" });
    chart.dispatchAction({ type: "highlight", name: id });
  }

  function showDefaultDetail() {
    document.getElementById("detail-category").textContent = "Select a node";
    document.getElementById("detail-base").textContent = "";
    document.getElementById("detail-name").textContent = "Start with a base, a person, or a training model";
    document.getElementById("detail-zh").textContent = "点击节点查看人物与证据";
    document.getElementById("detail-description").textContent = "The graph separates documented affiliations, training models, school links, and the Qilin-head craft. It does not invent a master–disciple link where the source only names a core inheritor.";
    document.getElementById("detail-role").textContent = "—";
    document.getElementById("detail-evidence").textContent = "—";
  }

  function renderLegend() {
    const legend = document.getElementById("legend");
    legend.innerHTML = DATA.categories.map((c) => '<span class="legend-item"><span class="legend-dot" style="background:' + c.color + '"></span>' + c.name + '</span>').join("");
  }

  function renderTimeline() {
    const timeline = document.getElementById("timeline");
    timeline.innerHTML = DATA.timeline.map((item) => '<article class="timeline-item"><span class="timeline-year">' + item.year + '</span><p class="timeline-text">' + item.text + '</p></article>').join("");
  }

  document.querySelectorAll(".filter").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
      button.classList.add("active");
      currentFilter = button.dataset.filter || "all";
      selectedNodeId = null;
      showDefaultDetail();
      redraw();
    });
  });

  document.getElementById("search").addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    const q = event.target.value.trim().toLowerCase();
    if (!q) return;
    const match = DATA.nodes.find((n) => [n.name, n.zh, n.role, n.description].some((x) => (x || "").toLowerCase().includes(q)));
    if (!match) return;
    if (!idsForFilter(currentFilter).has(match.id)) {
      currentFilter = "all";
      document.querySelectorAll(".filter").forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
      redraw();
    }
    selectNode(match.id);
  });

  document.getElementById("focus-neighbors").addEventListener("click", () => {
    if (selectedNodeId) chart.dispatchAction({ type: "highlight", name: selectedNodeId });
  });

  document.getElementById("reset-view").addEventListener("click", () => {
    selectedNodeId = null;
    showDefaultDetail();
    redraw();
  });

  chart.on("click", (params) => {
    if (params.dataType === "node" && params.data && params.data.name) selectNode(params.data.name);
  });

  window.addEventListener("resize", () => chart.resize());

  renderLegend();
  renderTimeline();
  showDefaultDetail();
  redraw();

  setTimeout(() => { redraw(); }, 800);
})();

