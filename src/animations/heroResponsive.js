import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { enterAndFixSword } from "./utils/heroUtils";
gsap.registerPlugin(ScrollTrigger);
let heroInitialized = false;
export function initHeroResponsive() {
  if (heroInitialized) return;
  heroInitialized = true;
  const heroTitle = document.querySelector("#titleContainer h1");
  const panel = document.querySelector(".heroPanel");
  const viewport = document.querySelector("#heroViewport");
  if (!heroTitle || !panel || !viewport) return;
  const obiwan = panel.querySelector(".panelMan.obiwan");
  const vader = panel.querySelector(".panelMan.vader");
  const texts = panel.querySelectorAll(".panelText");
  const leftText = texts[0];
  const rightText = texts[1];
  const blues = panel.querySelectorAll(".blueLight");
  const reds = panel.querySelectorAll(".redLight");
  const sword = document.querySelector("#sword");
  const titleText = "Nexathon";
  document.body.style.overflow = "hidden";
  ScrollTrigger.getAll().forEach(t => t.kill());
  gsap.set("#titleContainer", { xPercent: -50, yPercent: -50 });
  gsap.set("#version", {
    xPercent: -150,
    yPercent: 100,
    scale: 0.8,
    opacity: 0
  });
  gsap.set(obiwan, { x: -120, opacity: 0 });
  gsap.set(vader, { x: 120, opacity: 0 });
  gsap.set(leftText, { x: -60, opacity: 0 });
  gsap.set(rightText, { x: 60, opacity: 0 });
  gsap.set(blues, { xPercent: -40, opacity: 0 });
  gsap.set(reds, { xPercent: 40, opacity: 0 });
  if (sword) gsap.set(sword, { opacity: 0, rotation: 90 });
  heroTitle.innerHTML =
    '<span id="typedText"></span><span class="cursor">|</span>';
  const typedText = document.getElementById("typedText");
  const cursor = document.querySelector(".cursor");
  gsap.to({}, {
    duration: 1.5,
    ease: "none",
    onUpdate: function () {
      const progress = Math.floor(this.progress() * titleText.length);
      if (typedText) {
        typedText.textContent = titleText.slice(0, progress);
      }
    },
    onComplete: function () {
      if (cursor) cursor.style.display = "none";
      const watermarkTl = gsap.timeline({
        delay: 0.8,
        onComplete: () => {
          document.body.style.overflow = "auto";
          if (typeof enterAndFixSword === "function") {
            enterAndFixSword("#sword", "#titleContainer", "#heroViewport");
          }
          ScrollTrigger.refresh();
        }
      });
      watermarkTl
        .to("#version", {
          xPercent: -50,
          yPercent: -50,
          scale: 1,
          opacity: 0.7,
          duration: 1,
          ease: "expo.out"
        })
      ScrollTrigger.create({
        trigger: "#heroWrapper",
        start: "top top-=50",
        once: true,
        onEnter: () => {
          const tl = gsap.timeline();
          tl.to(blues, {
            xPercent: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.1,
            ease: "power3.out"
          }, "<");
          tl.to(reds, {
            xPercent: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.1,
            ease: "power3.out"
          }, "<");
          tl.to(obiwan, {
            x: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out"
          }, "<0.2");
          tl.to(vader, {
            x: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out"
          }, "<");
          tl.to(leftText, {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out"
          }, "<0.2");
          tl.to(rightText, {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out"
          }, "<");
        }
      });
    }
  });
}