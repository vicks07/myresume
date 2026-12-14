(function () {
  var STEPS = [
    ["index.html", "The problem"],
    ["requirements.html", "Requirements"],
    ["process.html", "Process flow"],
    ["systems.html", "Systems"],
    ["api.html", "API contract"],
    ["data.html", "Data mapping"],
    ["risk.html", "Security and rules"],
    ["next.html", "Open questions"]
  ];
  var here = document.body.getAttribute("data-step");
  var idx = STEPS.findIndex(function (s) { return s[0] === here; });

  var nav = document.querySelector(".steps");
  if (nav) {
    nav.innerHTML = STEPS.map(function (s, i) {
      return '<a href="' + s[0] + '"' + (i === idx ? ' class="on" aria-current="page"' : "") + "><b>" + (i + 1) + "</b>" + s[1] + "</a>";
    }).join("") + '<a class="proto" href="../index.html">Prototype ›</a>';
    var on = nav.querySelector(".on");
    if (on && on.scrollIntoView) on.scrollIntoView({ block: "nearest", inline: "center" });
  }

  var pager = document.querySelector(".pager");
  if (pager) {
    var prev = STEPS[idx - 1], next = STEPS[idx + 1];
    pager.innerHTML =
      (prev ? '<a class="prev" href="' + prev[0] + '"><span>‹ Step ' + idx + "</span><b>" + prev[1] + "</b></a>" : "") +
      (next ? '<a class="next" href="' + next[0] + '"><span>Step ' + (idx + 2) + " ›</span><b>" + next[1] + "</b></a>"
            : '<a class="next" href="../index.html"><span>Last step ›</span><b>Try the prototype</b></a>');
  }

  if (window.mermaid) {
    window.mermaid.initialize({ startOnLoad: true, theme: "neutral", securityLevel: "strict",
      flowchart: { curve: "basis", htmlLabels: true }, sequence: { mirrorActors: false, showSequenceNumbers: true },
      themeVariables: { fontFamily: "Figtree, system-ui, sans-serif", fontSize: "14px" } });
  }
})();
