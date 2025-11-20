// HEADER IMAGE POPUP
const header_image = document.getElementById("header-img");
const header_image_popup_container = document.getElementById("header-image-popup");
header_image.addEventListener("click", function() {
  if(header_image_popup_container.style.display === "none" || header_image_popup_container.style.display === "") {
    header_image_popup_container.style.display = "block";
    const rect = header_image.getBoundingClientRect();
    header_image_popup_container.style.top = rect.bottom + "px";
    header_image_popup_container.style.left = rect.left + "px";
  } else {
    header_image_popup_container.style.display = "none";
  }
});

// HEADER PLACEHOLDER CHANGE
document.addEventListener("DOMContentLoaded", function () {
  const searchBox = document.querySelector("#header-placeholder-change input");
  if (searchBox) {
    const container = document.querySelector("#header-placeholder-change");
    container.addEventListener("click", function () {
      setTimeout(() => {
        searchBox.placeholder = "Airpad Pro Earband";
      }, 1000);
    });
  }
});


// HEADER ICON
document.addEventListener("DOMContentLoaded", function() {
  const header_icon = document.getElementById("header-icon");
  const header_container = document.getElementById("header-icon-container");
  const header_closeBtn = document.getElementById("header-icon-container-close-btn");
  header_icon.addEventListener("click", function() {
    header_container.style.display = "block";
  });
  header_closeBtn.addEventListener("click", function() {
    header_container.style.display = "none";
  });
});

// HEART ICON CHANGE
document.querySelectorAll('.heart_change_icon').forEach(icon => {
    icon.addEventListener('click', () => {
        if (icon.classList.contains('heart_change_icon')) {
            icon.classList.toggle('heart_change_icon_active');
        }
    });
});

// PRODUCTS SECTION 2
const filterBtn = document.getElementById("open-products-2-container");
const filterBox = document.getElementById("products-2-container");
if (filterBtn && filterBox) {
    function toggleFilterBox() {
        if (filterBox.style.display === "flex") {
            filterBox.style.display = "none";
        } else {
            filterBox.style.display = "flex";
        }
    }
    filterBtn.addEventListener("click", toggleFilterBox);
}