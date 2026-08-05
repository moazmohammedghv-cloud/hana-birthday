function typeText(element,text,speed=35,callback){

let i=0;

element.innerHTML="";

let timer=setInterval(()=>{

element.innerHTML+=text.charAt(i);

i++;

if(i>=text.length){

clearInterval(timer);

if(callback){

callback();

}

}

},speed);

}

function openGift(){

document.getElementById("home").classList.add("hidden");

document.getElementById("gift").classList.remove("hidden");

typeText(

document.getElementById("message"),

`Hi Hana...

Before anything else...

Happy Birthday.

I really hope this year brings you peace, happiness, success, and beautiful memories.

Life isn't always easy, but I hope you always find a reason to smile.

Keep believing in yourself.

Take care of your heart.

And never stop chasing what you love.

Enjoy your special day 🤍`,

35,

function(){

document.getElementById("capsuleBtn").disabled=false;

}

);

}


function openCapsule(){

document.getElementById("gift").classList.add("hidden");

document.getElementById("capsule").classList.remove("hidden");


typeText(

document.getElementById("capsuleText"),

"A little memory is waiting for the right moment... ⏳\n\nSome moments are too special to be opened immediately.\n\nCome back on 6 August 2027,\nand a new chapter of this little surprise will begin 🤍"

);

}


function createPetals(){

let container=document.querySelector(".petals");

for(let i=0;i<15;i++){

let petal=document.createElement("div");

petal.className="petal";

petal.innerHTML="🌸";

petal.style.left=Math.random()*100+"%";

petal.style.animationDuration=
(7+Math.random()*8)+"s";

petal.style.animationDelay=
Math.random()*5+"s";

container.appendChild(petal);

}

}

createPetals();
function toggleMusic(){

let music=document.getElementById("bgMusic");

let btn=document.getElementById("musicBtn");


if(music.paused){

music.play();

btn.innerHTML="⏸ Pause Music";

}

else{

music.pause();

btn.innerHTML="🎵 Play Music";

}

}
const targetDate = new Date("August 6, 2027 00:00:00").getTime();


setInterval(function(){

let now = new Date().getTime();

let distance = targetDate - now;

let openBtn = document.getElementById("openCapsuleBtn");


if(distance <= 0){

distance = 0;

if(openBtn.disabled){

openBtn.disabled = false;

openBtn.innerHTML = "🔓 Open Capsule";

openBtn.classList.add("unlockAnimation");

setTimeout(function(){

openBtn.classList.remove("unlockAnimation");

},700);

}

openBtn.onclick = function(){

window.location.href = "https://YOUR-FUTURE-WEBSITE.com";

};

}


let days = Math.floor(
distance / (1000 * 60 * 60 * 24)
);


let hours = Math.floor(
(distance % (1000 * 60 * 60 * 24)) /
(1000 * 60 * 60)
);


let minutes = Math.floor(
(distance % (1000 * 60 * 60)) /
(1000 * 60)
);


let seconds = Math.floor(
(distance % (1000 * 60)) /
1000
);


document.getElementById("days").innerHTML =
days + " Days";


document.getElementById("hours").innerHTML =
hours + " Hours";


document.getElementById("minutes").innerHTML =
minutes + " Minutes";


document.getElementById("seconds").innerHTML =
seconds + " Seconds";


},1000);