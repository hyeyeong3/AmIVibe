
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

// 메뉴 항목 클릭 시 메뉴 자동 닫기
const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");

        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "메뉴 열기");
    });
});

// 스크롤에 따른 UI 변경 기능
const nav = document.querySelector("nav");
const scrollTopButton = document.querySelector(".scroll-top");

// 스크롤 이벤트
window.addEventListener("scroll", () => {
    const scrollPosition = window.scrollY;

    // 60px 이상 스크롤하면 네비게이션에 클래스 추가
    nav.classList.toggle("scrolled", scrollPosition > 60);

    // 300px 이상 스크롤하면 맨 위로 이동 버튼 표시
    scrollTopButton.classList.toggle("visible", scrollPosition > 300);
});

// 맨 위로 이동 버튼 클릭 이벤트
scrollTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});