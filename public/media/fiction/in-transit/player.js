(() => {
  const card = document.querySelector("#g6-film");
  const button = card?.querySelector("#g6-watch");
  const label = button?.querySelector("span");
  const player = card?.querySelector("#g6-player");
  const stage = card?.querySelector(".g6-tv-stage");
  const video = card?.querySelector("#g6-video");
  const error = card?.querySelector(".g6-tv-error");
  if (button && label && player && stage && video && error) {
    button.addEventListener("click", () => {
      const open = player.hasAttribute("hidden");
      player.hidden = !open;
      stage.toggleAttribute("data-playing", open);
      button.setAttribute("aria-expanded", String(open));
      label.textContent = open ? "Close the player" : "Watch the short film";
      if (!open) {
        video.pause();
        return;
      }
      if (!video.getAttribute("src") && video.dataset.filmSrc) video.src = video.dataset.filmSrc;
      void video.play().catch(() => {
        if (video.error) error.hidden = false;
      });
    });
    video.addEventListener("error", () => { error.hidden = false; });
  }
})();
