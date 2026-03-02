import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { gsap } from "gsap";
let scene, camera, renderer;
export let bb8 = null;
export let grogu = null;
let bb8Body = null;
let container;
let modelsLoaded = false;
export function initHero3D() {
  if (window.innerWidth <= 1024) return;
  container = document.getElementById("heroViewport");
  if (!container) return;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(
    60,
    container.clientWidth / container.clientHeight,
    0.1,
    1000
  );
  camera.position.set(0, 2, 10);
  renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true
  });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;
  container.appendChild(renderer.domElement);
  const ambient = new THREE.AmbientLight(0xffffff, 1.8);
  scene.add(ambient);
  const dir = new THREE.DirectionalLight(0xffffff, 2.5);
  dir.position.set(5, 10, 7);
  scene.add(dir);
  const loader = new GLTFLoader();
  loader.load("/fixed_bb8.glb", (gltf) => {
    bb8 = gltf.scene;
    bb8.scale.set(1.6, 1.6, 1.6);
    bb8.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        if (child.material) {
          child.material.envMapIntensity = 1.5;
        }
        if (!bb8Body && child.name.toLowerCase().includes("body")) {
          bb8Body = child;
        }
      }
    });
    if (!bb8Body) bb8Body = bb8.children[0];
    const offscreen = getOffscreenDistance();
    bb8.position.set(offscreen, -2, 0);
    scene.add(bb8);
    checkModelsLoaded();
  });
  loader.load("/fixed_grogu.glb", (gltf) => {
    grogu = gltf.scene;
    grogu.scale.set(5.2, 5.2, 5.2);
    const offscreen = getOffscreenDistance();
    grogu.position.set(offscreen - 2, -1.5, 0);
    grogu.rotation.y = -Math.PI / 2;
    grogu.visible = false;
    grogu.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        if (child.material) {
          child.material.envMapIntensity = 1.5;
        }
      }
    });
    scene.add(grogu);
    checkModelsLoaded();
  });
  window.addEventListener("resize", onResize);
  animate();
}
function getOffscreenDistance() {
  const fov = camera.fov * Math.PI / 180;
  const height = 2 * Math.tan(fov / 2) * camera.position.z;
  const width = height * camera.aspect;
  return width / 2 + 4;
}
function checkModelsLoaded() {
  if (bb8 && grogu) modelsLoaded = true;
}
function animate() {
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}
function onResize() {
  if (!container) return;
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
}
export function playModelSequence(onComplete) {
  if (!modelsLoaded) {
    setTimeout(() => playModelSequence(onComplete), 100);
    return;
  }
  const rightEdge = getOffscreenDistance();
  const leftEdge = -rightEdge;
  const tl = gsap.timeline({ onComplete });
  tl.set(bb8.position, { x: rightEdge });
  tl.to(bb8.position, {
    x: leftEdge,
    duration: 4,
    ease: "none"
  });
  tl.to(bb8Body.rotation, {
    z: "-=" + Math.PI * 8,
    duration: 4,
    ease: "none"
  }, "<");
  tl.set(bb8.position, { x: rightEdge });
  tl.to(bb8.position, {
    x: 2.5,
    duration: 2,
    ease: "power2.out"
  });
  tl.to(bb8Body.rotation, {
    z: "-=" + Math.PI * 4,
    duration: 2,
    ease: "power2.out"
  }, "<");
  tl.add(() => {
    grogu.visible = true;
  });
  tl.to(bb8.position, {
    x: -7.5,
    duration: 2,
    ease: "power2.inOut"
  });
  tl.to(grogu.position, {
    x: rightEdge - 6,
    duration: 2,
    ease: "power2.inOut"
  }, "<");
}