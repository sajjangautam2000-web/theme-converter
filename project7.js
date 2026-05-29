const light=document.querySelector(".buttons .light-button");
const dark=document.querySelector(".buttons .dark-button");
const neon=document.querySelector(".buttons .neon-button");
dark.addEventListener("click",()=>{
    document.body.classList.remove("neon");
    document.body.classList.add("dark");
})
neon.addEventListener("click",()=>{
    document.body.classList.remove("dark");
    document.body.classList.add("neon");
})
light.addEventListener("click",()=>{
    document.body.classList.remove("neon");
    document.body.classList.remove("dark"); 
})