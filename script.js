document.addEventListener("DOMContentLoaded", function () {
  const root = document.getElementById("carousel-constitution");
  const status = document.getElementById("slide-status");
  const previous = root && root.querySelector(".carousel-button--prev");
  const next = root && root.querySelector(".carousel-button--next");

  if (!root || typeof Splide === "undefined" || !status || !previous || !next) {
    // Si le CDN ne répond pas, le contenu HTML reste présent dans la page.
    return;
  }

  const splide = new Splide(root, {
    type: "slide",
    perPage: 1,
    perMove: 1,
    arrows: false,
    pagination: false,
    drag: false,
    keyboard: "focused",
    rewind: false,
    speed: 250,
    reducedMotion: { speed: 0, rewindSpeed: 0 }
  });

  function updateStatus() {
    const current = splide.index + 1;
    status.textContent = "Panneau " + current + " sur " + splide.length;
    previous.disabled = current === 1;
    next.disabled = current === splide.length;
  }

  previous.addEventListener("click", function () { splide.go("<"); });
  next.addEventListener("click", function () { splide.go(">"); });

  splide.on("mounted moved", updateStatus);
  splide.mount();
});
