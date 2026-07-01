const images = document.querySelectorAll(".gallery img");

images.forEach(img => {
    img.addEventListener("click", () => {

        const overlay = document.createElement("div");
        overlay.style.position = "fixed";
        overlay.style.top = "0";
        overlay.style.left = "0";
        overlay.style.width = "100%";
        overlay.style.height = "100%";
        overlay.style.background = "rgba(0,0,0,0.9)";
        overlay.style.display = "flex";
        overlay.style.justifyContent = "center";
        overlay.style.alignItems = "center";
        overlay.style.zIndex = "9999";

        const bigImg = document.createElement("img");
        bigImg.src = img.src;
        bigImg.style.maxWidth = "90%";
        bigImg.style.maxHeight = "90%";
        bigImg.style.borderRadius = "15px";

        overlay.appendChild(bigImg);
        document.body.appendChild(overlay);

        overlay.addEventListener("click", () => {
            overlay.remove();
        });

    });
});
const sections = document.querySelectorAll("section");

function showSections() {
    sections.forEach(sec => {
        if (window.innerHeight + window.scrollY >= sec.offsetTop + 100) {
            sec.classList.add("show");
        }
    });
}

// Показываем сразу после загрузки страницы
window.addEventListener("load", showSections);

// И при прокрутке
window.addEventListener("scroll", showSections);

const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("light");
    });
}
const pages = [
    { name: "Главная", link: "index.html" },
    { name: "О практике", link: "practice.html" },
    { name: "Галерея", link: "gallery.html" },
    { name: "Руководитель", link: "teacher.html" },
    { name: "Проекты", link: "projects.html" }
];

const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

if (searchInput && searchResults) {

    searchInput.addEventListener("input", () => {

        const value = searchInput.value.toLowerCase();

        searchResults.innerHTML = "";

        if (value === "") {
            searchResults.style.display = "none";
            return;
        }

        const found = pages.filter(page =>
            page.name.toLowerCase().includes(value)
        );

        if (found.length === 0) {
            searchResults.innerHTML = "<a href='#'>Ничего не найдено</a>";
        } else {

            found.forEach(page => {

                searchResults.innerHTML += `
                    <a href="${page.link}">${page.name}</a>
                `;

            });

        }

        searchResults.style.display = "block";

    });

}
/* ===== СЛАЙДЕР ===== */

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

if (slides.length > 0) {

    setInterval(() => {

        slides[currentSlide].classList.remove("active");

        currentSlide++;

        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }

        slides[currentSlide].classList.add("active");

    }, 3000);

}
/* ===== КНОПКА НАВЕРХ ===== */

const topBtn = document.getElementById("topBtn");

if (topBtn) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {
            topBtn.classList.add("show");
        } else {
            topBtn.classList.remove("show");
        }

    });

}