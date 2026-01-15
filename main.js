function filterMenu(category) {
  const items = document.querySelectorAll(".menu-card");
  const buttons = document.querySelectorAll(".filter-btns .btn");

  buttons.forEach((btn) => btn.classList.remove("active"));
  event.target.classList.add("active");

  items.forEach((item) => {
    if (category === "all" || item.dataset.category === category) {
      item.style.display = "flex";
    } else {
      item.style.display = "none";
    }
  });
}
