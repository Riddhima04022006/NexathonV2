import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { enterAndFixSword } from "./utils/heroUtils";
import { initHero3D, playModelSequence, bb8, grogu } from "../hero3D";
gsap.registerPlugin(ScrollTrigger);
export function initHeroAnimation() {
  const isDesktop = window.innerWidth > 1024;
  if (isDesktop) initHero3D();
  const heroTitle = document.querySelector("#titleContainer h1");
  const titleText = "Nexathon";
  let firstScrollCompleted = false;
  document.body.style.overflow = "hidden";
  gsap.set("#titleContainer", { xPercent: -50, yPercent: -50 });
  gsap.set("#sword", { rotation: 90, opacity: 0 });
  gsap.set("#obiWan", { xPercent: -120, opacity: 1 });
  gsap.set("#vader", { xPercent: 120, opacity: 1 });
  gsap.set("#loremContainer", { opacity: 0 });
  gsap.set("#blueLight", { left: "-60%", opacity: 0 });
  gsap.set("#redLight", { right: "-60%", opacity: 0 });
  gsap.set("#version", {
    xPercent: -150,
    yPercent: 100,
    scale: 0.8,
    opacity: 0,
    zIndex: 0
  });
  heroTitle.innerHTML =
    '<span id="typedText"></span><span class="cursor">|</span>';
  const typedText = document.getElementById("typedText");
  const cursor = document.querySelector(".cursor");
  gsap.to({}, {
    duration: 1.5,
    ease: "none",
    onUpdate() {
      const progress =
        Math.floor(this.progress() * titleText.length);
      typedText.textContent =
        titleText.slice(0, progress);
    },
    onComplete() {
      cursor.style.display = "none";
    }
  });
  const watermarkTl = gsap.timeline({
    delay: 3,
    onComplete: () => {
      document.body.style.overflow = "auto";
      enterAndFixSword(
        "#sword",
        "#titleContainer",
        "#heroViewport"
      );
      if (isDesktop) {
        playModelSequence(() => {
          console.log(
            "BB-8 & Grogu sequence finished"
          );
        });
      }
    }
  });
  watermarkTl.to("#version", {
    xPercent: -50,
    yPercent: -50,
    scale: 1,
    opacity: 1,
    zIndex: 30,
    duration: 1.5,
    ease: "expo.out"
  });
  watermarkTl.to("#version", {
    scale: 1.4,
    duration: 0.5,
    ease: "power2.out"
  });
  watermarkTl.to("#version", {
    scale: 1,
    opacity: 0.7,
    zIndex: 0,
    duration: 0.6,
    ease: "power2.inOut"
  });
  ScrollTrigger.create({
    trigger: "#heroWrapper",
    start: "top top-=50",
    once: true,
    onEnter: () => {
      document.body.style.overflow = "hidden";
      if (bb8) bb8.visible = false;
      if (grogu) grogu.visible = false;
      const tl = gsap.timeline({
        onComplete: () => {
          firstScrollCompleted = true;
          document.body.style.overflow = "auto";
        }
      });
      tl.to("#version", {
        opacity: 0,
        duration: 0.5
      }, 0);
      tl.to("#sword", {
        rotation: 0,
        height: 750,
        yPercent: -60,
        duration: 1.2,
        ease: "power3.out"
      }, 0);
      tl.to("#titleContainer", {
        opacity: 0,
        duration: 0.6
      }, "<");
      tl.to("#obiWan", {
        xPercent: 0,
        duration: 1.2,
        ease: "power3.out"
      }, "<");
      tl.to("#vader", {
        xPercent: 0,
        duration: 1.2,
        ease: "power3.out"
      }, "<");
      tl.to("#blueLight", {
        left: "0%",
        opacity: 1,
        duration: 1.2,
        ease: "power3.out"
      }, "<");
      tl.to("#redLight", {
        right: "0%",
        opacity: 1,
        duration: 1.2,
        ease: "power3.out"
      }, "<");
    }
  });
  ScrollTrigger.create({
    trigger: "#heroWrapper",
    start: "top top-=600",
    once: true,
    onEnter: () => {
      if (!firstScrollCompleted) return;
      const tl = gsap.timeline();
      tl.to("#sword", {
        yPercent: 200,
        duration: 1,
        ease: "power2.in"
      });
      tl.to("#loremContainer", {
        opacity: 1,
        duration: 1
      }, "-=0.5");
    }
  });
}