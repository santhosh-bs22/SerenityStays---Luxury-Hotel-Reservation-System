const rooms = [
  {
    id: 1,
    title: "Deluxe King Room",
    price: 14900,
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description:
      "A spacious room with a plush king-sized bed, city views, and modern amenities. Perfect for a comfortable and luxurious stay.",
    guests: 2,
    beds: 1,
    type: "deluxe",
    location: "goa",
    rating: 4.8,
    reviews: 128,
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584138789803-8e313bd5b41a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 2,
    title: "Standard Double Room",
    price: 11200,
    image:
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description:
      "A comfortable room with two double beds, ideal for families or friends traveling together. All essential amenities are included.",
    guests: 4,
    beds: 2,
    type: "double",
    location: "kerala",
    rating: 4.5,
    reviews: 87,
    images: [
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 3,
    title: "Premium Lake View Room",
    price: 18700,
    image:
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description:
      "A breathtaking room with panoramic views of the serene lake. A perfect retreat for nature lovers and a truly peaceful getaway.",
    guests: 2,
    beds: 1,
    type: "premium",
    location: "himachal",
    rating: 4.8,
    reviews: 91,
    images: [
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582582621959-48d27397dc69?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 4,
    title: "Single Business Room",
    price: 9700,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description:
      "A compact and efficient room designed for business travelers. It features a dedicated workspace, high-speed internet, and all essential comforts.",
    guests: 1,
    beds: 1,
    type: "single",
    location: "mumbai",
    rating: 4.3,
    reviews: 112,
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584138789803-8e313bd5b41a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 5,
    title: "Terrace Garden Room",
    price: 16800,
    image:
      "https://images.unsplash.com/photo-1582582621959-48d27397dc69?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description:
      "Enjoy a private terrace with lush greenery and comfortable seating. This room offers a serene escape in the heart of the city.",
    guests: 2,
    beds: 1,
    type: "deluxe",
    location: "chennai",
    rating: 4.6,
    reviews: 82,
    images: [
      "https://images.unsplash.com/photo-1582582621959-48d27397dc69?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596436889150-84c4f9f7a759?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 6,
    title: "Royal Palace Suite",
    price: 45000,
    image:
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description:
      "The epitome of luxury with a grand living room, a master bedroom, and a private dining area. Experience true royal treatment.",
    guests: 4,
    beds: 2,
    type: "suite",
    location: "rajasthan",
    rating: 5.0,
    reviews: 75,
    images: [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584138789803-8e313bd5b41a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 7,
    title: "Mountain View Cottage",
    price: 13000,
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description:
      "A cozy cottage with a rustic charm and spectacular views of the Himalayan mountains. Ideal for a tranquil and scenic retreat.",
    guests: 2,
    beds: 1,
    type: "cottage",
    location: "himachal",
    rating: 4.7,
    reviews: 110,
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582582621959-48d27397dc69?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 8,
    title: "Poolside Cabana Room",
    price: 17500,
    image:
      "https://images.unsplash.com/photo-1582582621959-48d27397dc69?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description:
      "This room offers direct access to the hotel's stunning swimming pool. A perfect choice for those who love to relax by the water.",
    guests: 2,
    beds: 1,
    type: "deluxe",
    location: "goa",
    rating: 4.7,
    reviews: 135,
    images: [
      "https://images.unsplash.com/photo-1582582621959-48d27397dc69?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 9,
    title: "Family Suite",
    price: 26200,
    image:
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description:
      "A spacious suite with separate rooms for parents and children. Includes fun amenities for kids and relaxing spaces for adults.",
    guests: 5,
    beds: 3,
    type: "suite",
    location: "chennai",
    rating: 4.7,
    reviews: 78,
    images: [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1610488056291-7f8a8b16e138?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584138789803-8e313bd5b41a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    ],
  },
];

// Current user state
let currentUser = null;
let currentRoom = null;
let currentBooking = null;
let intendedSection = "rooms"; // Variable to store the intended page

// Format currency in Indian Rupees
function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

// Show toast notification
function showToast(message, type = "success") {
  const toast = document.getElementById("toast");
  const toastMessage = document.getElementById("toast-message");

  toastMessage.textContent = message;
  toast.className = `toast toast-${type}`;
  toast.style.display = "flex";

  setTimeout(() => {
    toast.classList.add("show");
  }, 100);

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => {
      toast.style.display = "none";
    }, 300);
  }, 3000);
}

// Initialize the page
document.addEventListener("DOMContentLoaded", function () {
  renderRooms();
  initAnimations();
  setupEventListeners();
  checkAuthState();

  // Set minimum date for check-in to today
  const today = new Date().toISOString().split("T")[0];
  document.getElementById("check-in").setAttribute("min", today);
  document.getElementById("check-in-detail").setAttribute("min", today);
});

// Set up event listeners
function setupEventListeners() {
  // Mobile menu toggle
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");

  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    const mobileAuth = document.querySelector(".auth-buttons.mobile");
    if (navMenu.classList.contains("active") && !currentUser && !mobileAuth) {
      const newMobileAuth = document.createElement("div");
      newMobileAuth.className = "auth-buttons mobile";
      newMobileAuth.innerHTML = `
                        <button class="btn btn-outline" onclick="showSection('login')">Sign In</button>
                        <button class="btn btn-primary" onclick="showSection('register')">Sign Up</button>
                    `;
      navMenu.appendChild(newMobileAuth);
    } else if (!navMenu.classList.contains("active") && mobileAuth) {
      mobileAuth.remove();
    }
  });

  // Navigation links
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href").substring(1);
      showSection(targetId);
      navMenu.classList.remove("active");
    });
  });

  // Update check-out min date and price on change
  const checkInInput = document.getElementById("check-in-detail");
  const checkOutInput = document.getElementById("check-out-detail");
  const guestsInput = document.getElementById("guests-detail");

  if (checkInInput && checkOutInput) {
    checkInInput.addEventListener("change", updatePricing);
    checkOutInput.addEventListener("change", updatePricing);
    guestsInput.addEventListener("change", updatePricing);
  }
}

// Check authentication state
function checkAuthState() {
  const userData = localStorage.getItem("currentUser");
  if (userData) {
    currentUser = JSON.parse(userData);
    updateAuthUI(true);
  } else {
    updateAuthUI(false);
  }
}

// Update UI based on authentication state
function updateAuthUI(isLoggedIn) {
  const authButtons = document.querySelector(".auth-buttons");
  const mobileAuth = document.querySelector(".auth-buttons.mobile");

  if (isLoggedIn) {
    authButtons.innerHTML = `
                    <button class="btn btn-outline" onclick="showSection('dashboard')">
                        <i class="fas fa-user"></i> Dashboard
                    </button>
                    <button class="btn btn-primary" onclick="logout()">
                        <i class="fas fa-sign-out-alt"></i> Logout
                    </button>
                `;
    if (mobileAuth) {
      mobileAuth.innerHTML = `
                        <button class="btn btn-outline" onclick="showSection('dashboard')">
                            <i class="fas fa-user"></i> Dashboard
                        </button>
                        <button class="btn btn-primary" onclick="logout()">
                            <i class="fas fa-sign-out-alt"></i> Logout
                        </button>
                    `;
    }
  } else {
    authButtons.innerHTML = `
                    <button class="btn btn-outline" onclick="showSection('login')">Sign In</button>
                    <button class="btn btn-primary" onclick="showSection('register')">Sign Up</button>
                `;
    if (mobileAuth) {
      mobileAuth.innerHTML = `
                        <button class="btn btn-outline" onclick="showSection('login')">Sign In</button>
                        <button class="btn btn-primary" onclick="showSection('register')">Sign Up</button>
                    `;
    }
  }
}

// Show a specific section and hide others
function showSection(sectionId) {
  const sections = [
    "rooms",
    "room-details",
    "booking",
    "dashboard",
    "login",
    "register",
    "confirmation",
  ];

  // Check if the user is trying to access a protected page
  const protectedPages = ["booking", "dashboard"];
  if (protectedPages.includes(sectionId) && !currentUser) {
    showToast("Please sign in to view this page.", "error");
    intendedSection = sectionId; // Store the page they wanted to see
    showSection("login");
    return; // Stop the function here
  }

  sections.forEach((section) => {
    const element = document.getElementById(section);
    if (element) {
      if (section === sectionId) {
        element.style.display = "block";
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        element.style.display = "none";
      }
    }
  });

  // Update active nav link
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === `#${sectionId}` || (sectionId === "home" && href === "#")) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  if (sectionId === "dashboard") {
    updateDashboard();
  }
}

// Render rooms to the page
function renderRooms() {
  const roomsGrid = document.querySelector(".rooms-grid");
  roomsGrid.innerHTML = "";

  rooms.forEach((room) => {
    const roomCard = document.createElement("div");
    roomCard.className = "room-card animate";
    roomCard.innerHTML = `
                    <div class="room-img">
                        <img src="${room.image}" alt="${room.title}">
                        <div class="room-price">${formatCurrency(
                          room.price
                        )}/night</div>
                    </div>
                    <div class="room-details">
                        <h3 class="room-title">${room.title}</h3>
                        <div class="room-rating">
                            ${renderRatingStars(room.rating)}
                            <span>(${room.rating}/5 • ${
      room.reviews
    } reviews)</span>
                        </div>
                        <div class="room-features">
                            <div class="room-feature"><i class="fas fa-user"></i> ${
                              room.guests
                            } Guests</div>
                            <div class="room-feature"><i class="fas fa-bed"></i> ${
                              room.beds
                            } ${room.beds > 1 ? "Beds" : "Bed"}</div>
                            <div class="room-feature"><i class="fas fa-map-marker-alt"></i> ${getLocationName(
                              room.location
                            )}</div>
                        </div>
                        <p class="room-description">${room.description}</p>
                        <button class="btn btn-primary" onclick="viewRoomDetails(${
                          room.id
                        })">View Details</button>
                    </div>
                `;
    roomsGrid.appendChild(roomCard);
  });
}

// Render rating stars
function renderRatingStars(rating) {
  let stars = "";
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  for (let i = 0; i < fullStars; i++) {
    stars += '<i class="fas fa-star"></i>';
  }

  if (hasHalfStar) {
    stars += '<i class="fas fa-star-half-alt"></i>';
  }

  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  for (let i = 0; i < emptyStars; i++) {
    stars += '<i class="far fa-star"></i>';
  }

  return stars;
}

// Get location name from code
function getLocationName(locationCode) {
  const locations = {
    goa: "Goa",
    rajasthan: "Rajasthan",
    kerala: "Kerala",
    himachal: "Himachal Pradesh",
    mumbai: "Mumbai",
    chennai: "Chennai",
    jaipur: "Jaipur",
    delhi: "New Delhi",
    agra: "Agra",
  };
  return locations[locationCode] || locationCode;
}

// Initialize animations
function initAnimations() {
  const animatedElements = document.querySelectorAll(".animate");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animated");
        }
      });
    },
    { threshold: 0.1 }
  );
  animatedElements.forEach((element) => {
    observer.observe(element);
  });
}

// Filter rooms based on selected filters
function filterRooms() {
  // This function relies on a non-existent element with id="price-range"
  // and a non-existent element with id="price-output".
  // You might want to remove this function or add the necessary HTML elements.
  const priceRange = document.getElementById("price-range").value;
  const roomType = document.getElementById("room-type").value;
  const location = document.getElementById("location").value;

  const filteredRooms = rooms.filter((room) => {
    return (
      room.price <= priceRange &&
      (roomType === "all" || room.type === roomType) &&
      (location === "all" || room.location === location)
    );
  });

  renderFilteredRooms(filteredRooms);
}

// Render filtered rooms
function renderFilteredRooms(filteredRooms) {
  const roomsGrid = document.querySelector(".rooms-grid");
  roomsGrid.innerHTML = "";

  if (filteredRooms.length === 0) {
    roomsGrid.innerHTML = `
                    <div class="no-results" style="grid-column: 1 / -1; text-align: center; padding: 60px;">
                        <i class="fas fa-search" style="font-size: 3rem; color: var(--text-light); margin-bottom: 20px;"></i>
                        <h3 style="color: var(--primary); margin-bottom: 15px;">No rooms found</h3>
                        <p style="color: var(--text-light);">Try adjusting your filters to find more options.</p>
                        <button class="btn btn-primary" onclick="resetFilters()" style="margin-top: 20px;">Reset Filters</button>
                    </div>
                `;
    return;
  }

  filteredRooms.forEach((room) => {
    const roomCard = document.createElement("div");
    roomCard.className = "room-card animate";
    roomCard.innerHTML = `
                    <div class="room-img">
                        <img src="${room.image}" alt="${room.title}">
                        <div class="room-price">${formatCurrency(
                          room.price
                        )}/night</div>
                    </div>
                    <div class="room-details">
                        <h3 class="room-title">${room.title}</h3>
                        <div class="room-rating">
                            ${renderRatingStars(room.rating)}
                            <span>(${room.rating}/5 • ${
      room.reviews
    } reviews)</span>
                        </div>
                        <div class="room-features">
                            <div class="room-feature"><i class="fas fa-user"></i> ${
                              room.guests
                            } Guests</div>
                            <div class="room-feature"><i class="fas fa-bed"></i> ${
                              room.beds
                            } ${room.beds > 1 ? "Beds" : "Bed"}</div>
                            <div class="room-feature"><i class="fas fa-map-marker-alt"></i> ${getLocationName(
                              room.location
                            )}</div>
                        </div>
                        <p class="room-description">${room.description}</p>
                        <button class="btn btn-primary" onclick="viewRoomDetails(${
                          room.id
                        })">View Details</button>
                    </div>
                `;
    roomsGrid.appendChild(roomCard);
  });
}

// Reset filters
function resetFilters() {
  // This function relies on a non-existent element with id="price-range"
  // and a non-existent element with id="price-output".
  document.getElementById("price-range").value = 50000;
  //document.getElementById("price-output").textContent = "₹2,500 - ₹50,000"; // Function does not exist
  document.getElementById("room-type").value = "all";
  document.getElementById("location").value = "all";
  renderRooms();
}

// Search hotels
function searchHotels() {
  const destination = document.getElementById("destination").value;
  const checkIn = document.getElementById("check-in").value;
  const checkOut = document.getElementById("check-out").value;
  const guests = document.getElementById("guests").value;

  if (!destination || !checkIn || !checkOut) {
    showToast("Please fill all search fields", "error");
    return;
  }
  showToast(`Searching for hotels in ${destination}`, "success");
  showSection("rooms");
  filterRooms(); // Apply filter based on search
}

// View room details
function viewRoomDetails(roomId) {
  const room = rooms.find((r) => r.id === roomId);
  if (room) {
    currentRoom = room;

    document.getElementById("main-img").src = room.images[0];
    document.getElementById("detail-room-title").textContent = room.title;
    document.getElementById("detail-room-description").textContent =
      room.description;

    const galleryThumbs = document.querySelectorAll(".gallery-thumb img");
    room.images.forEach((imgSrc, index) => {
      if (galleryThumbs[index]) {
        galleryThumbs[index].src = imgSrc;
        galleryThumbs[index].parentElement.onclick = () => changeImage(imgSrc);
      }
    });

    const ratingContainer = document.querySelector(".room-rating");
    ratingContainer.innerHTML = `
                    ${renderRatingStars(room.rating)}
                    <span>(${room.rating}/5 • ${room.reviews} reviews)</span>
                `;

    const checkInInput = document.getElementById("check-in-detail");
    const checkOutInput = document.getElementById("check-out-detail");
    const guestsInput = document.getElementById("guests-detail");

    checkInInput.value = "";
    checkOutInput.value = "";
    guestsInput.value = room.guests > 4 ? "4" : room.guests.toString();

    updatePricing();

    showSection("room-details");
  }
}

// Update pricing based on selected dates
function updatePricing() {
  const checkIn = document.getElementById("check-in-detail").value;
  const checkOut = document.getElementById("check-out-detail").value;
  const priceDetails = document.querySelector(".booking-widget .price-details");

  if (!checkIn || !checkOut) {
    priceDetails.innerHTML = "";
    return;
  }

  const nights = calculateNights(checkIn, checkOut);
  if (nights <= 0) {
    priceDetails.innerHTML = `<p style="color: #dc3545; text-align: center;">Please select a valid date range.</p>`;
    return;
  }

  const { total, serviceFee, taxes, grandTotal } = calculateCosts(
    currentRoom.price,
    nights
  );

  priceDetails.innerHTML = `
            <div class="price-row">
                <span>${formatCurrency(
                  currentRoom.price
                )} x ${nights} nights</span>
                <span>${formatCurrency(total)}</span>
            </div>
            <div class="price-row">
                <span>Service fee</span>
                <span>${formatCurrency(serviceFee)}</span>
            </div>
            <div class="price-row">
                <span>Taxes</span>
                <span>${formatCurrency(taxes)}</span>
            </div>
            <div class="price-row price-total">
                <span>Total</span>
                <span>${formatCurrency(grandTotal)}</span>
            </div>
        `;
}

// Change room image in gallery
function changeImage(src) {
  document.getElementById("main-img").src = src;
}

// Select payment method
function selectPayment(method) {
  const cardForm = document.getElementById("card-form");
  const upiForm = document.getElementById("upi-form");
  const paymentMethods = document.querySelectorAll(".payment-method");
  paymentMethods.forEach((m) => m.classList.remove("active"));
  event.currentTarget.classList.add("active");

  if (method === "card") {
    cardForm.style.display = "block";
    upiForm.style.display = "none";
  } else if (method === "upi") {
    cardForm.style.display = "none";
    upiForm.style.display = "block";
  }
}

// Add to cart functionality (directs to booking page)
function addToCart() {
  if (!currentUser) {
    showToast("Please sign in to book a room", "error");
    intendedSection = "room-details"; // Set intended page
    showSection("login");
    return;
  }

  const checkIn = document.getElementById("check-in-detail").value;
  const checkOut = document.getElementById("check-out-detail").value;
  const guests = document.getElementById("guests-detail").value;

  if (!checkIn || !checkOut) {
    showToast("Please select check-in and check-out dates", "error");
    return;
  }

  const nights = calculateNights(checkIn, checkOut);
  if (nights <= 0) {
    showToast("Check-out date must be after check-in date", "error");
    return;
  }

  const { total, serviceFee, taxes, grandTotal } = calculateCosts(
    currentRoom.price,
    nights
  );

  currentBooking = {
    id: Date.now(),
    room: currentRoom,
    checkIn,
    checkOut,
    guests,
    nights,
    total: grandTotal,
    status: "confirmed",
    date: new Date().toISOString(),
    bookingRef: "SS" + Math.floor(100000 + Math.random() * 900000),
  };

  // Update booking summary on the booking page
  document.getElementById("summary-img").src = currentRoom.image;
  document.getElementById("summary-price").textContent = `${formatCurrency(
    currentRoom.price
  )}/night`;
  document.getElementById("summary-title").textContent = currentRoom.title;
  document.getElementById("summary-guests").textContent = `${guests} Guests`;
  document.getElementById("summary-beds").textContent = `${currentRoom.beds} ${
    currentRoom.beds > 1 ? "Beds" : "Bed"
  }`;
  document.getElementById("summary-nights").textContent = `${nights} Nights`;

  document.getElementById("summary-price-details").innerHTML = `
                    <div class="price-row">
                        <span>${formatCurrency(
                          currentRoom.price
                        )} x ${nights} nights</span>
                        <span>${formatCurrency(total)}</span>
                    </div>
                    <div class="price-row">
                        <span>Service fee</span>
                        <span>${formatCurrency(serviceFee)}</span>
                    </div>
                    <div class="price-row">
                        <span>Taxes</span>
                        <span>${formatCurrency(taxes)}</span>
                    </div>
                    <div class="price-row price-total">
                        <span>Total</span>
                        <span>${formatCurrency(grandTotal)}</span>
                    </div>
                `;

  showSection("booking");
}

// Calculate number of nights
function calculateNights(checkIn, checkOut) {
  const oneDay = 24 * 60 * 60 * 1000;
  const firstDate = new Date(checkIn);
  const secondDate = new Date(checkOut);
  return Math.round(Math.abs((firstDate - secondDate) / oneDay));
}

// Calculate costs
function calculateCosts(pricePerNight, nights) {
  const total = pricePerNight * nights;
  const serviceFee = Math.round(total * 0.05);
  const taxes = Math.round(total * 0.12);
  const grandTotal = total + serviceFee + taxes;
  return { total, serviceFee, taxes, grandTotal };
}

// Process payment and confirm booking
function processPayment() {
  if (!currentBooking) {
    showToast("Please select a room first", "error");
    showSection("rooms");
    return;
  }

  const firstName = document.getElementById("first-name").value;
  const lastName = document.getElementById("last-name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;

  if (!firstName || !lastName || !email || !phone) {
    showToast("Please fill in all personal information fields", "error");
    return;
  }

  // Save booking to local storage
  let bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
  bookings.push(currentBooking);
  localStorage.setItem("bookings", JSON.stringify(bookings));

  // Update confirmation details
  const confirmationDetails = document.querySelector(".confirmation-details");
  confirmationDetails.innerHTML = `
                <div class="detail-row">
                    <span>Booking Reference:</span>
                    <span>${currentBooking.bookingRef}</span>
                </div>
                <div class="detail-row">
                    <span>Room Type:</span>
                    <span>${currentBooking.room.title}</span>
                </div>
                <div class="detail-row">
                    <span>Check-in:</span>
                    <span>${formatDate(currentBooking.checkIn)}</span>
                </div>
                <div class="detail-row">
                    <span>Check-out:</span>
                    <span>${formatDate(currentBooking.checkOut)}</span>
                </div>
                <div class="detail-row">
                    <span>Guests:</span>
                    <span>${currentBooking.guests} Adults</span>
                </div>
                <div class="detail-row">
                    <span>Hotel:</span>
                    <span>The Grand Serenity, ${getLocationName(
                      currentBooking.room.location
                    )}</span>
                </div>
                <div class="detail-row price-total">
                    <span>Total Amount:</span>
                    <span>${formatCurrency(currentBooking.total)}</span>
                </div>
            `;

  showSection("confirmation");
  showToast("Booking confirmed successfully!", "success");
}

// Format date for display
function formatDate(dateString) {
  const options = { year: "numeric", month: "long", day: "numeric" };
  return new Date(dateString).toLocaleDateString("en-IN", options);
}

// Print confirmation
function printConfirmation() {
  window.print();
}

// Login functionality
function login() {
  currentUser = {
    id: 1,
    name: "Santhosh B S",
    email: "santhosh220506@gmail.com",
    phone: "+91 7695801106",
  };
  localStorage.setItem("currentUser", JSON.stringify(currentUser));
  showToast("Login successful!", "success");
  updateAuthUI(true);

  // Redirect to the intended section or the dashboard by default
  if (
    intendedSection &&
    intendedSection !== "login" &&
    intendedSection !== "register"
  ) {
    showSection(intendedSection);
  } else {
    showSection("dashboard");
  }
  intendedSection = "rooms"; // Reset the variable after use.
  return false;
}

// Register functionality
function register() {
  currentUser = {
    id: 1,
    name: "Santhosh B S",
    email: "santhosh220506@gmail.com",
    phone: "+91 7695801106",
  };
  localStorage.setItem("currentUser", JSON.stringify(currentUser));
  showToast("Account created successfully!", "success");
  updateAuthUI(true);

  // Redirect to the intended section or the dashboard by default
  if (
    intendedSection &&
    intendedSection !== "login" &&
    intendedSection !== "register"
  ) {
    showSection(intendedSection);
  } else {
    showSection("dashboard");
  }
  intendedSection = "rooms"; // Reset the variable after use.
  return false;
}

// Logout functionality
function logout() {
  currentUser = null;
  localStorage.removeItem("currentUser");
  showToast("Logged out successfully", "success");
  updateAuthUI(false);
  showSection("rooms");
}

// Change dashboard tab
function changeDashboardTab(tab) {
  const bookingsTab = document.getElementById("dashboard-bookings");
  const profileTab = document.getElementById("dashboard-profile");
  const menuItems = document.querySelectorAll(".menu-item");

  menuItems.forEach((item) => item.classList.remove("active"));
  event.currentTarget.classList.add("active");

  if (tab === "bookings") {
    bookingsTab.style.display = "block";
    profileTab.style.display = "none";
    updateDashboard();
  } else if (tab === "profile") {
    bookingsTab.style.display = "none";
    profileTab.style.display = "block";
  }
}

// Update dashboard with real-time data
function updateDashboard() {
  const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
  const bookingsContainer = document.getElementById("dashboard-bookings");
  const profileName = document.querySelector(".profile-name");
  const profileEmail = document.querySelector(".profile-email");

  if (currentUser) {
    profileName.textContent = currentUser.name;
    profileEmail.textContent = currentUser.email;
  }

  if (bookings.length === 0) {
    bookingsContainer.innerHTML = `
                    <div style="text-align: center; padding: 40px;">
                        <i class="fas fa-calendar-times" style="font-size: 3rem; color: var(--text-light); margin-bottom: 20px;"></i>
                        <h3 style="color: var(--text); margin-bottom: 15px;">No bookings yet</h3>
                        <p style="color: var(--text-light);">You haven't made any bookings yet.</p>
                        <button class="btn btn-primary" onclick="showSection('rooms')" style="margin-top: 20px;">Browse Rooms</button>
                    </div>
                `;
    return;
  }

  const today = new Date().toISOString().split("T")[0];
  const currentBookings = bookings.filter(
    (b) => b.checkOut >= today && b.status === "confirmed"
  );
  const pastBookings = bookings.filter(
    (b) => b.checkOut < today || b.status === "cancelled"
  );

  let html = "";

  if (currentBookings.length > 0) {
    html += "<h3>Current Bookings</h3>";
    currentBookings.forEach((booking) => {
      html += `
                        <div class="booking-card">
                            <div class="booking-img">
                                <img src="${booking.room.image}" alt="${
        booking.room.title
      }">
                            </div>
                            <div class="booking-details">
                                <span class="booking-status status-${
                                  booking.status
                                }">${
        booking.status.charAt(0).toUpperCase() + booking.status.slice(1)
      }</span>
                                <h4>${booking.room.title}</h4>
                                <p><i class="far fa-calendar"></i> Check-in: ${formatDate(
                                  booking.checkIn
                                )}</p>
                                <p><i class="far fa-calendar"></i> Check-out: ${formatDate(
                                  booking.checkOut
                                )}</p>
                                <p><i class="fas fa-rupee-sign"></i> Total: ${formatCurrency(
                                  booking.total
                                )}</p>
                                <p><i class="fas fa-map-marker-alt"></i> ${getLocationName(
                                  booking.room.location
                                )}</p>
                            </div>
                            <div class="booking-actions">
                                <button class="btn btn-outline">Modify</button>
                                <button class="btn btn-secondary" onclick="cancelBooking(${
                                  booking.id
                                })">Cancel Booking</button>
                            </div>
                        </div>
                    `;
    });
  }

  if (pastBookings.length > 0) {
    html += '<h3 style="margin-top: 40px;">Past & Cancelled Bookings</h3>';
    pastBookings.forEach((booking) => {
      html += `
                        <div class="booking-card">
                            <div class="booking-img">
                                <img src="${booking.room.image}" alt="${
        booking.room.title
      }">
                            </div>
                            <div class="booking-details">
                                <span class="booking-status status-cancelled">Cancelled</span>
                                <h4>${booking.room.title}</h4>
                                <p><i class="far fa-calendar"></i> Check-in: ${formatDate(
                                  booking.checkIn
                                )}</p>
                                <p><i class="far fa-calendar"></i> Check-out: ${formatDate(
                                  booking.checkOut
                                )}</p>
                                <p><i class="fas fa-rupee-sign"></i> Total: ${formatCurrency(
                                  booking.total
                                )}</p>
                                <p><i class="fas fa-map-marker-alt"></i> ${getLocationName(
                                  booking.room.location
                                )}</p>
                            </div>
                            <div class="booking-actions">
                                <button class="btn btn-outline">Book Again</button>
                                <button class="btn btn-secondary">View Details</button>
                            </div>
                        </div>
                    `;
    });
  }

  bookingsContainer.innerHTML = html;
}

// Cancel booking
function cancelBooking(bookingId) {
  let bookings = JSON.parse(localStorage.getItem("bookings") || "[]");

  // Find the booking and change its status
  const bookingToCancel = bookings.find((booking) => booking.id === bookingId);
  if (bookingToCancel) {
    bookingToCancel.status = "cancelled";
  }

  // Save the updated bookings to local storage
  localStorage.setItem("bookings", JSON.stringify(bookings));

  // Show a success message
  showToast("Booking cancelled successfully", "success");

  // Refresh the dashboard to reflect the change
  updateDashboard();
}
