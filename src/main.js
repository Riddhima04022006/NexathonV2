import {initNavbarScroll,initActiveSectionHighlight,initHamburgerMenu}
from "./animations/navbarAnimation.js";
import {initHeroAnimation}
from "./animations/heroAnimation.js";
import {initHeroResponsive}
from "./animations/heroResponsive.js";
import {runTypewriter,runWatermark}
from "./animations/utils/heroUtils.js";
window.addEventListener("load",()=>{
initNavbarScroll();
initHamburgerMenu();
initActiveSectionHighlight();
if(window.innerWidth>=1024){
initHeroAnimation();
}else{
runTypewriter("#titleContainer h1","Nexathon",1.5);
runWatermark("#version");
initHeroResponsive();
}
});
let currentMode=window.innerWidth>=1024?"desktop":"mobile";
function handleResize(){
const newMode=window.innerWidth>=1024?"desktop":"mobile";
if(newMode===currentMode)return;
location.reload();
}
window.addEventListener("resize",handleResize);