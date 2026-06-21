/* ==========================
SCROLL REVEAL ANIMATION
========================== */

const observer = new IntersectionObserver((entries)=>{

```
entries.forEach((entry)=>{

    if(entry.isIntersecting){

        entry.target.classList.add("show");

    }

});
```

},{
threshold:0.15
});

document.querySelectorAll(".reveal").forEach((el)=>{
observer.observe(el);
});

/* ==========================
CARD HOVER EFFECT
========================== */

const cards = document.querySelectorAll(
".card,.feature-card,.quick-card"
);

cards.forEach(card=>{

```
card.addEventListener("mouseenter",()=>{

    card.style.transform =
    "translateY(-10px) scale(1.03)";

});

card.addEventListener("mouseleave",()=>{

    card.style.transform =
    "translateY(0px) scale(1)";

});
```

});

/* ==========================
FLOATING HERO IMAGE
========================== */

const heroImage =
document.querySelector(".hero-image img");

if(heroImage){

```
let position = 0;

setInterval(()=>{

    position += 0.05;

    heroImage.style.transform =
    `translateY(${Math.sin(position)*10}px)`;

},20);
```

}

/* ==========================
BUTTON GLOW EFFECT
========================== */

document.querySelectorAll(".btn")
.forEach(btn=>{

```
btn.addEventListener("mouseover",()=>{

    btn.style.boxShadow =
    "0 0 30px rgba(255,59,59,.7)";

});

btn.addEventListener("mouseout",()=>{

    btn.style.boxShadow = "none";

});
```

});

/* ==========================
LOADING ANIMATION
========================== */

window.addEventListener("load",()=>{

```
document.body.classList.add("loaded");
```

});
