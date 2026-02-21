// Scroll Animation
window.addEventListener("scroll",()=>{
document.querySelectorAll(".card").forEach(card=>{
let pos = card.getBoundingClientRect().top;
let screen = window.innerHeight/1.2;

if(pos < screen){
card.style.opacity="1";
card.style.transform="translateY(0)";
}
});
});