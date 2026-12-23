
console.log("Portfolio JavaScript 연결 성공!");

// 다크모드 전환 기능
const themeToggle = document.querySelector(".theme-toggle");

themeToggle.addEventListener("click", () => {
    const currentTheme = document.body.getAttribute("data-theme");

    if (currentTheme === "dark") {
        document.body.removeAttribute("data-theme");
        themeToggle.textContent = "🌙";
    } else {
        document.body.setAttribute("data-theme", "dark");
        themeToggle.textContent = "☀️";
    }
});

// 햄버거 메뉴 전환 기능
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    const isExpanded = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isExpanded);

    if (isExpanded) {
        menuToggle.textContent = "✕";
        menuToggle.setAttribute("aria-label", "메뉴 닫기");
    } else {
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-label", "메뉴 열기");
    }
});