// Chart.js téma pre Family Organizer (rozšírenie 6)
// Načítať po chart.umd.js, pred vytvorením grafov.
(function () {
  const css = getComputedStyle(document.documentElement);
  const v = (name) => css.getPropertyValue(name).trim();

  window.NASTENKA_COLORS = {
    action: v("--color-action"),
    success: v("--color-success"),
    warning: v("--color-warning"),
    danger: v("--color-danger"),
    members: {
      daska: v("--member-daska"),
      vlada: v("--member-vlada"),
      risko: v("--member-risko"),
      samik: v("--member-samik"),
    },
    // poradie pre kategórie výdavkov
    categorical: [v("--c-blue-400"), v("--c-mint-400"), v("--c-yellow-400"), v("--c-coral-400"), v("--c-violet-400")],
  };

  Chart.defaults.font.family = v("--font-ui");
  Chart.defaults.color = v("--color-text-muted");
  Chart.defaults.borderColor = "rgba(255,255,255,.08)";
  Chart.defaults.plugins.legend.labels.usePointStyle = true;
  Chart.defaults.plugins.tooltip.backgroundColor = v("--color-chrome");
  Chart.defaults.plugins.tooltip.padding = 12;
  Chart.defaults.elements.line.tension = 0.4;          // hladké krivky ako v predlohe
  Chart.defaults.elements.line.cubicInterpolationMode = "monotone"; // bez prekmitov nad skutočné hodnoty
  Chart.defaults.elements.line.borderWidth = 3;
  Chart.defaults.elements.point.radius = 0;
  Chart.defaults.elements.arc.borderWidth = 0;
  Chart.defaults.elements.bar.borderRadius = 8;
  Chart.defaults.maintainAspectRatio = false;
})();
