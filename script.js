
// ================= REDUCED MOTION =================

const reduced = matchMedia(
  "(prefers-reduced-motion: reduce)"
);


// ================= MOBILE MENU =================

const menu = document.querySelector(".menu");
const nav = document.querySelector("#nav-links");

function closeMenu() {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
  menu.textContent = "☰";
}

menu.addEventListener("click", () => {

  const open = nav.classList.toggle("open");

  menu.setAttribute("aria-expanded", String(open));

  menu.textContent = open ? "×" : "☰";

});

nav.querySelectorAll("a").forEach((link) => {

  link.addEventListener("click", closeMenu);

});

document.addEventListener("keydown", (event) => {

  if (
    event.key === "Escape" &&
    nav.classList.contains("open")
  ) {

    closeMenu();
    menu.focus();

  }

});


// ================= SCROLL PROGRESS =================

const progress = document.getElementById("progress");

const sections = [
  ...document.querySelectorAll("main[id], section[id]")
];

let pending = false;

function updateScroll() {

  const total =
    document.documentElement.scrollHeight - innerHeight;

  const percentage = total > 0
    ? Math.min(100, Math.max(0, scrollY / total * 100))
    : 0;

  progress.style.width = `${percentage}%`;

  let active = sections[0].id;

  for (const section of sections) {

    if (section.getBoundingClientRect().top <= 130) {

      active = section.id;

    }

  }

  nav.querySelectorAll("a").forEach((link) => {

    const selected = link.hash === "#" + active;

    link.classList.toggle("active", selected);

    if (selected) {

      link.setAttribute("aria-current", "location");

    } else {

      link.removeAttribute("aria-current");

    }

  });

  pending = false;

}

window.addEventListener("scroll", () => {

  if (!pending) {

    pending = true;

    requestAnimationFrame(updateScroll);

  }

}, { passive: true });

window.addEventListener("resize", updateScroll);

updateScroll();


// ================= PROJECT FILTERING =================

const filters = [
  ...document.querySelectorAll(".filter")
];

const projects = [
  ...document.querySelectorAll("#projects .project")
];

filters.forEach((button) => {

  button.addEventListener("click", () => {

    const category = button.dataset.filter;

    filters.forEach((item) => {

      const selected = item === button;

      item.classList.toggle("active", selected);

      item.setAttribute(
        "aria-pressed",
        String(selected)
      );

    });

    projects.forEach((project) => {

      const visible =
        category === "all" ||
        project.dataset.category === category;

      project.hidden = !visible;

      if (visible) {

        project.classList.add("visible");

      }

    });

  });

});


// ================= CERTIFICATE LIGHTBOX =================

const dialog = document.querySelector("#lightbox");

const preview = dialog.querySelector("img");

const closeButton = dialog.querySelector(".close");

let trigger;

document.querySelectorAll(".zoom").forEach((button) => {

  button.addEventListener("click", () => {

    const image = button.querySelector("img");

    if (typeof dialog.showModal !== "function") {

      window.open(
        image.src,
        "_blank",
        "noopener"
      );

      return;

    }

    trigger = button;

    preview.src = image.src;

    preview.alt = image.alt;

    dialog.showModal();

  });

});

closeButton.addEventListener("click", () => {

  dialog.close();

});

dialog.addEventListener("click", (event) => {

  if (event.target === dialog) {

    const rect = dialog.getBoundingClientRect();

    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    ) {

      dialog.close();

    }

  }

});

dialog.addEventListener("close", () => {

  trigger?.focus();

});


// ================= SCROLL REVEAL =================

if (
  !reduced.matches &&
  "IntersectionObserver" in window
) {

  const observer = new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    },

    {
      threshold: 0.08
    }

  );

  document.querySelectorAll(
    ".section .card, .section .project, .section .title"
  ).forEach((element) => {

    element.classList.add("reveal");

    observer.observe(element);

  });

}


// ================= MOUSE GLOW =================

if (
  !reduced.matches &&
  matchMedia("(pointer: fine)").matches
) {

  window.addEventListener("pointermove", (event) => {

    document.body.style.setProperty(
      "--mx",
      event.clientX + "px"
    );

    document.body.style.setProperty(
      "--my",
      event.clientY + "px"
    );

  }, { passive: true });

}


// ================= ROTATING ROLE =================

const role = document.querySelector("#role-extra");

const phrases = [
  "· Python & Data Analysis",
  "· Applied AI",
  "· Front-End Development"
];

let phrase = 0;

let timer;

function rotateRole() {

  if (reduced.matches || document.hidden) {

    return;

  }

  phrase = (phrase + 1) % phrases.length;

  role.animate(
    [
      { opacity: 1 },
      { opacity: 0 }
    ],
    {
      duration: 160,
      fill: "forwards"
    }
  ).finished.then(() => {

    role.textContent = phrases[phrase];

    role.animate(
      [
        { opacity: 0 },
        { opacity: 1 }
      ],
      {
        duration: 260,
        fill: "forwards"
      }
    );

  }).catch(() => {});

}

if (!reduced.matches && role.animate) {

  timer = setInterval(rotateRole, 3500);

}

reduced.addEventListener?.("change", () => {

  clearInterval(timer);

  if (!reduced.matches && role.animate) {

    timer = setInterval(rotateRole, 3500);

  }

});


// ================= ANIMATED NEURAL NETWORK =================

const canvas = document.querySelector("#network");

const ctx = canvas.getContext("2d");

let nodes = [];

let width = 0;

let height = 0;

let frame = 0;

let inView = true;


// Set canvas dimensions

function resizeCanvas() {

  const rect = canvas.getBoundingClientRect();

  width = rect.width;

  height = rect.height;

  const density = Math.min(
    window.devicePixelRatio || 1,
    2
  );

  canvas.width = width * density;

  canvas.height = height * density;

  ctx.setTransform(
    density, 0, 0,
    density, 0, 0
  );

  const nodeCount = width < 700 ? 22 : 42;

  nodes = Array.from(
    { length: nodeCount },
    () => ({

      x: Math.random() * width,

      y: Math.random() * height,

      vx: (Math.random() - 0.5) * 0.32,

      vy: (Math.random() - 0.5) * 0.32

    })
  );

}


// Draw and animate network

function drawNetwork() {

  frame = 0;

  if (
    !inView ||
    document.hidden ||
    reduced.matches
  ) {

    return;

  }

  ctx.clearRect(0, 0, width, height);

  for (let i = 0; i < nodes.length; i++) {

    const node = nodes[i];

    node.x += node.vx;

    node.y += node.vy;

    if (node.x < 0 || node.x > width) {

      node.vx *= -1;

    }

    if (node.y < 0 || node.y > height) {

      node.vy *= -1;

    }

    // Draw individual node

    ctx.fillStyle = "rgba(141,170,255,0.35)";

    ctx.beginPath();

    ctx.arc(
      node.x,
      node.y,
      1.6,
      0,
      Math.PI * 2
    );

    ctx.fill();


    // Draw connections between nearby nodes

    for (let j = i + 1; j < nodes.length; j++) {

      const other = nodes[j];

      const distance = Math.hypot(
        node.x - other.x,
        node.y - other.y
      );

      if (distance < 140) {

        const opacity =
          0.11 * (1 - distance / 140);

        ctx.strokeStyle =
          `rgba(101,225,220,${opacity})`;

        ctx.beginPath();

        ctx.moveTo(node.x, node.y);

        ctx.lineTo(other.x, other.y);

        ctx.stroke();

      }

    }

  }

  frame = requestAnimationFrame(drawNetwork);

}


// Start animation only when needed

function startNetwork() {

  if (
    !frame &&
    inView &&
    !document.hidden &&
    !reduced.matches
  ) {

    frame = requestAnimationFrame(drawNetwork);

  }

}


if (ctx) {

  resizeCanvas();

  window.addEventListener(
    "resize",
    resizeCanvas
  );

  if ("IntersectionObserver" in window) {

    const networkObserver =
      new IntersectionObserver(([entry]) => {

        inView = entry.isIntersecting;

        startNetwork();

      });

    networkObserver.observe(canvas);

  }

  document.addEventListener(
    "visibilitychange",
    startNetwork
  );

  reduced.addEventListener?.(
    "change",
    startNetwork
  );

  startNetwork();

}
