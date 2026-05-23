document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("musicToggle");
  const audio = document.getElementById("bgMusic");

  if (!btn || !audio) return;

  let reproduciendo = false;

  btn.addEventListener("click", async () => {
    try {
      if (reproduciendo) {
        audio.pause();
        btn.classList.remove("playing");
        btn.textContent = "🎵";
        reproduciendo = false;
      } else {
        await audio.play();
        btn.classList.add("playing");
        btn.textContent = "🔊";
        reproduciendo = true;
      }
    } catch (error) {
      console.error("No se pudo reproducir el audio:", error);
      alert("No se pudo reproducir la música.");
    }
  });
});