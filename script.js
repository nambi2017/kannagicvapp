const words = [
    "Artificial Intelligence Student",
    "Full Stack Developer",
    "AWS Learner",
    "Python Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let currentWord = "";
let isDeleting = false;

const typing = document.getElementById("typing");

function typeEffect() {

    currentWord = words[wordIndex];

    if (!isDeleting) {

        typing.textContent = currentWord.substring(0, charIndex++);
    }
    else {

        typing.textContent = currentWord.substring(0, charIndex--);
    }

    let speed = isDeleting ? 50 : 120;

    if (!isDeleting && charIndex === currentWord.length + 1) {

        speed = 1500;
        isDeleting = true;
    }

    if (isDeleting && charIndex === 0) {

        isDeleting = false;
        wordIndex++;

        if (wordIndex === words.length) {

            wordIndex = 0;
        }
    }

    setTimeout(typeEffect, speed);
}

typeEffect();
const topBtn=document.getElementById("topBtn");

window.onscroll=function(){

    if(document.documentElement.scrollTop>300){

        topBtn.style.display="block";
    }
    else{

        topBtn.style.display="none";
    }
}

topBtn.onclick=function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}
const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

sections.forEach(sec=>{

const top=window.scrollY;

const offset=sec.offsetTop-150;

const height=sec.offsetHeight;

const id=sec.getAttribute("id");

if(top>=offset && top<offset+height){

navLinks.forEach(link=>{

link.classList.remove("active");

document.querySelector("nav a[href*="+id+"]").classList.add("active");

})

}

})

})