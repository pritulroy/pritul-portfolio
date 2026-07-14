alert("JS Loaded");
const texts = [
    "Bioinformatics Enthusiast",
    "Python Developer",
    "Research Learner",
    "Future Computational Biologist"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

    if(count === texts.length){
        count = 0;
    }

    currentText = texts[count];
    letter = currentText.slice(0, ++index);

    document.getElementById("typing").textContent = letter;

    if(letter.length === currentText.length){

        count++;
        index = 0;

        setTimeout(type, 1500);

    }else{

        setTimeout(type, 80);

    }

})();


// HAMBURGER MENU

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

console.log("Menu:", menuToggle);
console.log("Nav:", navLinks);

if(menuToggle && navLinks){
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}