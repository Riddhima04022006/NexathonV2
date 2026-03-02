import { gsap } from "gsap";

export function runTypewriter(selector,text,duration=1.5){
const el=document.querySelector(selector);
el.innerHTML='<span class="typed"></span><span class="cursor">|</span>';
const typed=el.querySelector(".typed");
const cursor=el.querySelector(".cursor");
gsap.to({},{
duration,
ease:"none",
onUpdate(){
const progress=Math.floor(this.progress()*text.length);
typed.textContent=text.slice(0,progress);
},
onComplete(){
cursor.style.display="none";
}
});
}

export function runWatermark(selector){
return gsap.timeline()
.set(selector,{
xPercent:-150,
yPercent:100,
scale:0.8,
opacity:0,
zIndex:0
})
.to(selector,{
xPercent:-50,
yPercent:-50,
opacity:1,
scale:1,
zIndex:30,
duration:1.5,
ease:"expo.out"
})
.to(selector,{
scale:1.4,
duration:0.5
})
.to(selector,{
scale:1,
opacity:0.7,
zIndex:0,
duration:0.6
});
}

export function enterAndFixSword(selector,anchorSelector,viewportSelector){
const sword=document.querySelector(selector);
const anchor=document.querySelector(anchorSelector);
const viewport=document.querySelector(viewportSelector);
if(!sword||!anchor||!viewport)return;
const anchorRect=anchor.getBoundingClientRect();
const viewportRect=viewport.getBoundingClientRect();
const centerX=anchorRect.left-viewportRect.left+(anchorRect.width/2)-(sword.offsetWidth/2);
const belowY=anchorRect.bottom-viewportRect.top-70;
gsap.set(sword,{
position:"absolute",
left:0,
top:0,
x:-viewportRect.width,
y:belowY,
rotation:90,
opacity:1,
zIndex:5
});
return gsap.to(sword,{
x:centerX,
duration:1.2,
ease:"power3.out"
});
}