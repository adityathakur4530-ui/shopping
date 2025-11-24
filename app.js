const productData = [
  {
    name: "Velvet Draped Dress",
    brand: "Pulse Studio",
    price: 3899,
    mrp: 5299,
    rating: 4.6,
    tag: "Occasion • New-in",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Oversized Utility Jacket",
    brand: "North 56",
    price: 2799,
    mrp: 3999,
    rating: 4.5,
    tag: "Winter Edit",
    image:
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Airflex Running Shoes",
    brand: "Aether",
    price: 4599,
    mrp: 6299,
    rating: 4.8,
    tag: "Express 2-day",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Glass Glow Serum Duo",
    brand: "Selene Labs",
    price: 1899,
    mrp: 2299,
    rating: 4.7,
    tag: "Vegan • Bestseller",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Kids Cozy Coord",
    brand: "TinyPulse",
    price: 1599,
    mrp: 2199,
    rating: 4.9,
    tag: "Limited",
    image:
      "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Seamless Yoga Set",
    brand: "Pulse Active",
    price: 2499,
    mrp: 3299,
    rating: 4.5,
    tag: "Studio Run Club",
    image:
      "https://images.unsplash.com/photo-1549576490-b0b4831ef60a?auto=format&fit=crop&w=600&q=80",
  },
];

const wishlistKey = "pulse-wishlist";
const grid = document.querySelector(".product-grid .grid");
const header = document.getElementById("site-header");
const primaryNav = document.getElementById("primary-nav");
const menuToggle = document.getElementById("menu-toggle");
const scrollTopBtn = document.getElementById("scroll-top");
const wishlistCount = document.getElementById("wishlist-count");
const searchInput = document.getElementById("search-input");
const searchPopover = document.getElementById("search-popover");
const carousel = document.getElementById("drop-carousel");
const testimonialSlider = document.getElementById("testimonial-slider");
const saleTimer = document.getElementById("sale-timer");

const searchSuggestions = [
  "Linen co-ords",
  "Wedding sarees",
  "Statement heels",
  "Minimal jewellery",
  "Monsoon athleisure",
  "Work bags",
];

const wishlistState = new Set(JSON.parse(localStorage.getItem(wishlistKey) || "[]"));

function formatCurrency(value) {
  return `₹${value.toLocaleString("en-IN")}`;
}

function renderProducts() {
  const fragment = document.createDocumentFragment();
  productData.forEach((item) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}" loading="lazy" />
      <div>
        <p class="tag">${item.tag}</p>
        <h3>${item.brand}</h3>
        <p>${item.name}</p>
      </div>
      <div class="card-meta">
        <span>⭐ ${item.rating}</span>
      </div>
      <div class="price">
        ${formatCurrency(item.price)}
        <span>${formatCurrency(item.mrp)}</span>
      </div>
      <div class="card-actions">
        <button class="btn ghost add-bag">Add to bag</button>
        <button class="wishlist-btn" data-item="${item.name}">♡</button>
      </div>
    `;
    fragment.appendChild(card);
  });
  grid.appendChild(fragment);
}

function hydrateWishlistUI() {
  const buttons = document.querySelectorAll(".wishlist-btn");
  buttons.forEach((btn) => {
    const key = btn.dataset.item;
    if (wishlistState.has(key)) {
      btn.classList.add("active");
      btn.textContent = "♥";
    } else {
      btn.classList.remove("active");
      btn.textContent = "♡";
    }
  });
  wishlistCount.textContent = wishlistState.size;
}

function toggleWishlist(item) {
  if (wishlistState.has(item)) {
    wishlistState.delete(item);
  } else {
    wishlistState.add(item);
  }
  localStorage.setItem(wishlistKey, JSON.stringify([...wishlistState]));
  hydrateWishlistUI();
}

function bindProductEvents() {
  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".wishlist-btn");
    if (btn) {
      toggleWishlist(btn.dataset.item);
    }
  });
}

function initNav() {
  menuToggle?.addEventListener("click", () => {
    primaryNav.classList.toggle("open");
  });

  window.addEventListener("scroll", () => {
    if (window.scrollY > 30) {
      header.classList.add("scrolled");
      scrollTopBtn.classList.add("show");
    } else {
      header.classList.remove("scrolled");
      scrollTopBtn.classList.remove("show");
    }
  });

  scrollTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initSearch() {
  searchInput?.addEventListener("input", (event) => {
    const value = event.target.value.toLowerCase();
    searchPopover.innerHTML = "";
    if (!value) {
      searchPopover.classList.remove("show");
      return;
    }
    const filtered = searchSuggestions.filter((term) => term.toLowerCase().includes(value));
    if (!filtered.length) {
      searchPopover.classList.remove("show");
      return;
    }
    filtered.forEach((term) => {
      const li = document.createElement("li");
      li.textContent = term;
      li.addEventListener("click", () => {
        searchInput.value = term;
        searchPopover.classList.remove("show");
      });
      searchPopover.appendChild(li);
    });
    searchPopover.classList.add("show");
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".search")) {
      searchPopover.classList.remove("show");
    }
  });
}

function initCarousel() {
  const buttons = document.querySelectorAll("[data-carousel]");
  let autoScroll;

  function scroll(direction) {
    const cardWidth = carousel.querySelector(".drop-card").offsetWidth + 24;
    carousel.scrollBy({ left: direction === "next" ? cardWidth : -cardWidth, behavior: "smooth" });
  }

  function startAutoScroll() {
    autoScroll = setInterval(() => scroll("next"), 4000);
  }

  function stopAutoScroll() {
    clearInterval(autoScroll);
  }

  buttons.forEach((btn) =>
    btn.addEventListener("click", () => scroll(btn.dataset.carousel))
  );

  carousel.addEventListener("mouseenter", stopAutoScroll);
  carousel.addEventListener("mouseleave", startAutoScroll);
  startAutoScroll();
}

function initTestimonials() {
  const cards = testimonialSlider.querySelectorAll("article");
  let index = 0;

  setInterval(() => {
    cards.forEach((card, idx) => {
      card.style.opacity = idx === index ? 1 : 0.2;
    });
    index = (index + 1) % cards.length;
  }, 5000);
}

function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  document.querySelectorAll(".reveal").forEach((section) => observer.observe(section));
}

function initSaleTimer() {
  let seconds = 8 * 60 + 32;
  setInterval(() => {
    seconds -= 1;
    if (seconds < 0) seconds = 8 * 60 + 32;
    const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");
    saleTimer.textContent = `${mins}:${secs}`;
  }, 1000);
}

renderProducts();
hydrateWishlistUI();
bindProductEvents();
initNav();
initSearch();
initCarousel();
initTestimonials();
initReveal();
initSaleTimer();

