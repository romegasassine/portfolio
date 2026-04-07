(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion) {
    return;
  }

  const leafCount = 18;
  const container = document.createElement("div");

  container.className = "falling-leaves";
  container.setAttribute("aria-hidden", "true");

  for (let index = 0; index < leafCount; index += 1) {
    const leaf = document.createElement("span");
    const size = 0.55 + Math.random() * 0.75;
    const startX = 92 + Math.random() * 16;
    const startY = -16 + Math.random() * 14;
    const driftX = -35 - Math.random() * 65;
    const driftY = 105 + Math.random() * 22;
    const sway = -6 - Math.random() * 18;
    const duration = 10 + Math.random() * 9;
    const delay = Math.random() * -duration;
    const rotation = Math.random() * 360;
    const opacity = 0.2 + Math.random() * 0.2;

    leaf.className = "falling-leaf";
    leaf.style.setProperty("--leaf-size", `${size}rem`);
    leaf.style.setProperty("--leaf-start-x", `${startX}vw`);
    leaf.style.setProperty("--leaf-start-y", `${startY}vh`);
    leaf.style.setProperty("--leaf-drift-x", `${driftX}vw`);
    leaf.style.setProperty("--leaf-drift-y", `${driftY}vh`);
    leaf.style.setProperty("--leaf-sway", `${sway}vw`);
    leaf.style.setProperty("--leaf-duration", `${duration}s`);
    leaf.style.setProperty("--leaf-delay", `${delay}s`);
    leaf.style.setProperty("--leaf-rotation", `${rotation}deg`);
    leaf.style.setProperty("--leaf-opacity", opacity);

    container.append(leaf);
  }

  document.body.prepend(container);
})();
