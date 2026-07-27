// ===============================
// Made by RONIXuzz
// ===============================

const loading = document.getElementById("loading");
const app = document.getElementById("app");

const title = document.getElementById("title");
const subtitle = document.getElementById("subtitle");

const leftButton = document.getElementById("leftButton");
const rightButton = document.getElementById("rightButton");

const progressBar = document.getElementById("progressBar");
const progressText = document.querySelector(".progressText");

const sliderContainer = document.getElementById("sliderContainer");
const slider = document.getElementById("loveSlider");
const sliderValue = document.getElementById("sliderValue");
const lockButton = document.getElementById("lockButton");

const emoji = document.getElementById("emoji");

const themeButton = document.getElementById("themeButton");

let current = 0;

let escapeCounter = 0;

const emojis = [
"😂",
"❤️",
"🥹",
"😭",
"✨",
"💖",
"🌸",
"😎",
"😏",
"🥰",
"🤭",
"🩷",
"😅",
"👀"
];

const pages = [

{
title:"Before you continue...",
subtitle:"This prank contains 100% emotional damage 😂",
left:"Continue",
right:"Leave",
escape:"right"
},

{
title:"Do you think I'm gonna read all that?",
subtitle:"",
left:"No",
right:"Yes",
escape:"right"
},

{
title:"You're right.",
subtitle:"You're wasting your time 😂",
left:"Next",
right:"",
escape:""
},

{
title:"How much do you think I care?",
subtitle:"",
slider:true
},

{
title:"Would you date me if I was a worm? 🪱",
subtitle:"",
left:"Yes",
right:"No",
escape:"right"
},

{
title:"Can you please stop texting me? 📱",
subtitle:"",
left:"Yes",
right:"No",
escape:"right"
},

{
title:"Who is your favorite person? ❤️",
subtitle:"",
left:"You",
right:"Someone else",
escape:"right"
},

{
title:"Do you promise not to ghost me? 👻",
subtitle:"",
left:"I promise",
right:"Nope",
escape:"right"
},

{
title:"Mission Complete ❤️",
subtitle:"Thanks for wasting your time 😂",
left:"Restart",
right:"",
escape:""
}

];

function typeWriter(element,text,speed=40){

element.innerHTML="";

let i=0;

const timer=setInterval(()=>{

element.innerHTML+=text.charAt(i);

i++;

if(i>=text.length){

clearInterval(timer);

}

},speed);

}

function randomEmoji(){

emoji.innerHTML=

emojis[Math.floor(Math.random()*emojis.length)];

}

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*window.innerWidth+"px";

heart.style.top=window.innerHeight+"px";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},2000);

}

function vibrate(){

if(navigator.vibrate){

navigator.vibrate(30);

}

}

function updateProgress(){

const percent=

((current+1)/pages.length)*100;

progressBar.style.width=percent+"%";

progressText.innerHTML=

(current+1)+" / "+pages.length;

}

themeButton.onclick=()=>{

document.body.classList.toggle("dark");

themeButton.innerHTML=

document.body.classList.contains("dark")

?

"☀️"

:

"🌙";

}

setTimeout(()=>{

loading.style.opacity="0";

setTimeout(()=>{

loading.remove();

app.classList.remove("hidden");

showPage();

},1000);

},2500);

