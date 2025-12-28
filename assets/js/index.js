var Allsections = document.querySelectorAll("section");
var AllLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", function () {
  scrollSpy();
});
scrollSpy();
function scrollSpy() {
  {
    var targetSection;
    for (let i = 0; i < Allsections.length; i++) {
      if (this.scrollY >= Allsections[i].offsetTop) {
        targetSection = Allsections[i].getAttribute("id");
      }
    }
    for (let i = 0; i < AllLinks.length; i++) {
      if (AllLinks[i].getAttribute("href") == `#${targetSection}`) {
        AllLinks[i].classList.add("active");
      } else {
        AllLinks[i].classList.remove("active");
      }
    }
  }
}
document
  .getElementById("theme-toggle-button")
  .addEventListener("click", function () {
    document.querySelector("html").classList.toggle("dark");
  });
document
  .getElementById("settings-toggle")
  .addEventListener("click", function () {
    document
      .getElementById("settings-sidebar")
      .classList.toggle("translate-x-full");
  });

var AllFontsBtn = document.querySelectorAll(".myFonts button");

for (let i = 0; i < AllFontsBtn.length; i++) {
  AllFontsBtn[i].addEventListener("click", function () {
    for (let j = 0; j < AllFontsBtn.length; j++) {
      AllFontsBtn[j].classList.remove("active");
    }
    AllFontsBtn[i].classList.add("active");
    if (AllFontsBtn[i].getAttribute("data-font") === "alexandria") {
      document.body.classList.add("font-alexandria");
      document.body.classList.remove("font-cairo");
      document.body.classList.remove("font-tajawal");
    } else if (AllFontsBtn[i].getAttribute("data-font") === "cairo") {
      document.body.classList.add("font-cairo");
      document.body.classList.remove("font-alexandria");
      document.body.classList.remove("font-tajawal");
    } else if (AllFontsBtn[i].getAttribute("data-font") === "tajawal") {
      document.body.classList.add("font-tajawal");
      document.body.classList.remove("font-alexandria");
      document.body.classList.remove("font-cairo");
    }
  });
}

var AllfiltersBtn = document.querySelectorAll("#portfolio-filters button");

for (let i = 0; i < AllfiltersBtn.length; i++) {
  AllfiltersBtn[i].addEventListener("click", function () {
    var allCardsPortf = document.querySelectorAll(".portfolio-item");
    var categ = AllfiltersBtn[i].getAttribute("data-filter");
    for (let x = 0; x < AllfiltersBtn.length; x++) {
      AllfiltersBtn[x].classList.remove(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary"
      );
    }

    AllfiltersBtn[i].classList.add(
      "active",
      "bg-linear-to-r",
      "from-primary",
      "to-secondary"
    );
    for (let i = 0; i < allCardsPortf.length; i++) {
      allCardsPortf[i].style.transition = "all 0.3s ease 0s";
      allCardsPortf[i].style.transform = "scale(0.6)";
      allCardsPortf[i].style.opacity = "0";

      setTimeout(function () {
        allCardsPortf[i].style.display = "none";
      }, 400);

      setTimeout(function () {
        allCardsPortf[i].style.display = "block";

        if (
          allCardsPortf[i].getAttribute("data-category") === categ ||
          categ === "all"
        ) {
          allCardsPortf[i].style.display = "block";

          setTimeout(function () {
            allCardsPortf[i].style.transition = "all 0.3s ease 0s";
            allCardsPortf[i].style.transform = "scale(1)";
            allCardsPortf[i].style.opacity = "1";
          }, 100);
        }
      }, 400);
    }
  });
}

var widthCard = document.querySelector(".testimonial-card").offsetWidth;
console.log(widthCard);

var index = 0;

document
  .getElementById("next-testimonial")
  .addEventListener("click", function () {
    index++;

    if (index === 4) {
      index = 0;
    }

    update();
  });
document
  .getElementById("prev-testimonial")
  .addEventListener("click", function () {
    index--;

    if (index < 0) {
      index = 3;
    }

    update();
  });

function update() {
  document.getElementById(
    "testimonials-carousel"
  ).style.transform = `translateX(${widthCard * index}px)`;
}
var allIndicators = document.querySelectorAll(".carousel-indicator");
console.log(allIndicators);

for (let i = 0; i < allIndicators.length; i++) {
  allIndicators[i].addEventListener("click", function () {
    index = i;
    update();

    for (let j = 0; j < allIndicators.length; j++) {
      allIndicators[j].classList.remove("active", "bg-accent", "scale-125");
    }

    allIndicators[i].classList.add("active", "bg-accent", "scale-125");
  });
}

var up = document.querySelector("#scroll-to-top");
var hero = document.querySelector("#hero-section");

window.addEventListener("scroll", function () {
  const sectionTop = hero.getBoundingClientRect().top;
  const sectionHeight = hero.offsetHeight;

  if (-1 * sectionTop >= sectionHeight / 2) {
    up.classList.remove("opacity-0", "invisible");
  } else {
    up.classList.add("opacity-0", "invisible");
  }
});

up.addEventListener("click", function () {
  const heroTop = hero.offsetTop;
  window.scrollTo({
    top: heroTop,
    behavior: "smooth",
  });
});
