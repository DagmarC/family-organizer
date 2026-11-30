// Chart.js téma pre Family Organizer (rozšírenie 6)
// Farby sa čítajú z CSS tokenov, takže sedia k svetlej aj tmavej téme.
// Po prepnutí témy (udalosť fo:theme) sa predvoľby obnovia; stránky potom grafy prekreslia.
(function () {
  function applyChartTheme() {
    const css = getComputedStyle(document.documentElement);
    const v = (name) => css.getPropertyValue(name).trim();

    window.NASTENKA_COLORS = {
      action: v("--color-action"),
      success: v("--color-success"),
      warning: v("--color-warning"),
      danger: v("--color-danger"),
      text: v("--color-text"),
      muted: v("--color-text-muted"),
      surface: v("--color-surface"),
      members: {
        daska: v("--member-daska"),
        vlada: v("--member-vlada"),
        risko: v("--member-risko"),
        samik: v("--member-samik"),
      },
      // poradie pre kategórie výdavkov
      categorical: [v("--color-action"), v("--color-success"), v("--color-warning"), v("--color-danger"), v("--member-vlada")],
    };

    Chart.defaults.font.family = v("--font-ui");
    Chart.defaults.color = v("--color-text-muted");
    Chart.defaults.borderColor = v("--color-hairline");
    Chart.defaults.plugins.legend.labels.usePointStyle = true;
    Chart.defaults.plugins.tooltip.backgroundColor = v("--color-chrome");
    Chart.defaults.plugins.tooltip.titleColor = v("--color-strong");
    Chart.defaults.plugins.tooltip.bodyColor = v("--color-text");
    Chart.defaults.plugins.tooltip.borderColor = v("--color-border");
    Chart.defaults.plugins.tooltip.borderWidth = 1;
    Chart.defaults.plugins.tooltip.padding = 12;
    Chart.defaults.elements.line.tension = 0.4; // hladké krivky ako v predlohe
    Chart.defaults.elements.line.cubicInterpolationMode = "monotone"; // bez prekmitov nad skutočné hodnoty
    Chart.defaults.elements.line.borderWidth = 3;
    Chart.defaults.elements.point.radius = 0;
    Chart.defaults.elements.arc.borderWidth = 0;
    Chart.defaults.elements.bar.borderRadius = 8;
    Chart.defaults.maintainAspectRatio = false;
  }

  applyChartTheme();
  document.addEventListener("fo:theme", applyChartTheme);
})();
