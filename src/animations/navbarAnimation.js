import { gsap } from "gsap";
export function initNavbarScroll() {
    const navbar = document.querySelector("nav");
    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });
}
export function initActiveSectionHighlight() {
    const navLinks = document.querySelectorAll("nav ul li a");
    const sections = [
        document.querySelector("#heroViewport"), // use this instead of #home
        ...document.querySelectorAll("#about, #tracks, #timeline, #sponsors, #prizes, #team, #faq")
    ];
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                let id = entry.target.id;
                if (id === "heroViewport") {
                    id = "home";
                }
                navLinks.forEach(link => {
                    link.classList.remove("active");
                    if (link.dataset.section === id) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }, {
        threshold: 0.6
    });
    sections.forEach(section => observer.observe(section));
}
export function initHamburgerMenu() {
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.querySelector("nav ul");
    const spans = hamburger.querySelectorAll("span");
    if (!hamburger || !navLinks) return;
    let menuOpen = false;
    hamburger.addEventListener("click", () => {
        if (!menuOpen) {
            gsap.to(navLinks, {
                opacity: 1,
                visibility: "visible",
                scale: 1,
                duration: 0.4,
                ease: "power3.out"
            });
            gsap.from("nav ul li", {
                y: -10,
                opacity: 0,
                stagger: 0.05,
                duration: 0.3,
                delay: 0.1
            });
            gsap.to(spans[0], { y: 8, rotate: 45, duration: 0.3 });
            gsap.to(spans[1], { opacity: 0, duration: 0.2 });
            gsap.to(spans[2], { y: -8, rotate: -45, duration: 0.3 });
            menuOpen = true;
        } else {
            gsap.to(navLinks, {
                opacity: 0,
                scale: 0.8,
                duration: 0.3,
                ease: "power2.in",
                onComplete: () => {
                    navLinks.style.visibility = "hidden";
                }
            });
            gsap.to(spans[0], { y: 0, rotate: 0, duration: 0.3 });
            gsap.to(spans[1], { opacity: 1, duration: 0.2 });
            gsap.to(spans[2], { y: 0, rotate: 0, duration: 0.3 });
            menuOpen = false;
        }
    });
    document.querySelectorAll("nav ul li a").forEach(link => {
        link.addEventListener("click", () => {
            if (menuOpen) hamburger.click();
        });
    });
}