// 🔍 Search functionality
const searchInput = document.querySelector(".search-input");
const searchIcon = document.querySelector(".search-icon");

searchIcon.addEventListener("click", () => {
    const query = searchInput.value.trim();
    if (query !== "") {
        alert("You searched for: " + query);
    } else {
        alert("Please enter something to search");
    }
});

// ⬆️ Back to Top button
document.querySelector(".foot-panel1").addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// 🛒 Cart counter
let cartCount = 0;
const cart = document.querySelector(".nav-cart");

// Add counter span if not present
let countSpan = document.getElementById("cart-count");
if (!countSpan) {
    countSpan = document.createElement("span");
    countSpan.id = "cart-count";
    countSpan.style.marginLeft = "5px";
    cart.appendChild(countSpan);
}

cart.addEventListener("click", () => {
    cartCount++;
    countSpan.textContent = `(${cartCount})`;
});

// 📦 Click on product boxes
const boxes = document.querySelectorAll(".box");

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        const title = box.querySelector("h2").innerText;
        alert("Opening category: " + title);
    });
});

// 👋 Dynamic greeting
const greeting = document.querySelector(".nav-signin span");

const hour = new Date().getHours();

if (hour < 12) {
    greeting.textContent = "Good Morning";
} else if (hour < 18) {
    greeting.textContent = "Good Afternoon";
} else {
    greeting.textContent = "Good Evening";
}

// 🌐 Language toggle
const lang = document.querySelector(".nav-language");

lang.addEventListener("click", () => {
    if (lang.innerText.includes("EN")) {
        lang.innerHTML = '<i class="fa-solid fa-globe"></i> HI';
    } else {
        lang.innerHTML = '<i class="fa-solid fa-globe"></i> EN';
    }
});