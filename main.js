// const navbar = document.querySelector('nav');
// window.addEventListener('scroll', () => {
//     if ( window.scrollY ) {
//         navbar.classList.add('hide-navbar');
//     } else if (window.scrollY === 0) {
//         navbar.classList.remove('hide-navbar');
//     }

//     lastScroll = currentScroll;
// });
let scrollBtn = document.querySelector(".scroll")
window.onscroll = function(){
    if (this.scrollY >= 150){
        scrollBtn.classList.add("show")
    }
    else{
        scrollBtn.classList.remove("show")

    }
}
scrollBtn.onclick=function(){
    window.scrollTo({
        top: 0,
        behavior: "smooth",
    })
} 
let nav = document.querySelector("nav .container");
let toggleBtn = document.querySelector(".navbar-toggler");
let navLinks = document.querySelectorAll("nav ul li");
toggleBtn.addEventListener("click", () => {
    navLinks.forEach(link => {
        link.style.display = link.style.display === "block" ? "none" : "block";
    });
    nav.style.alignItems = nav.style.alignItems === "center" ? "start" : "center";
});
document.getElementById("current-year").textContent = new Date().getFullYear();