
console.log("Portfolio JavaScript 연결 성공!");

// 다크모드 전환 기능
const themeToggle = document.querySelector(".theme-toggle");

// 저장된 테마 불러오기
const savedTheme = localStorage.getItem("theme");

// 저장된 테마가 dark라면 다크 모드 적용
if (savedTheme === "dark") {
    document.body.setAttribute("data-theme", "dark");
    themeToggle.textContent = "☀️";
} else {
    document.body.removeAttribute("data-theme");
    themeToggle.textContent = "🌙";
}

// 버튼 클릭 시 테마 전환
themeToggle.addEventListener("click", () => {
    const currentTheme = document.body.getAttribute("data-theme");

    if (currentTheme === "dark") {
        document.body.removeAttribute("data-theme");
        themeToggle.textContent = "🌙";

        // 라이트 모드 저장
        localStorage.setItem("theme", "light");
    } else {
        document.body.setAttribute("data-theme", "dark");
        themeToggle.textContent = "☀️";

        // 다크 모드 저장
        localStorage.setItem("theme", "dark");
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

// 스크롤 애니메이션 기능
if ("IntersectionObserver" in window) {

    // JavaScript가 정상적으로 작동할 때만 애니메이션 준비
    document.body.classList.add("js-enabled");

    // Intersection Observer 생성
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                // 요소가 화면에 들어왔는지 확인
                if (entry.isIntersecting) {

                    // 화면에 나타나는 클래스 추가
                    entry.target.classList.add("is-visible");

                    // 한 번 나타난 요소는 더 이상 관찰하지 않음
                    observer.unobserve(entry.target);
                }

            });

        },

        {
            threshold: 0.2
        }
    );

    // reveal 클래스가 있는 요소들을 관찰 대상으로 등록
    const revealElements = document.querySelectorAll(".reveal");

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });

}