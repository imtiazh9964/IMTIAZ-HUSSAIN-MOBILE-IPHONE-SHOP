// ===============================
// NEXT LEVEL MOBILE SHOP
// script.js
// ===============================

// Cart Counter
let cartCount = 0;

// Buy Function
function buy() {
    cartCount++;

    const counter = document.getElementById("cart-count");

    if (counter) {
        counter.innerHTML = cartCount;
    }

    alert("✅ Product added to cart!");
}

// Hero Text Animation
const heroTitle = document.querySelector(".hero h1");

if (heroTitle) {

    const text = heroTitle.innerText;

    heroTitle.innerHTML = "";

    let i = 0;

    function typing() {

        if (i < text.length) {

            heroTitle.innerHTML += text.charAt(i);

            i++;

            setTimeout(typing, 70);

        }

    }

    typing();

}

// Sticky Header Shadow
window.addEventListener("scroll", function () {

    const header = document.querySelector("header");

    if (window.scrollY > 30) {

        header.style.boxShadow = "0 8px 20px rgba(0,0,0,.25)";

    } else {

        header.style.boxShadow = "none";

    }

});

// Scroll To Top Button
const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "20px";
topBtn.style.right = "20px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#00bfff";
topBtn.style.color = "#fff";
topBtn.style.fontSize = "20px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// Product Hover Animation
const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px) scale(1.03)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0) scale(1)";

    });

});

// Search Function
function searchProducts() {

    const input = document.getElementById("search");

    if (!input) return;

    const filter = input.value.toLowerCase();

    const products = document.querySelectorAll(".card");

    products.forEach(product => {

        const name = product.querySelector("h3").innerText.toLowerCase();

        if (name.includes(filter)) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });

}

console.log("✅ Next Level Mobile Shop Loaded Successfully");