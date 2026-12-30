// Resolve old portfolio links before rendering. Keep the browser's native
// fragment scrolling and replace the obsolete URL in the history stack.
(() => {
  const demos = new Map([
    ["basketball-game", "basketball-gameplay-demo"],
    ["event-booking-system", "event-booking-system-demo"],
    ["apartment-parking-system", "apartment-parking-system-demo"],
    ["catch-the-falling-hearts", "catch-the-falling-hearts-demo"],
    ["getaway-driver", "development-vision"]
  ]);
  const stages = ["game-concept-design", "market-research", "development-vision", "market-integration"];

  function routeLegacyLink() {
    const url = new URL(location.href);
    const target = url.hash.slice(1);
    const demo = demos.get(url.searchParams.get("project"));

    // An explicit fragment takes precedence over a project query.
    if (!target && demo) {
      location.replace("projects.html#" + demo);
      return;
    }
    if (url.pathname.endsWith("/projects.html")) return;

    // #projects predates the featured selection and opens the full archive.
    if (target === "projects") {
      location.replace("projects.html");
    } else if (target === "projects-title" || demos.has(target) ||
               stages.includes(target) || target.startsWith("getaway-stage-") ||
               [...demos.values()].some(id => target === id || target.startsWith(id + "-"))) {
      location.replace("projects.html" + url.hash);
    }
  }

  routeLegacyLink();
  window.addEventListener("hashchange", routeLegacyLink);
})();
