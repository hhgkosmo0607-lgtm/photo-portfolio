const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");
const homeImage = document.querySelector("#homeImage");
const selectedGrid = document.querySelector("#selectedGrid");
const seriesLine = document.querySelector("#seriesLine");
const seriesDetails = document.querySelector("#seriesDetails");
const projectList = document.querySelector("#projectList");
const aboutCopy = document.querySelector("#aboutCopy");
const lightbox = document.querySelector(".lightbox");
const lightboxClose = document.querySelector(".lightbox-close");
const lightboxImage = document.querySelector("#lightboxImage");

const portfolioData = window.GREENFRAME_DATA ?? {
  homeImage: { src: "", alt: "" },
  selectedWorks: [],
  workSeries: [],
  projects: [],
  aboutText: ""
};

const placeholderImage =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='900'%3E%3Crect width='100%25' height='100%25' fill='%23f7f7f7'/%3E%3Ctext x='50%25' y='50%25' fill='%23888' font-size='34' font-family='sans-serif' text-anchor='middle' dominant-baseline='middle'%3E%EC%9D%B4%EB%AF%B8%EC%A7%80%20%EC%B6%94%EA%B0%80%3C/text%3E%3C/svg%3E";

const imageTag = (src, alt) =>
  `<img src="${src}" alt="${alt}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${placeholderImage}'" />`;

// 목록/그리드용 경량 썸네일 경로 (라이트박스는 원래 풀버전 경로 사용)
const thumbSrc = (src) => src.replace(/\.[^./]+$/, "-thumb.jpg");

const centerCardInView = (card) => {
  requestAnimationFrame(() => {
    card.scrollIntoView({ behavior: "smooth", block: "center" });
  });
};

const closeMenu = () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
};

const openLightbox = (work) => {
  lightboxImage.src = work.image;
  lightboxImage.alt = work.alt;

  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
  lightboxClose.focus();
};

const closeLightbox = () => {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
  lightboxImage.src = "";
};

const renderHome = () => {
  homeImage.innerHTML = imageTag(portfolioData.homeImage.src, portfolioData.homeImage.alt);
};

const renderSelectedWorks = () => {
  selectedGrid.innerHTML = portfolioData.selectedWorks
    .map(
      (work, index) => `
        <figure class="work-card" data-index="${index}" role="button" tabindex="0" aria-label="사진 크게 보기">
          ${imageTag(thumbSrc(work.image), work.alt)}
        </figure>
      `
    )
    .join("");

  selectedGrid.querySelectorAll(".work-card").forEach((card) => {
    const index = Number(card.dataset.index);
    const work = portfolioData.selectedWorks[index];

    card.addEventListener("click", () => openLightbox(work));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(work);
      }
    });
  });
};

const renderWorkSeries = () => {
  seriesLine.textContent = portfolioData.workSeries.map((item) => `${item.code} ${item.name}`).join("  ");

  seriesDetails.innerHTML = portfolioData.workSeries
    .map(
      (item) => `
        <article class="series-card">
          <button class="series-trigger" type="button" aria-expanded="false">
            <span class="series-code">${item.code}</span>
            <span class="series-heading">
              <strong>${item.name}</strong>
            </span>
          </button>
          <div class="series-gallery">
            ${item.photos
              .map(
                (photo, index) => `
                  <figure class="series-photo" data-series="${item.code}" data-photo-index="${index}" role="button" tabindex="0" aria-label="연작 사진 보기">
                    ${imageTag(thumbSrc(photo.image), photo.alt)}
                  </figure>
                `
              )
              .join("")}
          </div>
        </article>
      `
    )
    .join("");

  const seriesCards = seriesDetails.querySelectorAll(".series-card");

  seriesCards.forEach((card, seriesIndex) => {
    const trigger = card.querySelector(".series-trigger");
    const gallery = card.querySelector(".series-gallery");
    const series = portfolioData.workSeries[seriesIndex];

    trigger.addEventListener("click", () => {
      const isOpen = trigger.getAttribute("aria-expanded") === "true";

      seriesCards.forEach((otherCard) => {
        const otherTrigger = otherCard.querySelector(".series-trigger");
        otherTrigger.setAttribute("aria-expanded", "false");
        otherCard.classList.remove("is-open");
      });

      if (!isOpen) {
        trigger.setAttribute("aria-expanded", "true");
        card.classList.add("is-open");
        centerCardInView(card);
      }
    });

    gallery.querySelectorAll(".series-photo").forEach((photoNode) => {
      const photoIndex = Number(photoNode.dataset.photoIndex);
      const photo = series.photos[photoIndex];

      const handleSeriesPhotoAction = () => {
        if (!card.classList.contains("is-open")) {
          trigger.click();
          return;
        }

        openLightbox(photo);
      };

      photoNode.addEventListener("click", handleSeriesPhotoAction);
      photoNode.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleSeriesPhotoAction();
        }
      });
    });
  });
};

const renderProjects = () => {
  projectList.innerHTML = portfolioData.projects
    .map(
      (project, index) => `
        <article class="project-card">
          <button class="project-trigger" type="button" aria-expanded="false">
            <span class="project-name">${project.name}</span>
            <small>${project.summary}</small>
          </button>
          <div class="project-gallery" hidden>
            ${project.photos
              .map(
                (photo, photoIndex) => `
                  <figure class="project-photo" data-project-index="${index}" data-photo-index="${photoIndex}" role="button" tabindex="0" aria-label="장편 사진 크게 보기">
                    ${imageTag(thumbSrc(photo.image), photo.alt)}
                  </figure>
                `
              )
              .join("")}
          </div>
        </article>
      `
    )
    .join("");

  const projectCards = projectList.querySelectorAll(".project-card");

  projectCards.forEach((card, projectIndex) => {
    const trigger = card.querySelector(".project-trigger");
    const gallery = card.querySelector(".project-gallery");
    const project = portfolioData.projects[projectIndex];

    trigger.addEventListener("click", () => {
      const isOpen = trigger.getAttribute("aria-expanded") === "true";

      projectCards.forEach((otherCard) => {
        const otherTrigger = otherCard.querySelector(".project-trigger");
        const otherGallery = otherCard.querySelector(".project-gallery");
        otherTrigger.setAttribute("aria-expanded", "false");
        otherCard.classList.remove("is-open");
        otherGallery.hidden = true;
      });

      if (!isOpen) {
        trigger.setAttribute("aria-expanded", "true");
        card.classList.add("is-open");
        gallery.hidden = false;
        centerCardInView(card);
      }
    });

    gallery.querySelectorAll(".project-photo").forEach((photoNode) => {
      const photoIndex = Number(photoNode.dataset.photoIndex);
      const photo = project.photos[photoIndex];

      photoNode.addEventListener("click", () => openLightbox(photo));
      photoNode.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openLightbox(photo);
        }
      });
    });
  });
};

const renderAbout = () => {
  aboutCopy.textContent = portfolioData.aboutText;
};

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav.addEventListener("click", closeMenu);

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
    closeLightbox();
  }
});

renderHome();
renderSelectedWorks();
renderWorkSeries();
renderProjects();
renderAbout();
