/**
 * Brand marks for ЄІС ДМВВТ portal.
 * Static PNG paths (browser-cacheable) instead of inline base64 in JS.
 */
(function () {
  const EMBLEM = "./assets/emblem.png";
  const PICTO = "./assets/picto.png";

  function apply() {
    document.querySelectorAll("img[data-emblem]").forEach(function (img) {
      img.src = EMBLEM;
      img.decoding = "async";
      img.loading = "eager";
      img.fetchPriority = "high";
    });
    document.querySelectorAll("img[data-picto]").forEach(function (img) {
      img.src = PICTO;
      img.decoding = "async";
      img.loading = "lazy";
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", apply);
  } else {
    apply();
  }
})();
