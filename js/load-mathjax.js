window.MathJax = {
  chtml: {
    matchFontHeight: false
  },
  tex: {
    inlineMath: [['$', '$']]
  },
  svg: {
    fontCache: 'global'
  }
};

(function () {
  const script = document.createElement('script');
  // if (navigator.userAgent.includes("Chrome") || navigator.userAgent.includes("Firefox"))
    // script.src = "https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-svg.js";
    // script.src = "https://cdn.jsdelivr.net/npm/mathjax@4/tex-svg.js";
  // else
    // script.src = "https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-chtml.js";
  script.src = "https://cdn.jsdelivr.net/npm/mathjax@4/tex-chtml.js";
  script.async = false;
  document.head.appendChild(script);
})();
