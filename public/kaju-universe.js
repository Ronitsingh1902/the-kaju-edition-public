/* MY KAJU UNIVERSE — seven independent video worlds */
(() => {
  "use strict";

  const $ = id => document.getElementById(id);
  const modal = $("kajuUniverseModal");

  if (!modal || modal.dataset.initialized === "yes") return;
  modal.dataset.initialized = "yes";

  const worlds = [
    {
      title: "Rose Garden",
      icon: "🌹",
      theme: "rose",
      subtitle: "Where every petal reminds me of you",
      opening: "Some flowers bloom in gardens. My favourite one is you.",
      message: "If I could give you every rose in the world, I still couldn't match how beautiful you are to me. 🌹",
      surprise: "A rose for every smile of yours. And an endless garden for every little moment with you. ❤️",
      video: "abcd.mp4"
    },
    {
      title: "Butterfly Dreams",
      icon: "🦋",
      theme: "butterfly",
      subtitle: "A little magic with my favourite person",
      opening: "Somewhere between a dream and reality, there's you.",
      message: "You bring colour into the simplest days. Never stop being your wonderfully special self. 🦋",
      surprise: "If happiness had wings, I think it would look a little like you. ✨",
      video: "WhatsApp Video 2026-12-06 at 12.08.00.mp4"
    },
    {
      title: "Moonlight Cinema",
      icon: "🌙",
      theme: "moon",
      subtitle: "My favourite scene is always you",
      opening: "Lights down. Stars up. One story I never get tired of.",
      message: "Out of all the stories in the universe, ours is the one I want to keep watching. 🌙",
      surprise: "I'd watch a thousand sunsets and a million moonrises, but my favourite view would still be you.",
      video: "WhatsApp Video 2026-12-06 at 12.10.59.mp4"
    },
    {
      title: "Heart Universe",
      icon: "💗",
      theme: "heart",
      subtitle: "A universe with one favourite heartbeat",
      opening: "Somewhere in this enormous universe, my heart found its favourite place.",
      message: "You have your own little corner in my heart, and honestly, it keeps getting bigger. 💗",
      surprise: "No map, no compass, no directions. My heart knows its way to you.",
      video: "another.mp4"
    },
    {
      title: "Stardust Memories",
      icon: "✨",
      theme: "stars",
      subtitle: "Little moments, forever shining",
      opening: "Even the smallest memories can shine the brightest.",
      message: "One day we'll look back at all these little moments and smile at how much happiness they held. ✨",
      surprise: "If I could save every happy moment, I'd make a whole galaxy out of them.",
      video: "WhatsApp 22 2026-12-06 at 12.10.59.mp4"
    },
    {
      title: "Kaju's Fairytale",
      icon: "🦄",
      theme: "fairytale",
      subtitle: "The prettiest story has your name",
      opening: "Once upon a time, there was a girl who made an ordinary world magical.",
      message: "You don't need a crown or a fairytale castle. Being exactly who you are is already magic. 🦄",
      surprise: "And if I could write the ending, it would simply say: more adventures, more laughter, more us.",
      video: "new.mp4"
    },
    {
      title: "Flower Garden",
      icon: "🌸",
      theme: "flower",
      subtitle: "The grand finale, blooming just for you",
      opening: "Every little world was leading to this one.",
      message: "Thank you for being you. For the smiles, the madness, the little things and the memories. 🌸",
      surprise: "My world. My universe. My galaxy. My everything. My Kaju. Always and in every universe. ❤️",
      video: "newest.mp4"
    }
  ];

  const grid = $("kuWorldGrid");
  const player = $("kuPlayer");
  const reveal = $("kuReveal");
  const videoWrap = $("kuVideoWrap");
  const video = $("kuVideo");
  const message = $("kuVideoMessage");
  const surprise = $("kuSurprise");
  const next = $("kuNext");
  const finale = $("kuFinale");

  let current = 0;
  let journeyMode = false;
  let journeyPosition = 0;
  let opened = false;

  function renderWorlds() {
    grid.innerHTML = worlds.map((world, index) => `
      <button type="button" class="ku-world-card" data-world="${index}">
        <span class="ku-card-icon">${world.icon}</span>
        <h3>${world.title}</h3>
        <p>${world.subtitle}</p>
      </button>
    `).join("");
  }

  function showGallery() {
    video.pause();
    video.removeAttribute("src");
    video.load();
    player.hidden = true;
    finale.hidden = true;
    grid.hidden = false;
    $("kuExplore").hidden = false;
    $("kuJourney").hidden = false;
    $("kuAgain").hidden = false;
  }

  function openWorld(index) {
    current = index;
    opened = false;
    const world = worlds[index];

    video.pause();
    video.removeAttribute("src");
    video.load();

    grid.hidden = true;
    player.hidden = false;
    finale.hidden = true;
    reveal.hidden = false;
    videoWrap.hidden = true;
    surprise.hidden = true;
    next.hidden = true;

    reveal.className = "ku-reveal ku-reveal-" + world.theme;
    $("kuRevealIcon").textContent = world.icon;
    $("kuRevealTitle").textContent = world.title;
    $("kuRevealText").textContent = world.opening;
    $("kuRevealButton").textContent = "Open this memory " + world.icon;
    message.textContent = world.message;
  }

  function revealMemory() {
    if (opened) return;
    opened = true;

    const world = worlds[current];
    const path = "assets/universe/videos/" +
      world.video.split("/").map(encodeURIComponent).join("/");

    reveal.hidden = true;
    videoWrap.hidden = false;
    surprise.hidden = true;
    next.hidden = true;
    message.textContent = world.message;

    video.src = path;
    video.load();
  }

  function finishMemory() {
    const world = worlds[current];
    surprise.textContent = world.surprise;
    surprise.hidden = false;
    next.hidden = false;

    if (journeyMode && journeyPosition === worlds.length - 1) {
      next.textContent = "See our little universe finale 💗";
    } else if (journeyMode) {
      next.textContent = "Continue our journey →";
    } else {
      next.textContent = "Explore the next world →";
    }
  }

  function goNext() {
    video.pause();

    if (journeyMode) {
      journeyPosition++;
      if (journeyPosition >= worlds.length) {
        showFinale();
      } else {
        openWorld(journeyPosition);
      }
    } else if (current < worlds.length - 1) {
      openWorld(current + 1);
    } else {
      showFinale();
    }
  }

  function showFinale() {
    video.pause();
    player.hidden = true;
    grid.hidden = true;
    finale.hidden = false;
  }

  function closeUniverse() {
    video.pause();
    video.removeAttribute("src");
    video.load();
    modal.hidden = true;
    document.body.classList.remove("ku-open");
    journeyMode = false;
    showGallery();
  }

  renderWorlds();

  $("kajuUniverseBtn").addEventListener("click", () => {
    modal.hidden = false;
    document.body.classList.add("ku-open");
    showGallery();
  });

  $("kuClose").addEventListener("click", closeUniverse);

  modal.addEventListener("click", event => {
    if (event.target === modal) closeUniverse();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !modal.hidden) closeUniverse();
  });

  $("kuExplore").addEventListener("click", () => {
    journeyMode = false;
    player.hidden = true;
    finale.hidden = true;
    grid.hidden = false;
    grid.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  $("kuJourney").addEventListener("click", () => {
    journeyMode = true;
    journeyPosition = 0;
    openWorld(0);
    player.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  grid.addEventListener("click", event => {
    const card = event.target.closest("[data-world]");
    if (!card) return;
    journeyMode = false;
    openWorld(Number(card.dataset.world));
    player.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  $("kuRevealButton").addEventListener("click", revealMemory);
  $("kuBack").addEventListener("click", showGallery);
  $("kuNext").addEventListener("click", goNext);
  $("kuAgain").addEventListener("click", () => {
    journeyMode = false;
    showGallery();
    modal.scrollTo({ top: 0, behavior: "smooth" });
  });

  video.addEventListener("ended", finishMemory);

  video.addEventListener("error", () => {
    message.textContent = "This memory couldn't be loaded. Please check that the video file is available.";
    surprise.textContent = "You can return to the other little worlds using the button above.";
    surprise.hidden = false;
    next.hidden = false;
  });

  video.addEventListener("loadedmetadata", () => {
    message.textContent = worlds[current].message;
  });

  showGallery();
})();
