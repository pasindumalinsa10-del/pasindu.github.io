// ===========================
// PASINDU GAMING APK
// SCRIPT.JS
// ===========================


// Mouse Glow Effect

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", function(e){

    if(cursor){

        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";

    }

});


// Smooth Scroll Animation

const links = document.querySelectorAll("nav a");

links.forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if(target){

            target.scrollIntoView({
                behavior:"smooth"
            });

        }

    });

});


// Card Animation On Scroll

const cards = document.querySelectorAll(".card, .featured");


const observer = new IntersectionObserver(
(entries)=>{

entries.forEach(entry=>{

    if(entry.isIntersecting){

        entry.target.style.opacity="1";
        entry.target.style.transform="translateY(0)";

    }

});

},
{
    threshold:0.2
});


cards.forEach(card=>{

    card.style.opacity="0";
    card.style.transform="translateY(50px)";
    card.style.transition="0.8s";

    observer.observe(card);

});


// Button Click Effect

const buttons = document.querySelectorAll(
".btn, .download, button"
);


buttons.forEach(button=>{

    button.addEventListener("click",()=>{

        button.style.transform="scale(.9)";

        setTimeout(()=>{

            button.style.transform="scale(1)";

        },150);

    });

});


// Dynamic Background Glow

document.addEventListener("mousemove",e=>{

    document.body.style.setProperty(
        "--mouse-x",
        e.clientX+"px"
    );

    document.body.style.setProperty(
        "--mouse-y",
        e.clientY+"px"
    );

});


// Loading Animation

window.addEventListener("load",()=>{

    document.body.classList.add("loaded");

});


// Console Message

console.log(
"🎮 PASINDU GAMING APK Loaded Successfully!"
);