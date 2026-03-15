const cards = document.querySelectorAll(".card");
const buttons = document.querySelectorAll(".filters button");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeBtn = document.querySelector(".close");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let visibleCards = [...cards];
let currentIndex = 0;

//filter
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.getAttribute("data-filter");
    visibleCards = [];

    cards.forEach((card) => {
      if (filter === "all" || card.classList.contains(filter)) {
        card.style.display = "block";
        visibleCards.push(card);
      } else {
        card.style.display = "none";
      }
    });
  });
});

//open lightbox
cards.forEach((card) => {
  card.addEventListener("click", () => {
    if (card.style.display === "none") return;

    visibleCards = [...cards].filter((c) => c.style.display !== "none");
    currentIndex = visibleCards.indexOf(card);

    lightbox.classList.add("show");
    lightboxImg.src = card.querySelector("img").src;
  });
});

//close
closeBtn.addEventListener("click", () => {
  lightbox.classList.remove("show");
});

//next
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % visibleCards.length;
  lightboxImg.src = visibleCards[currentIndex].querySelector("img").src;
});

//prev
prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + visibleCards.length) % visibleCards.length;
  lightboxImg.src = visibleCards[currentIndex].querySelector("img").src;
});

//keyboard support
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("show")) return;

  if (e.key === "ArrowRight") nextBtn.click();
  if (e.key === "ArrowLeft") prevBtn.click();
  if (e.key === "Escape") lightbox.classList.remove("show");
});
