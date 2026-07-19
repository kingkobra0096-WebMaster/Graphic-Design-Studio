// Welcome Message
window.addEventListener("load", function () {
    console.log("Graphic Studio Website Loaded Successfully");
});

// Hero Title Typing Effect
const title = document.querySelector(".hero h2");

const text = "Professional Graphic Designer";

let i = 0;

function typing(){

    if(i < text.length){

        title.innerHTML += text.charAt(i);

        i++;

        setTimeout(typing,80);

    }

}

if(title){

title.innerHTML = "";

typing();

}

// Button Glow Effect

const btn = document.querySelector(".btn");

if(btn){

btn.addEventListener("mouseover",()=>{

btn.style.boxShadow="0 0 25px #a855f7";

});

btn.addEventListener("mouseout",()=>{

btn.style.boxShadow="none";

});

}

// Card Animation

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-12px) scale(1.03)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px) scale(1)";

});

});
// Loading Screen

window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("loader").style.display="none";

},1800);

});