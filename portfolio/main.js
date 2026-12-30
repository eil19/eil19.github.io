// A tiny software renderer: each stage of the pipeline fades in as you scroll.
const canvas = document.getElementById('view');
const ctx = canvas.getContext('2d');
const label = document.getElementById('stage');
// Check if the user has "reduce motion" enabled in their OS settings
const reduceMotion  = matchMedia('(prefers-reduced-motion: reduce)').matches;
let width, height;

// SCROLL BAR
const timelineNav = document.getElementById('timelineNav');
const timelineList = document.getElementById('timelineList');
const timelineFill = document.getElementById('timelineFill');
const timelineThumb = document.getElementById('timelineThumb');
const progressBar = document.getElementById('scrollProgress');

// Build clickable timeline items automatically from your #page1 project cards
const projectBlocks = document.querySelectorAll('#page1 > a.projectLink, #page1 > article');
projectBlocks.forEach((block, index) => {
  const titleEl = block.querySelector('h2');
  const labelText = titleEl ? titleEl.textContent : `Project ${index + 1}`;

  const li = document.createElement('li');
  const btn = document.createElement('button');
  btn.textContent = labelText;
  btn.addEventListener('click', () => {
    block.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  li.appendChild(btn);
  timelineList.appendChild(li);
});

const timelineButtons = timelineList.querySelectorAll('button');

//PAGE MANAGEMENT

//selects all pages
var allpages = document.querySelectorAll(".page");
const page1 = document.querySelector("#page1");
/*for every item in the array allpages, the loop assigns that item to a new variable onepage -> onepage = allpages[i] */
function hideall() {
  for (let onepage of allpages) {
    onepage.style.display = "none";
  }
}

function show(pgno) {
  hideall();
  //select the page based on the parameter passed in
  let onepage = document.querySelector("#page" + pgno);
  onepage.style.display = "block"; //show the page

  // Show the 3D canvas and stage label only on Page 1
  const isWorksPage = (pgno === 1);
  canvas.style.display = isWorksPage ? "block" : "none";
  label.style.display = isWorksPage ? "block" : "none";
  timelineNav.style.display = isWorksPage ? "flex" : "none";
  progressBar.style.display = isWorksPage ? "none" : "block";

  // Scroll back to the top when switching pages
  window.scrollTo(0, 0);
}

//event delegation of buttons to show pages
const navContainer = document.querySelector("#navbar");

navContainer.addEventListener("click", function(event) {
  // Check if the clicked element is one of our page buttons
  if (event.target.id === "page1btn") {
      show(1);
  } else if (event.target.id === "page2btn") {
      show(2);
  } else if (event.target.id === "page3btn") {
      show(3);
  }  else {
    return;
  }

  // Close mobile menu after selecting a tab
  document.body.classList.remove("menuOpen");
  hamBtn.innerHTML = "☰";
  
});

show(1);//show 1 by default

// Make every project article on Page 1 clickable
document.querySelector('#page1').addEventListener('click', function(event) {
  const clickedArticle = event.target.closest('article');
  if (!clickedArticle) return; // Ignore clicks outside project articles

  // Navigate to projects.html with the project ID in the URL
  window.location.href = `projects.html?project=${clickedArticle.id}`;
});


//HAMBURGER MENU

//get the "open menu" button (meant for hamIcon)
const hamBtn = document.querySelector("#hamIcon");
//connect hamBtn click to toggleMenus function
hamBtn.addEventListener("click", toggleMenus);

/*if menu is shown, hide it, if hidden, show it*/
function toggleMenus() {
  const isOpen = document.body.classList.toggle("menuOpen");
  hamBtn.textContent = isOpen ? "✕" : "☰";
}

// Optional: Close the mobile drawer if the user taps anywhere on the dimmed page content
document.querySelector("main").addEventListener("click", function() {
  if (document.body.classList.contains("menuOpen")) {
    document.body.classList.remove("menuOpen");
    hamBtn.innerHTML = "☰";
  }
});

function resizeCanvas() {
  const pixelRatio = devicePixelRatio || 1;
  width = innerWidth;
  height = innerHeight;
  
  // Scale canvas for sharp rendering on high-DPI (Retina) screens
  canvas.width = width * pixelRatio;
  canvas.height = height * pixelRatio;
  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
}

addEventListener('resize', resizeCanvas);
resizeCanvas();

// Keeps a number between 0 and 1
function clamp(value) {
  return Math.max(0, Math.min(1, value));
}

// Vector math helpers for 3D lighting calculations
function subtract(a, b) {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}

function dotProduct(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

function crossProduct(a, b) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0]
  ];
}

// Scales a 3D vector so its total length equals 1
function normalize(vec) {
  const length = Math.hypot(vec[0], vec[1], vec[2]) || 1;
  return [vec[0] / length, vec[1] / length, vec[2] / length];
}

// Converts a 3D point [x, y, z] into a 2D screen coordinate [screenX, screenY]
function project3Dto2D([x, y, z]) {
  const cameraTilt = 0.45;
  
  // Tilt the point forward toward the camera
  const tiltedY = y * Math.cos(cameraTilt) - z * Math.sin(cameraTilt);
  const tiltedZ = y * Math.sin(cameraTilt) + z * Math.cos(cameraTilt) + 7; // +7 pushes the apple away from the lens

  // Adjust size and screen position based on desktop vs. mobile width
  const isDesktop = width > 700;
  const zoom = Math.min(width, height) * (isDesktop ? 1.5 : 1.2);
  const centerX = width * (isDesktop ? 0.68 : 0.5);
  const centerY = height * (isDesktop ? 0.52 : 0.32);

  // Divide by tiltedZ to create perspective (things further away look smaller)
  const screenX = centerX + (x * zoom) / tiltedZ;
  const screenY = centerY - (tiltedY * zoom) / tiltedZ;
  
  return [screenX, screenY];
}

// Draws a closed shape (polygon) from a list of 2D points
function drawPolygon(points, fillColor, strokeColor) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i][0], points[i][1]);
  }
  ctx.closePath();

  if (fillColor) {
    ctx.fillStyle = fillColor;
    ctx.fill();
  }
  if (strokeColor) {
    ctx.strokeStyle = strokeColor;
    ctx.stroke();
  }
}

// Finds the outer boundary around a cloud of 2D points (used to draw the floor shadow)
function getOuterOutline(points) {
  points.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

  function buildHalf(list) {
    const hull = [];
    for (const p of list) {
      while (hull.length > 1) {
        const a = hull[hull.length - 2];
        const b = hull[hull.length - 1];
        const turnsLeft = (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0;
        if (turnsLeft) break;
        hull.pop();
      }
      hull.push(p);
    }
    hull.pop();
    return hull;
  }

  return buildHalf(points).concat(buildHalf([...points].reverse()));
}

// Calculates a single 3D point on the apple's surface using latitude (v) and longitude (u)
function getApplePoint(u, v) {
  const longitude = u * Math.PI * 2;
  const latitude = v * Math.PI;

  // Radius: wider near the top, narrower near the bottom
  const radius = 1.15 * Math.sin(latitude) * (1 - 0.12 * Math.cos(latitude));

  // Height: sphere shape with dimples pushed inward at the top stem and bottom base
  const topDimple = 0.18 * Math.exp(-((latitude / 0.5) ** 2));
  const bottomDimple = 0.28 * Math.exp(-(((latitude - Math.PI) / 0.5) ** 2));
  const y = -Math.cos(latitude) + topDimple - bottomDimple;

  const x = radius * Math.cos(longitude);
  const z = radius * Math.sin(longitude);
  return [x, y, z];
}

// Builds a grid of 4-sided faces (quads) covering the entire apple
function createAppleMesh(columns, rows) {
  const faces = [];
  
  for (let col = 0; col < columns; col++) {
    for (let row = 0; row < rows; row++) {
      const u1 = col / columns;
      const u2 = (col + 1) / columns;
      const v1 = row / rows;
      const v2 = (row + 1) / rows;

      // Center UV coordinates of this quad
      const midU = (u1 + u2) / 2;
      const midV = (v1 + v2) / 2;

      // Pre-compute the red and golden-orange skin streaks
      //Stage 4: Rapid vertical stripes
      const oldStreak = clamp(Math.sin(u1 * 90 + Math.sin(v1 * 9) * 2) * 0.35 + (0.5 - v1) * 0.6);
      const oldAppleColor = [
        200 + 25 * oldStreak,
        35 + 140 * oldStreak,
        45
      ];

      //Stage 5+: Broader, smoother red & golden blush
      const wave = Math.sin(midU * 18 + Math.sin(midV * 6) * 1.5);
      const newStreak = clamp(wave * 0.3 + (0.45 - midV) * 0.65);
      const newAppleColor = [
        195 + 45 * newStreak,
        28 + 125 * newStreak,
        38 + 10 * newStreak
      ];

      faces.push({
        midU,
        midV,
        oldAppleColor,
        newAppleColor,
        corners: [
          getApplePoint(u1, v1),
          getApplePoint(u1, v2),
          getApplePoint(u2, v2),
          getApplePoint(u2, v1)
        ]
      });
    }
  }
  return faces;
}

// Pre-build a low-detail mesh (early stages) and a smooth high-detail mesh (later stages)
const lowDetailApple = createAppleMesh(14, 9);
const highDetailApple = createAppleMesh(64, 44);

const lightDirection = [-0.48, 0.77, -0.42];
const highlightDirection = normalize([lightDirection[0], lightDirection[1] + 0.43, lightDirection[2] - 0.9]);

const stageNames = [
  'Vertices',
  'Wireframe',
  'Flat shading',
  'Subdivision',
  'Base texturing',
  'Refined Texturing',
  'Specular highlights',
  'Shadows',
  'Final model'
];


// Draws the brown stem and green leaf on top of the apple
function drawStemAndLeaf(rotatePoint, opacity) {
  const toScreen = point => project3Dto2D(rotatePoint(point));
  
  ctx.globalAlpha = opacity;
  ctx.lineCap = 'round';
  ctx.lineWidth = 7;

  // Draw curved brown stem
  ctx.strokeStyle = '#7a4b2a';
  ctx.beginPath();
  ctx.moveTo(...toScreen([0, 0.7, 0]));
  ctx.quadraticCurveTo(...toScreen([0, 1.15, 0]), ...toScreen([0.18, 1.4, 0]));
  ctx.stroke();

  // Draw green leaf
  ctx.fillStyle = '#509140';
  ctx.beginPath();
  ctx.moveTo(...toScreen([0.05, 1.05, 0]));
  ctx.quadraticCurveTo(...toScreen([0.4, 1.55, 0.2]), ...toScreen([0.9, 1.2, 0]));
  ctx.quadraticCurveTo(...toScreen([0.45, 0.95, -0.2]), ...toScreen([0.05, 1.05, 0]));
  ctx.fill();

  ctx.globalAlpha = 1; // Reset transparency
}

const projectSelector = '#page1 > a.projectLink, #page1 > article';
function getSectionProgress() {
  const blocks = document.querySelectorAll(projectSelector);
  if (blocks.length < 2) return 0;

  const firstRect = blocks[0].getBoundingClientRect();
  const lastRect = blocks[blocks.length - 1].getBoundingClientRect();
  
  const startCenter = firstRect.top + scrollY + firstRect.height / 2;
  const endCenter = lastRect.top + scrollY + lastRect.height / 2;
  const currentCenter = scrollY + height / 2;

  const span = endCenter - startCenter;
  if (span <= 0) return 0;

  const ratio = clamp((currentCenter - startCenter) / span);
  return ratio * (stageNames.length - 1);
}

const clayColor =[190, 190, 200];

// Calculates the final shaded RGB string for a single face
function getFaceColor(face, currentStage, spinAngle, textureAmount, shineAmount) {
  let normal;

  // Faceted per-face normals
  if (currentStage < 4) {
    const edge1 = subtract(face.corners[2], face.corners[0]);
    const edge2 = subtract(face.corners[3], face.corners[1]);
    normal = normalize(crossProduct(edge1, edge2));

    const faceCenter = [
      (face.corners[0][0] + face.corners[2][0]) / 2,
      (face.corners[0][1] + face.corners[2][1]) / 2,
      (face.corners[0][2] + face.corners[2][2]) / 2
    ];
    if (dotProduct(normal, faceCenter) < 0) {
      normal = [-normal[0], -normal[1], -normal[2]];
    }
  } 
  // Smooth analytical normals
  else {
    const lon = face.midU * Math.PI * 2 + spinAngle;
    const lat = face.midV * Math.PI;
    normal = normalize([
      Math.sin(lat) * Math.cos(lon),
      -Math.cos(lat) * 0.85,
      Math.sin(lat) * Math.sin(lon)
    ]);
  }

  // Diffuse lighting + specular gloss highlight
  const brightness = 0.3 + 0.75 * Math.max(0, dotProduct(normal, lightDirection));
  
  // Pick OLD skin & tight gloss at Stage 4, NEW skin & soft gloss at Stage 5+
  const isNewSkin = currentStage >= 5;
  const activeAppleColor = isNewSkin ? face.newAppleColor : face.oldAppleColor;
  const glossPower = isNewSkin ? 18 : 30;
  const glossStrength = isNewSkin ? 165 : 190;

  const gloss = shineAmount * glossStrength * Math.pow(Math.max(0, dotProduct(normal, highlightDirection)), glossPower);

  // Blend clay to pre-computed appleColor, apply brightness, and add gloss
  const r = Math.min(255, (clayColor[0] * (1 - textureAmount) + activeAppleColor[0] * textureAmount) * brightness + gloss);
  const g = Math.min(255, (clayColor[1] * (1 - textureAmount) + activeAppleColor[1] * textureAmount) * brightness + gloss);
  const b = Math.min(255, (clayColor[2] * (1 - textureAmount) + activeAppleColor[2] * textureAmount) * brightness + gloss);

  return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
}

function drawFrame(time) {
  // Skip rendering if the user is on the "About Me" or "Achievements" tab
  if (canvas.style.display === 'none' || width <= 700) {
    // Update horizontal top bar on Page 2 and Page 3
    const maxScroll = document.documentElement.scrollHeight - height;
    const scrollPercent = maxScroll > 0 ? clamp(scrollY / maxScroll) * 100 : 0;
    progressBar.style.width = `${scrollPercent}%`;

    requestAnimationFrame(drawFrame);
    return;
  }

  // Calculate scroll progress (0.0 at top of page -> 8.0 at bottom)
  const sectionProgress = getSectionProgress();
  const progressRatio = clamp(sectionProgress / (stageNames.length - 1));
  const percent = progressRatio * 100;

  timelineFill.style.height = `${percent}%`;
  timelineThumb.style.top = `${percent}%`;

  // Highlight the closest project label
  if (timelineButtons.length > 0) {
    const activeIndex = Math.min(
      timelineButtons.length - 1,
      Math.round(progressRatio * (timelineButtons.length - 1))
    );
    timelineButtons.forEach((btn, idx) => {
      btn.classList.toggle('active', idx === activeIndex);
    });
  }
  // Determine current stage (0 to 7) and update the bottom-right text label
  const currentStage = Math.min(stageNames.length - 1, Math.round(sectionProgress));
  label.textContent = stageNames[currentStage];

  // Smooth fade-in values (0 to 1) for the later visual effects
  const fadeIn = stageNum => clamp((sectionProgress - stageNum + 0.5) * 2);
  const textureAmount = fadeIn(4);
  const shineAmount = fadeIn(6);
  const shadowAmount = fadeIn(7);
  const stemAmount = fadeIn(8);

  // Clear screen and draw the background floor grid
  ctx.clearRect(0, 0, width, height);
  ctx.lineWidth = 1;
  
  const gridCenter = project3Dto2D([0, -1.02, 0]);
  const gridFade = ctx.createRadialGradient(
    gridCenter[0], gridCenter[1], 10,
    gridCenter[0], gridCenter[1], Math.min(width, height) * 0.45
  );
  gridFade.addColorStop(0, 'rgba(68, 80, 107, 0.55)');
  gridFade.addColorStop(1, 'rgba(71, 24, 47, 0)');

ctx.lineWidth = 1;
for (let i = -3; i <= 3; i++) {
  drawPolygon([project3Dto2D([i, -1.02, -3]), project3Dto2D([i, -1.02, 3])], null, gridFade);
  drawPolygon([project3Dto2D([-3, -1.02, i]), project3Dto2D([3, -1.02, i])], null, gridFade);
}

  // Spin the apple based on time and scroll position
  const spinAngle = (reduceMotion ? 0 : time / 3000) + sectionProgress * 0.5;
  const rotateY = ([x, y, z]) => [
    x * Math.cos(spinAngle) - z * Math.sin(spinAngle),
    y,
    x * Math.sin(spinAngle) + z * Math.cos(spinAngle)
  ];

  // Switch to high-resolution mesh at Stage 3 ("Subdivision")
  const activeMesh = currentStage < 3 ? lowDetailApple : highDetailApple;

  const rotatedFaces = activeMesh.map(face => ({
    midU: face.midU,
    midV: face.midV,
    oldAppleColor: face.oldAppleColor,
    newAppleColor: face.newAppleColor,
    corners: face.corners.map(rotateY)
  }));


  // Draw floor shadow (Stage 6+)
  if (shadowAmount > 0) {
    const shadowPoints = rotatedFaces.flatMap(face => face.corners).map(([x, y, z]) => {
      const distanceToFloor = (y + 1) / lightDirection[1];
      return project3Dto2D([
        x - lightDirection[0] * distanceToFloor,
        -1,
        z - lightDirection[2] * distanceToFloor
      ]);
    });
    drawPolygon(getOuterOutline(shadowPoints), `rgba(5, 8, 16, ${0.65 * shadowAmount})`);
  }

  // Sort faces from furthest to closest so front faces draw over back faces
  for (const face of rotatedFaces) {
    face.depth = face.corners.reduce((sum, p) => sum + (p[1] * Math.sin(0.45) + p[2] * Math.cos(0.45)), 0);
  }
  rotatedFaces.sort((a, b) => b.depth - a.depth);

  // Draw each face of the apple
  for (const face of rotatedFaces) {
    const screenCorners = face.corners.map(project3Dto2D);

    // Skip faces pointing away from the camera (back-face culling)
    let windingArea = 0;
    for (let i = 0; i < 4; i++) {
      const p1 = screenCorners[i];
      const p2 = screenCorners[(i + 1) % 4];
      windingArea += p1[0] * p2[1] - p2[0] * p1[1];
    }
    if (windingArea > 0) continue;

    // Draw yellow dots at each corner
    if (currentStage === 0) {
      ctx.fillStyle = '#ffc857';
      for (const [sx, sy] of screenCorners) {
        ctx.fillRect(sx - 2, sy - 2, 4, 4);
      }
    } 
    // Draw hollow wireframe outlines
    else if (currentStage === 1) {
      drawPolygon(screenCorners, '#1d2433', '#eef1f7');
    } 

    // Draw shaded, textured, and glossy surface
    else {
      const finalColor = getFaceColor(face, currentStage, spinAngle, textureAmount, shineAmount);
      drawPolygon(screenCorners, finalColor, finalColor);
    }
  }

  // Draw the stem and leaf
  if (stemAmount > 0) {
    drawStemAndLeaf(rotateY, stemAmount);
  }
  requestAnimationFrame(drawFrame);
}

// Start the animation loop
requestAnimationFrame(drawFrame);

const watcher = new IntersectionObserver(
  entries => entries.forEach(e => e.target.classList.toggle('seen', e.isIntersecting)),
  { threshold: 0.55 });
document.querySelectorAll('#page1 > header, #page1 > a.projectLink, #page1 > article').forEach(el => watcher.observe(el));

// REMEMBER SCROLL POSITION
// Save the position when a project card is clicked
document.querySelectorAll('#page1 .projectLink').forEach(link => {
  link.addEventListener('click', () => {
    sessionStorage.setItem('worksScroll', window.scrollY);
  });
});

// Stop the browser doing its own scroll restoring
history.scrollRestoration = 'manual';

// Restore it once the page has finished loading
window.addEventListener('load', () => {
  const saved = sessionStorage.getItem('worksScroll');
  if (saved === null) return;
  window.scrollTo({ top: Number(saved), behavior: 'instant' });
  sessionStorage.removeItem('worksScroll'); // use it only once
});
