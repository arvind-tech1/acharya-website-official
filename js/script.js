/* =========================
   WEBSITE MAIN SCRIPT
========================= */


/* =========================
   PAGE LOADER
========================= */

window.addEventListener("load", () => {
  const loader = document.getElementById("siteLoader");

  if (loader) {
    setTimeout(() => {
      loader.classList.add("hide");
    }, 700);
  }
});



/* =========================
   MOBILE MENU TOGGLE
========================= */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {

  menuToggle.addEventListener("click", () => {

    menuToggle.classList.toggle("active");
    mainNav.classList.toggle("show");

    const isOpen = mainNav.classList.contains("show");

    menuToggle.setAttribute(
      "aria-expanded",
      isOpen ? "true" : "false"
    );

  });

  const navLinks = mainNav.querySelectorAll("a");

  navLinks.forEach(link => {
    link.addEventListener("click", () => {

      if (window.innerWidth <= 768) {

        menuToggle.classList.remove("active");
        mainNav.classList.remove("show");

        menuToggle.setAttribute(
          "aria-expanded",
          "false"
        );

      }

    });
  });

}



/* =========================
   HERO AUTO SLIDER
========================= */

const heroSlides = document.querySelectorAll(".hero-slide");
const heroDots = document.querySelectorAll(".slider-dots .dot");

let currentSlide = 0;
let sliderInterval;


function showSlide(index){

  heroSlides.forEach((slide,i)=>{
    slide.classList.toggle("active",i===index);
  });

  heroDots.forEach((dot,i)=>{
    dot.classList.toggle("active",i===index);
  });

  currentSlide = index;

}


function nextSlide(){

  let next = currentSlide + 1;

  if(next >= heroSlides.length){
    next = 0;
  }

  showSlide(next);

}


function startSlider(){
  sliderInterval = setInterval(nextSlide,7000);
}


function stopSlider(){
  clearInterval(sliderInterval);
}


if(heroSlides.length){

  startSlider();

  heroDots.forEach(dot => {

    dot.addEventListener("click",()=>{

      const index = Number(dot.getAttribute("data-slide"));

      showSlide(index);

      stopSlider();
      startSlider();

    });

  });

  const heroSlider = document.getElementById("heroSlider");

  if(heroSlider){

    heroSlider.addEventListener("mouseenter",stopSlider);
    heroSlider.addEventListener("mouseleave",startSlider);

  }

}



/* =========================
   COUNTER ANIMATION
========================= */

const counters = document.querySelectorAll(".counter");
let counterStarted = false;

function runCounters(){

  if(counterStarted) return;

  counterStarted = true;

  counters.forEach(counter => {

    const target = +counter.getAttribute("data-target");

    let current = 0;

    const increment = Math.ceil(target / 100);

    function updateCounter(){

      current += increment;

      if(current < target){

        counter.innerText = current;

        requestAnimationFrame(updateCounter);

      }
      else{

        counter.innerText = target + "+";

      }

    }

    updateCounter();

  });

}


const statsSection = document.querySelector(".stats-section");

if(statsSection){

  const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if(entry.isIntersecting){

        runCounters();

      }

    });

  },{threshold:0.4});

  observer.observe(statsSection);

}



/* =========================
   WHATSAPP BOOKING FORM
========================= */

const ritualForm = document.getElementById("ritualForm");

if(ritualForm){

  ritualForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    const name =
      document.getElementById("name").value;

    const phone =
      document.getElementById("phone").value;

    const city =
      document.getElementById("city").value;

    const date =
      document.getElementById("date").value;

    const service =
      document.getElementById("service").value;

    const message =
      document.getElementById("message").value;



    const finalMessage =

`नमस्ते आचार्य जी,
मुझे पूजा / अनुष्ठान की booking करनी है।

नाम: ${name}
मोबाइल: ${phone}
शहर: ${city}
सेवा: ${service}
तारीख: ${date}

संदेश: ${message}`;



    const whatsappURL =
`https://wa.me/918750617141?text=${encodeURIComponent(finalMessage)}`;


    window.open(whatsappURL,"_blank");

  });

}



/* =========================
   SCROLL REVEAL ANIMATION
========================= */

const revealElements = document.querySelectorAll(".reveal");

if(revealElements.length){

  const revealObserver = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

      if(entry.isIntersecting){

        entry.target.classList.add("active");

      }

    });

  },{threshold:0.2});


  revealElements.forEach(el=>{
    revealObserver.observe(el);
  });

}

const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {

document.body.classList.toggle("dark-mode");

if(document.body.classList.contains("dark-mode")){

toggleBtn.textContent="☀️";

}else{

toggleBtn.textContent="🌙";

}

});

const mallakhambForm = document.getElementById("mallakhambForm");

if(mallakhambForm){

mallakhambForm.addEventListener("submit",function(e){

e.preventDefault();

const name=document.getElementById("mName").value;
const phone=document.getElementById("mPhone").value;
const age=document.getElementById("mAge").value;
const city=document.getElementById("mCity").value;
const message=document.getElementById("mMessage").value;

const text=`मल्लखंब प्रशिक्षण के लिए enquiry:

नाम: ${name}
मोबाइल: ${phone}
आयु: ${age}
शहर: ${city}

संदेश: ${message}`;

const url=`https://wa.me/918750617141?text=${encodeURIComponent(text)}`;

window.open(url,"_blank");

});

}

/* =========================
   STICKY HEADER SCROLL EFFECT
========================= */

const siteHeader = document.querySelector(".site-header");

if (siteHeader) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      siteHeader.classList.add("header-scrolled");
    } else {
      siteHeader.classList.remove("header-scrolled");
    }
  });
}