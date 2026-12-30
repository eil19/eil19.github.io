// 1. Store all your project data in one place (keys match your <article id="..."> in index.html)
const projects = {
  Robot: {
    tag: "C++ · OpenGL",
    title: "2D OpenGL Game",
    summary: "Custom 2D game engine and gameplay systems built from scratch in C++ and OpenGL.",
    image: "", // Optional: add "images/cpp-preview.png" later
    features: [
      "Finite state-machine enemy AI with patrol, chase, and attack states",
      "Grid-based A* pathfinding for dynamic obstacle avoidance",
      "Object-pooled projectile system and sprite-sheet directional animation"
    ],
    codeUrl: "https://github.com"
  },
  cgm: {
    tag: "Computer Graphics",
    title: "CGM Rendering Project",
    summary: "Real-time graphics pipeline implementation exploring shaders, lighting, and transformations.",
    image: "",
    features: [
      "Custom vertex and fragment shaders",
      "Phong lighting with diffuse and specular reflection",
      "Interactive camera controls"
    ],
    codeUrl: "#"
  },
  "2dg": {
    tag: "2D Game Development",
    title: "2D Action Platformer",
    summary: "Fast-paced 2D game focusing on responsive player physics and level design.",
    image: "",
    features: [
      "Custom collision detection and coyote-time jump mechanics",
      "Modular enemy behaviors and hazard systems"
    ],
    codeUrl: "#"
  },
  "3dg": {
    tag: "Unity · C#",
    title: "3D Game Prototype",
    summary: "3D gameplay prototype built in Unity featuring custom character controllers and physics interactions.",
    image: "",
    features: [
      "Third-person camera and movement controller",
      "Interactive environment puzzles and state triggers"
    ],
    codeUrl: "#"
  },
  mltgp: {
    tag: "Multiplayer · Networking",
    title: "Multiplayer Game Project",
    summary: "Networked multiplayer prototype synchronizing player states and actions across clients.",
    image: "",
    features: [
      "Client-server architecture with state synchronization",
      "Low-latency input handling"
    ],
    codeUrl: "#"
  }
};

// 2. Read "?project=..." from the current URL
const params = new URLSearchParams(window.location.search);
const projectId = params.get("project");
const data = projects[projectId];

// 3. Populate the page or show a fallback message if the ID doesn't exist
if (data) {
  document.title = `${data.title} | Eileen Khoo`;
  document.getElementById("projectTag").textContent = data.tag;
  document.getElementById("projectTitle").textContent = data.title;
  document.getElementById("projectSummary").textContent = data.summary;

  // Render optional screenshot if provided
  if (data.image) {
    const img = document.createElement("img");
    img.src = data.image;
    img.alt = `${data.title} screenshot`;
    document.getElementById("projectMedia").appendChild(img);
  }

  // Render bullet points
  const featuresList = document.getElementById("projectFeatures");
  data.features.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    featuresList.appendChild(li);
  });

  // Set GitHub / code link
  const codeLink = document.getElementById("codeLink");
  if (data.codeUrl && data.codeUrl !== "#") {
    codeLink.href = data.codeUrl;
  } else {
    codeLink.style.display = "none"; // Hide button if no link is added yet
  }
} else {
  document.getElementById("projectTag").textContent = "404";
  document.getElementById("projectTitle").textContent = "Project not found";
  document.getElementById("projectSummary").textContent = "Return to the Works page to select a valid project.";
  document.getElementById("codeLink").style.display = "none";
}