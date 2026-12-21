document.addEventListener("DOMContentLoaded", () => {
  const photos = window.ALBUM_PHOTOS || [];
  if (!photos.length) return;
  let index = 0;
  const img = document.getElementById("album-image");
  const caption = document.getElementById("album-caption");
  const count = document.getElementById("page-count");
  const dots = document.getElementById("page-dots");
  function render() {
    const p = photos[index];
    img.style.opacity = "0";
    setTimeout(() => { img.src = window.STATIC_IMAGE_ROOT + p.file; img.alt = "Lembrança " + (index + 1) + " de Diego e Vitória"; caption.textContent = p.caption; img.style.opacity = "1"; }, 120);
    count.textContent = String(index + 1).padStart(2,"0") + " / " + String(photos.length).padStart(2,"0");
    dots.innerHTML = "";
    photos.forEach((_, i) => { const b = document.createElement("button"); b.className = "page-dot" + (i === index ? " active" : ""); b.setAttribute("aria-label", "Ir para foto " + (i+1)); b.addEventListener("click", () => { index=i; render(); }); dots.appendChild(b); });
  }
  document.getElementById("prev-photo").addEventListener("click", () => { index = (index - 1 + photos.length) % photos.length; render(); });
  document.getElementById("next-photo").addEventListener("click", () => { index = (index + 1) % photos.length; render(); });
  document.addEventListener("keydown", e => { if (e.key === "ArrowLeft") document.getElementById("prev-photo").click(); if (e.key === "ArrowRight") document.getElementById("next-photo").click(); });
  render();
});