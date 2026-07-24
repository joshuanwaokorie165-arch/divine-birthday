/* ==========================================
   DIVINE'S BIRTHDAY WEBSITE
========================================== */

document.addEventListener("DOMContentLoaded", () => {

const sections = document.querySelectorAll("section");

function showSection(id){

    sections.forEach(section=>{
        section.style.display="none";
    });

    document.getElementById(id).style.display="flex";

}


/* ==========================
   LOADER
========================== */

setTimeout(()=>{

    document.getElementById("loader").style.display="none";

    showSection("intro");

},4000);


/* ==========================
   INTRO
========================== */

setTimeout(()=>{

    showSection("giftSection");

},9000);


/* ==========================
   GIFT
========================== */

const giftBox=document.getElementById("giftBox");

giftBox.addEventListener("click",()=>{

giftBox.style.transform="scale(0.8) rotate(25deg)";

setTimeout(()=>{

showSection("envelopeSection");

},700);

});


/* ==========================
   ENVELOPE
========================== */

const envelope=document.getElementById("envelope");

envelope.addEventListener("click",()=>{

envelope.style.transform="scale(0.8)";

setTimeout(()=>{

showSection("hero");

},700);

});


/* ==========================
   HERO
========================== */

document.getElementById("letterBtn").addEventListener("click",()=>{

showSection("letter");

startTyping();

});
/* ==========================
   LETTER TYPEWRITER
========================== */

const letter = `My Dearest Divine,

Happy 21st Birthday. 💜

I hope today reminds you just how loved,
special and appreciated you truly are.

Thank you for being yourself.
Thank you for every smile.
Thank you for being someone who makes life brighter.

I pray this new chapter brings you happiness,
peace, success, good health and endless blessings.

May every dream you have come true.

Enjoy every moment of your special day.

Happy Birthday once again.

💜`;


const typingText = document.getElementById("typingText");

let index = 0;

function startTyping(){

    typingText.innerHTML = "";

    index = 0;

    type();

}

function type(){

    if(index < letter.length){

        typingText.innerHTML += letter.charAt(index);

        index++;

        setTimeout(type,35);

    }

}


/* ==========================
   LETTER -> GALLERY
========================== */

document.getElementById("galleryBtn").addEventListener("click",()=>{

    showSection("gallery");

});


/* ==========================
   LIGHTBOX
========================== */

const images = document.querySelectorAll(".gallery-grid img");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const closeLightbox = document.getElementById("closeLightbox");


images.forEach(image=>{

    image.addEventListener("click",()=>{

        lightbox.style.display="flex";

        lightboxImage.src=image.src;

    });

});


closeLightbox.addEventListener("click",()=>{

    lightbox.style.display="none";

});


lightbox.addEventListener("click",(e)=>{

    if(e.target===lightbox){

        lightbox.style.display="none";

    }

});


/* ==========================
   GALLERY -> REASONS
========================== */

document.getElementById("reasonsBtn").addEventListener("click",()=>{

    showSection("reasons");

});


/* ==========================
   REASONS -> FINAL
========================== */

document.getElementById("finalBtn").addEventListener("click",()=>{

    showSection("final");

});
/* ==========================
   MUSIC PLAYER
========================== */

const musicButton = document.getElementById("musicButton");
const music = document.getElementById("backgroundMusic");

let playing = false;

musicButton.addEventListener("click", () => {

    if (!playing) {

        music.play();

        musicButton.innerHTML = "⏸️";

        playing = true;

    } else {

        music.pause();

        musicButton.innerHTML = "🎵";

        playing = false;

    }

});


/* ==========================
   ESC TO CLOSE LIGHTBOX
========================== */

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

        lightbox.style.display = "none";

    }

});


/* ==========================
   SIMPLE FADE-IN
========================== */

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.2
});

sections.forEach(section => {

    section.style.opacity = "0";
    section.style.transform = "translateY(30px)";
    section.style.transition = "0.8s ease";

    observer.observe(section);

});


}); // END DOMContentLoaded