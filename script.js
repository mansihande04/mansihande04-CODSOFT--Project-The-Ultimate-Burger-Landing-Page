
   // Select all small burger images
const burgerImages = document.querySelectorAll(".burger img");
// Select the big burger image
const bigBurger = document.querySelector(".toggle img.active");
// Select the order button
const orderBtn = document.querySelector(".btn:first-of-type");

// Change big image when clicking a small one
burgerImages.forEach(img => {
    img.addEventListener("click", () => {
        bigBurger.src = img.src;
    });
});

// Show alert on Order Now button click
orderBtn.addEventListener("click", (e) => {
    e.preventDefault(); // Prevent page reload
    alert("Thanks for ordering! 🍔 Your burger is on the way.");
});

