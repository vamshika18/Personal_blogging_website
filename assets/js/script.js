'use strict';



/**
 * Add event listener on multiple elements
 */

const addEventOnElements = function (elements, eventType, callback) {
  for (let i = 0, len = elements.length; i < len; i++) {
    elements[i].addEventListener(eventType, callback);
  }
}



/**
 * MOBILE NAVBAR TOGGLER
 */

const navbar = document.querySelector("[data-navbar]");
const navTogglers = document.querySelectorAll("[data-nav-toggler]");

const toggleNav = () => {
  navbar.classList.toggle("active");
  document.body.classList.toggle("nav-active");
}

addEventOnElements(navTogglers, "click", toggleNav);



/**
 * HEADER ANIMATION
 * When scrolled donw to 100px header will be active
 */

const header = document.querySelector("[data-header]");
const backTopBtn = document.querySelector("[data-back-top-btn]");

window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    header.classList.add("active");
    backTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    backTopBtn.classList.remove("active");
  }
});



/**
 * SLIDER
 */

const slider = document.querySelector("[data-slider]");
const sliderContainer = document.querySelector("[data-slider-container]");
const sliderPrevBtn = document.querySelector("[data-slider-prev]");
const sliderNextBtn = document.querySelector("[data-slider-next]");

let totalSliderVisibleItems = Number(getComputedStyle(slider).getPropertyValue("--slider-items"));
let totalSlidableItems = sliderContainer.childElementCount - totalSliderVisibleItems;

let currentSlidePos = 0;

const moveSliderItem = function () {
  sliderContainer.style.transform = `translateX(-${sliderContainer.children[currentSlidePos].offsetLeft}px)`;
}

/**
 * NEXT SLIDE
 */

const slideNext = function () {
  const slideEnd = currentSlidePos >= totalSlidableItems;

  if (slideEnd) {
    currentSlidePos = 0;
  } else {
    currentSlidePos++;
  }

  moveSliderItem();
}

sliderNextBtn.addEventListener("click", slideNext);

/**
 * PREVIOUS SLIDE
 */

const slidePrev = function () {
  if (currentSlidePos <= 0) {
    currentSlidePos = totalSlidableItems;
  } else {
    currentSlidePos--;
  }

  moveSliderItem();
}

sliderPrevBtn.addEventListener("click", slidePrev);

/**
 * RESPONSIVE
 */
window.addEventListener("resize", function () {
  totalSliderVisibleItems = Number(getComputedStyle(slider).getPropertyValue("--slider-items"));
  totalSlidableItems = sliderContainer.childElementCount - totalSliderVisibleItems;

  moveSliderItem();
});
/* =======================================================
  eXTRA FEATURES TO MAKE SITE MORE ALIVE
   ======================================================= */

/**
 * Smooth Scroll for Anchor Links
 */
/**
 * Allow links with href="#" to scroll to top
 */
// Subscribe button functionality
document.getElementById("subscribeBtn").addEventListener("click", function () {
  const emailInput = document.getElementById("emailInput").value;
  const message = document.getElementById("subscribeMessage");

  if (emailInput === "") {
    message.style.color = "red";
    message.textContent = "Please enter a valid email address!";
  } else {
    message.style.color = "green";
    message.textContent = "You have successfully subscribed!";
    document.getElementById("emailInput").value = ""; // clear input after subscribe
  }
});



document.querySelectorAll('a[href="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});


/**
 * Image Modal (click on images to enlarge)
 */
const images = document.querySelectorAll("img");
const modal = document.createElement("div");
modal.id = "imgModal";
modal.style.cssText = `
  display:none; position:fixed; inset:0; background:rgba(0,0,0,0.8);
  justify-content:center; align-items:center; z-index:9999;
`;
modal.innerHTML = `<img id="modalImg" style="max-width:90%; max-height:90%; border-radius:8px;">`;
document.body.appendChild(modal);

const modalImg = document.getElementById("modalImg");

images.forEach(img => {
  img.addEventListener("click", () => {
    modal.style.display = "flex";
    modalImg.src = img.src;
  });
});

modal.addEventListener("click", () => (modal.style.display = "none"));


/**
 * Scroll Reveal Animations
 */
const revealElements = document.querySelectorAll(".section, .card, .headline");
const revealOnScroll = () => {
  revealElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }
  });
};

revealElements.forEach(el => {
  el.style.opacity = 0;
  el.style.transform = "translateY(40px)";
  el.style.transition = "all 0.6s ease-out";
});
window.addEventListener("scroll", revealOnScroll);
revealOnScroll(); // Run on load


/**
 * Dark/Light Mode Toggle
 */
const themeBtn = document.createElement("button");
themeBtn.innerText = "🌙 Dark Mode";
themeBtn.style.cssText = `
  position:fixed; bottom:80px; right:20px; z-index:1000; padding:10px 16px;
  border:none; border-radius:20px; background:#444; color:#fff; cursor:pointer;
`;
document.body.appendChild(themeBtn);

let darkMode = true;
themeBtn.addEventListener("click", () => {
  darkMode = !darkMode;
  document.body.classList.toggle("light-theme", !darkMode);
  themeBtn.innerText = darkMode ? "🌙 Dark Mode" : "☀️ Light Mode";
});


/**
 * Auto-play Slider (every 5s)
 */
setInterval(() => {
  if (document.hidden) return; // Pause if tab not active
  sliderNextBtn.click();
}, 5000);

// ---------- POST DATA ----------
const posts = {
  1: {
    title: "Helpful Tips for Working from Home as a Freelancer",
    image: "./assets/images/recent-post-1.jpg",
    text: "This is the detailed content for Post 1. You can add full blog details here."
  },
  2: {
    title: "Second Post Title",
    image: "./assets/images/recent-post-2.jpg",
    text: "This is the detailed content for Post 2."
  },
  3: {
    title: "Third Post Title",
    image: "./assets/images/recent-post-3.jpg",
    text: "This is the detailed content for Post 3."
  },
  4: {
    title: "Fourth Post Title",
    image: "./assets/images/recent-post-4.jpg",
    text: "This is the detailed content for Post 4."
  },
  5: {
    title: "Fifth Post Title",
    image: "./assets/images/recent-post-5.jpg",
    text: "This is the detailed content for Post 5."
  }
};
// ---------- RENDER POSTS & PAGINATION ----------
const postsPerPage = 2; // Number of posts per page
let currentPage = 1;

const postContainer = document.querySelector(".post-main");
const paginationContainer = document.querySelector(".pagination");

const renderPosts = (page = 1) => {
  postContainer.innerHTML = ""; // Clear existing posts
  const postKeys = Object.keys(posts);
  const start = (page - 1) * postsPerPage;
  const end = start + postsPerPage;
  const pagePosts = postKeys.slice(start, end);

  pagePosts.forEach(id => {
    const post = posts[id];
    const card = document.createElement("div");
    card.className = "post-card";
    card.dataset.post = id;
    card.style.cssText = "cursor:pointer; margin:10px; display:inline-block; width:45%; border:1px solid #ccc; border-radius:8px; overflow:hidden;";
    card.innerHTML = `
      <img src="${post.image}" style="width:100%; height:150px; object-fit:cover;">
      <h3 style="padding:10px;">${post.title}</h3>
    `;
    postContainer.appendChild(card);
  });

  renderPagination();
  attachPostClickEvents();
};

const renderPagination = () => {
  paginationContainer.innerHTML = "";
  const totalPages = Math.ceil(Object.keys(posts).length / postsPerPage);
  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;
    btn.style.cssText = "margin:5px; padding:5px 10px; cursor:pointer;";
    if (i === currentPage) btn.style.background = "#444"; btn.style.color = "#fff";
    btn.addEventListener("click", () => {
      currentPage = i;
      renderPosts(currentPage);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    paginationContainer.appendChild(btn);
  }
};

const attachPostClickEvents = () => {
  document.querySelectorAll(".post-card").forEach(card => {
    card.addEventListener("click", (e) => {
      const postId = card.dataset.post;
      const post = posts[postId];
      if (post) {
        modalTitle.textContent = post.title;
        modalImage.src = post.image;
        modalText.textContent = post.text;
        modal.style.display = "flex";
      }
    });
  });
};

// Initial render
renderPosts(currentPage);

// ---------- POST POPUP LOGIC ----------
const modal = document.getElementById("postModal");
const modalTitle = document.getElementById("modalTitle");
const modalImage = document.getElementById("modalImage");
const modalText = document.getElementById("modalText");
const modalClose = document.querySelector(".modal-close");

// Open modal when post card is clicked
document.querySelectorAll(".post-card").forEach(card => {
  card.addEventListener("click", (e) => {
    e.preventDefault(); // ✅ Stop <a href="#"> from jumping to top

    const postId = card.dataset.post;
    const post = posts[postId];
    if (post) {
      modalTitle.textContent = post.title;
      modalImage.src = post.image;
      modalText.textContent = post.text;
      modal.style.display = "flex";
    }
  });
});

// Close modal
modalClose.addEventListener("click", () => {
  modal.style.display = "none";
});

// Close modal if user clicks outside
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
