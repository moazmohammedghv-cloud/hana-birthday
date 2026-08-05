console.log("capsule js working");

document.getElementById("openMemoryBtn").onclick = function(){

document.querySelector(".container").classList.add("hidden");

document.getElementById("memory").classList.remove("hidden");


typeWriter(

document.getElementById("letterText"),

"Your message will be here... 🤍",

50

);

};

function typeWriter(element, text, speed){

let i = 0;

element.innerHTML = "";

let timer = setInterval(function(){

if(i < text.length){

element.innerHTML += text.charAt(i);

i++;

}

else{

clearInterval(timer);

}

}, speed);

}
