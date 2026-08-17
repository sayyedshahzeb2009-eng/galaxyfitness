/* =========================================
   GALAXY FITNESS
   INTERACTIVE WEBSITE SCRIPT
========================================= */


/* MOBILE MENU */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

  navLinks.classList.toggle("mobile-open");

});


/* CLOSE MENU WHEN CLICKING LINK */

document.querySelectorAll(".nav-links a").forEach(link => {

  link.addEventListener("click", () => {
    navLinks.classList.remove("mobile-open");
  });

});


/* SCROLL REVEAL */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("active");

        revealObserver.unobserve(entry.target);

      }

    });

  },
  {
    threshold: 0.12
  }
);


revealElements.forEach(element => {

  revealObserver.observe(element);

});


/* NAVBAR SCROLL EFFECT */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

  if (window.scrollY > 50) {

    navbar.style.background = "rgba(5,5,7,.92)";
    navbar.style.boxShadow = "0 10px 40px rgba(0,0,0,.25)";

  } else {

    navbar.style.background = "rgba(5,5,7,.65)";
    navbar.style.boxShadow = "none";

  }

});


/* CUSTOM CURSOR */

const cursor = document.querySelector(".cursor");
const cursorGlow = document.querySelector(".cursor-glow");

if (window.innerWidth > 800) {

  document.addEventListener("mousemove", e => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

    cursorGlow.style.left = e.clientX + "px";
    cursorGlow.style.top = e.clientY + "px";

  });

}


/* PARALLAX HERO OBJECT */

const heroVisual = document.querySelector(".hero-visual");

if (heroVisual && window.innerWidth > 900) {

  document.addEventListener("mousemove", e => {

    const x = (window.innerWidth / 2 - e.clientX) / 80;
    const y = (window.innerHeight / 2 - e.clientY) / 80;

    heroVisual.style.transform =
      `translate(${x}px, ${y}px)`;

  });

}


/* CARD TILT EFFECT */

document.querySelectorAll(".program-card").forEach(card => {

  card.addEventListener("mousemove", e => {

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX =
      ((y / rect.height) - 0.5) * -8;

    const rotateY =
      ((x / rect.width) - 0.5) * 8;

    card.style.transform =
      `perspective(700px)
       rotateX(${rotateX}deg)
       rotateY(${rotateY}deg)
       translateY(-5px)`;

  });


  card.addEventListener("mouseleave", () => {

    card.style.transform = "";

  });

});


/* NUMBER COUNTER */

function animateCounter(element, target, suffix = "") {

  let start = 0;

  const duration = 1200;
  const startTime = performance.now();

  function update(currentTime) {

    const progress =
      Math.min((currentTime - startTime) / duration, 1);

    const eased =
      1 - Math.pow(1 - progress, 3);

    const value =
      start + (target - start) * eased;

    element.textContent =
      value.toFixed(target % 1 ? 1 : 0) + suffix;

    if (progress < 1) {

      requestAnimationFrame(update);

    }

  }

  requestAnimationFrame(update);

}


/* COUNTERS */

const counterSection =
  document.querySelector(".stats-section");

let countersStarted = false;

const counterObserver =
  new IntersectionObserver(entries => {

    if (
      entries[0].isIntersecting &&
      !countersStarted
    ) {

      countersStarted = true;

      const stats =
        document.querySelectorAll(".big-stat strong");

      if (stats[0])
        animateCounter(stats[0], 4.9, "");

      if (stats[1])
        animateCounter(stats[1], 144, "+");

      if (stats[2])
        animateCounter(stats[2], 8, "+");

    }

  }, {
    threshold: .5
  });


if (counterSection) {

  counterObserver.observe(counterSection);

}


/* SMOOTH INTERNAL LINKS */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", function(e) {

    const target =
      document.querySelector(this.getAttribute("href"));

    if (!target) return;

    e.preventDefault();

    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  });

});


/* SIMPLE MOBILE NAV STYLE */

const mobileStyle = document.createElement("style");

mobileStyle.textContent = `

@media(max-width:1000px){

  .nav-links.mobile-open{

    display:flex;

    position:absolute;

    top:70px;
    left:0;
    right:0;

    flex-direction:column;

    gap:0;

    background:rgba(5,5,7,.98);

    border-bottom:1px solid rgba(255,255,255,.08);

    backdrop-filter:blur(20px);

  }

  .nav-links.mobile-open a{

    padding:20px 25px;

    border-bottom:1px solid rgba(255,255,255,.06);

  }

}

@media(min-width:801px){

  .cursor{

    position:fixed;

    width:7px;
    height:7px;

    border-radius:50%;

    background:#d7ff00;

    pointer-events:none;

    z-index:99999;

    transform:translate(-50%,-50%);

  }

  .cursor-glow{

    position:fixed;

    width:100px;
    height:100px;

    border-radius:50%;

    background:rgba(215,255,0,.08);

    filter:blur(20px);

    pointer-events:none;

    z-index:99998;

    transform:translate(-50%,-50%);

  }

}

`;

document.head.appendChild(mobileStyle);


/* PAGE LOAD */

window.addEventListener("load", () => {

  document.body.classList.add("loaded");

});
