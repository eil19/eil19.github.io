// Store all project data in one place (keys matches <article id="..."> in index.html)
const projects = {
  Robot: {
    tag: "Unity - MagicaVoxel",
    title: "Robot Slayer",
    summary: "A 3D isometric adventure where you collect keys to open doors and bullets for special attacks, while fighting past robots to reach freedom.",
    images: ["images/projects/RS_gameplay.png", "images/projects/RS_gameplay3.png"], 
    video: "https://www.youtube.com/embed/n3QxYW0EE6Q?si=zPiFb7i79PfqNIeo",
    features: [
      "Player, enemy, key, bullet and door models made in MagicaVoxel",
      "Level built with ProBuilder, textured with free ambientCG materials",
      "Enemy animations and all particle effects made by me",
      "Two enemy attacks with their own cooldowns and damage, plus exploding boxes",
      "UI showing health, bullets and keys"
    ],
    learned: "Small details matter in animation. An enemy prefab facing the wrong way made its animations play in the wrong direction, so I redid them and now check rotations carefully."
  },
  Cats: {
    tag: "Unity - 3D adventure",
    title: "Cats",
    summary: "It is the dead of night, and you are an alley cat called to a fight by your greatest enemy. Can you survive him and his friends?",
    images: ["images/projects/Cats_gameplay.png", "images/projects/Cats_UI.png"],
    features: [
       "Keyboard-controlled 3D adventure",
      "Cat characters built as prefabs from simple Unity shapes",
      "Main menu with a 3D character model and Play and Exit buttons",
      "Character screen with health, coins and upgradable stats",
      "SFX and sounds from ThinkCode"
    ],
    learned: "I can make simple 3D models directly in Unity, without external software."
  },
  Zoo: {
    tag: "Board game design",
    title: "Zoo Parkitech",
    summary: "A multiplayer card-collecting board game. Be the first to complete three animal sets while your opponent tries to stop you.",
    images: ["images/projects/Zoo.jpeg", "images/projects/Zoo2.jpeg"],
    features: [
      "Card designs made in PowerPoint",
      "Illustrated rulebook showing how to set up the game",
      "Number of animal cards increased after playtesting showed winning was too easy"
    ],
    learned: "To always test a game before finalising it. Without playtesting, this game would have been too easy and boring."
  },
  VR: {
    tag: "Unity - VR - Blender",
    title: "VR Space Game",
    summary: "An endless VR shooter where you fly and attack using a controller.",
    images: ["images/projects/VR_gameplay.png", "images/projects/VR1.png", "images/projects/VR2.png"],
    features: [
       "Player and enemy aircraft modelled in Blender",
      "Health and stats display, with a joystick-controlled upgrade shop",
      "Upgrade costs that rise with each purchase",
      "Projectile damage, particle effects and sound",
      "Tested on an Android phone with a VR headset and Bluetooth controller"
    ],
    learned: "This was my first time using Blender. Tutorials, trial and error and my trainer's guidance got me to two finished aircraft."
  },
  Shaders: {
    tag: "Unity 6 - URP - HLSL",
    tag: "School Project",
    title: "Shader Scene",
    summary: "A Sherlock Holmes-inspired flat and a London street at night, brought to life with custom shaders",
    images: "",
    features: [
      "Multi-light shader supporting up to 8 lights",
      "Shadow mapping built on a course practical, extended to spot lights",
      "Noise-based fire, light shafts and flickering lamps",
      "Wet road with puddles, ripples and reflections, plus procedural lit windows",
      "Interactive TV and lamps"
    ],
  },
   Hackathon: {
    tag: "Varwin - VR - Group of 3",
    title: "VR Hackathon",
    summary: "A 3D VR tour of Singapore's NEWater facility, made for the Russia-Singapore Varwin VR Hackathon 2021.",
    video: "https://www.youtube.com/embed/Ykt69KHt82I",
    features: [
      "Researched the facility as a team",
      "Brainstormed how to move between stations, settling on button-press teleporting",
      "I recorded the voice-over for the submitted gameplay video"
    ]
  },
  Unreal: {
    tag: "Unreal Engine - Blueprints",
    title: "Unreal Mini Project",
    summary: "My first Unreal project: a 2D platformer made by following a tutorial, as an introduction to Blueprints.",
    images: ["images/projects/Unreal_ss.png"],
    video:"https://www.youtube.com/embed/tLN2ZGuCWbc",
    features: [
      "Levels built with tilemaps",
      "Free art and animations, including the Oak Woods pack by brullov",
      "Fixed a jump animation that switched back to idle almost instantly"
    ],
    learned: "The script checked velocity right after the jump, while it was still zero. Adjusting the delay timings through trial and error fixed it."
  },
  Wiu: { 
    tag: "[Tools]", 
    title: "Area567", 
    summary: "", 
    features: [
      "Two-stage flow: identify with potions, then tame with essences",
      "Alien behaviour built on a ScriptableObject-based state machine",
      "Control panel interactions with Cinemachine camera sequences",
      "A guessing UI for identifying each alien",
      "Tamed aliens that follow and attack"
    ],
    learned: ""
  },
  mltgp: { 
    tag: "[Tools]", 
    title: "Server Client", 
    summary: "[What does it do, and what did you make?]", 
    features: [
      "[Feature]"
    ] 
  },
  "3dg": { 
    tag: "[Tools]", 
    title: "3D Shooter Scene", 
    summary: "a first-person shooter sandbox built around weapon feel and a timed target challenge. You move through a prototype test level with sprint, double jump, dash and crouch, and you carry a mix of weapons: a pistol, a machine gun, an AK-style rifle that fires physical projectile bullets, a combat knife (melee combos and throwable) and flash grenades.", 
    features: [
      "First-person controller with sprint, double jump, dash and crouch",
      "Layered camera effects (head bob, recoil, screen shake, FOV changes) combined into one camera pose each frame",
      "Five weapon types built on one abstract Weapon class: hitscan guns, a projectile rifle, a melee knife and a flash grenade",
      "Pick up, drop and switch weapons, with grenades and knives stacking and removing themselves when used up",
      "Gun Animations in code: Keyframe reload animations with a different sequence for the pistol and the rifle",
      "A physical rifle bullet that flies, drops, sticks into surfaces and returns to an object pool",
      "A throwable knife that flies tip-first and embeds in targets",
      "A flash grenade with line-of-sight checks, plus exploding barrels with distance falloff damage",
      "Ring-based scoring that works from every damage source"
    ],
    learned: "Sweeping a raycast along a projectile's path is more reliable than physics colliders for fast objects. Putting configuration in ScriptableObjects, and keeping runtime state like ammo on the instance, avoided duplicated code and a bug where I accidentally changed an asset at runtime."
  },
  cgm: { 
    tag: "[Tools]", 
    title: "3D OpenGL Model", 
    summary: "[What did you model, and what did you make?]", 
    features: [
     
    ],
    learned: ""
  }
};

// Read "?project=..." from the current URL
const params = new URLSearchParams(window.location.search);
const projectId = params.get("project");
const data = projects[new URLSearchParams(window.location.search).get("project")];
const byId = id => document.getElementById(id);

// Populate the page or show a fallback message if the ID doesn't exist
if (data) {
  document.title = `${data.title} | Eileen Khoo`;
  document.getElementById("projectTag").textContent = data.tag;
  document.getElementById("projectTitle").textContent = data.title;
  document.getElementById("projectSummary").textContent = data.summary;

  // Render screenshot n videos
  const media = byId("projectMedia");

  if (data.video) {
    const isYouTube = data.video.includes("youtube.com/embed/");
    const video = document.createElement(isYouTube ? "iframe" : "video");
    video.src = data.video;
    video.className = "projectVideo";
    if (isYouTube) {
      video.title = `${data.title} video`;
      video.allowFullscreen = true;
    } else {
      video.controls = true;
    }
    media.appendChild(video);
  }

  if (data.images && data.images.length) {
    const grid = document.createElement("div");
    grid.className = "imageGrid";
    data.images.forEach((src, i) => {
      const link = document.createElement("a"); // click to open full size
      link.href = src;
      link.target = "_blank";
      const img = document.createElement("img");
      img.src = src;
      img.alt = `${data.title} screenshot ${i + 1}`;
      link.appendChild(img);
      grid.appendChild(link);
    });
    media.appendChild(grid);
  }

  // Render bullet points
  data.features.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    byId("projectFeatures").appendChild(li);
  });

  if (data.learned) {
    const heading = document.createElement("h2");
    heading.textContent = "What I Learned";
    const text = document.createElement("p");
    text.textContent = data.learned;
    byId("projectFeatures").after(heading, text);
  }

  if (data.codeUrl) byId("codeLink").href = data.codeUrl;
  else byId("codeLink").style.display = "none";

} else {
  document.getElementById("projectTag").textContent = "404";
  document.getElementById("projectTitle").textContent = "Project not found";
  document.getElementById("projectSummary").textContent = "Return to the Works page to select a valid project.";
  document.getElementById("codeLink").style.display = "none";
}