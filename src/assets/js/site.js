// eanjj.com: small conveniences. The site works without any of this.
(function () {
  var root = document.documentElement;

  function save(key, value) {
    try { value == null ? localStorage.removeItem(key) : localStorage.setItem(key, value); } catch (e) {}
  }

  // A random tagline under the name.
  var tagline = document.getElementById("tagline");
  if (tagline) {
    try {
      var lines = JSON.parse(tagline.dataset.taglines);
      tagline.textContent = lines[Math.floor(Math.random() * lines.length)];
    } catch (e) {}
  }

  // The scenery button steps through the background photographs and remembers the choice.
  var sceneBtn = document.getElementById("scenery-btn");
  if (sceneBtn) {
    var scenes = JSON.parse(sceneBtn.dataset.scenes);
    sceneBtn.hidden = false;
    sceneBtn.addEventListener("click", function () {
      var next = scenes[(scenes.indexOf(root.dataset.scene) + 1) % scenes.length];
      root.dataset.scene = next;
      save("scene", next);
    });
  }

  // TEMPORARY colour tester: recolours every wooden surface. Remove with the block in base.njk.
  var toneInput = document.getElementById("tone-input");
  var toneReset = document.getElementById("tone-reset");
  function woodColour() {
    return getComputedStyle(root).getPropertyValue("--wood-base").trim();
  }
  function setTone(value) {
    if (value) root.style.setProperty("--wood-base", value);
    else root.style.removeProperty("--wood-base");
    save("tone", value || null);
    if (toneInput) toneInput.value = woodColour();
    if (toneReset) toneReset.hidden = !value;
  }
  if (toneInput) {
    toneInput.value = woodColour();
    if (toneReset) toneReset.hidden = !root.style.getPropertyValue("--wood-base");
    toneInput.addEventListener("input", function () { setTone(toneInput.value); });
    if (toneReset) toneReset.addEventListener("click", function () { setTone(null); });
  }

  // Styleguide: try a wood or a typeface across the whole site.
  var picks = document.querySelectorAll("[data-pick]");
  function refreshPicks() {
    picks.forEach(function (b) {
      b.setAttribute("aria-pressed", String(root.dataset[b.dataset.pick] === b.value));
    });
  }
  picks.forEach(function (b) {
    b.addEventListener("click", function () {
      root.dataset[b.dataset.pick] = b.value;
      save(b.dataset.pick, b.value);
      if (b.dataset.pick === "wood") setTone(null);
      refreshPicks();
    });
  });
  refreshPicks();

  // The music player goes here in a later pass. It reads #player[data-tracks]
  // and must only start on a click.
})();
