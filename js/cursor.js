const dot = document.querySelector(".cursor-dot");
const outline = document.querySelector(".cursor-outline");
const buttons = document.querySelectorAll('.dir-button');
const images = document.querySelectorAll('img');
const darkSections = document.querySelectorAll('.bg-\\[\\#121212\\], .bg-black');
const xToOutline = gsap.quickTo(outline, "x", {duration: 1, ease: "power3"});
const yToOutline = gsap.quickTo(outline, "y", {duration: 1, ease: "power3"});

const xToDot = gsap.quickTo(dot, "x", {duration: 2, ease: "power3"});
const yToDot = gsap.quickTo(dot, "y", {duration: 2, ease: "power3"});

window.addEventListener("mousemove", e => {
    xToOutline(e.clientX);
    yToOutline(e.clientY);
    xToDot(e.clientX);
    yToDot(e.clientY);
});

const getDir = (e, obj) => {
    const rect = obj.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    const x = (e.clientX - rect.left - (w / 2)) * (w > h ? (h / w) : 1);
    const y = (e.clientY - rect.top - (h / 2)) * (h > w ? (w / h) : 1);
    return Math.round((((Math.atan2(y, x) * (180 / Math.PI)) + 180) / 90) + 3) % 4;
};

buttons.forEach(button => {
    const fill = button.querySelector('.btn-fill');

    button.addEventListener('mouseenter', (e) => {
        const dir = getDir(e, button);
        const startPos = { x: '0%', y: '0%' };
        gsap.killTweensOf(fill);

        if (dir === 0) startPos.y = '-100%'; 
        if (dir === 1) startPos.x = '100%';  
        if (dir === 2) startPos.y = '100%';  
        if (dir === 3) startPos.x = '-100%'; 

        gsap.set(fill, { x: startPos.x, y: startPos.y, scale: 1.3 });
        gsap.to(fill, { x: '0%', y: '0%', duration: 0.5, ease: "power2.out" });
        
        gsap.to([outline, dot], { 
            borderColor: "#FF0000", 
            backgroundColor: (i, el) => el === dot ? "#FF0000" : "rgba(255, 0, 0, 0.1)",
            duration: 0.3 
        });
    });

    button.addEventListener('mouseleave', (e) => {
        const dir = getDir(e, button);
        let endPos = { x: '0%', y: '0%' };
        if (dir === 0) endPos.y = '-150%';
        if (dir === 1) endPos.x = '150%';
        if (dir === 2) endPos.y = '150%';
        if (dir === 3) endPos.x = '-150%';
        gsap.killTweensOf(fill); 
        gsap.to(fill, { 
            x: endPos.x, 
            y: endPos.y, 
            duration: 0.4, 
            ease: "power2.in",
            onComplete: () => {
                gsap.set(fill, { scale: 0 }); 
            }
        });
        
        gsap.to([outline, dot], { 
            borderColor: "#14b8a6", 
            backgroundColor: (i, el) => el === dot ? "#14b8a6" : "transparent",
            duration: 0.3 
        });
    });
});
images.forEach(img => {
    img.addEventListener("mouseenter", () => {
        gsap.to([outline, dot], { 
            borderColor: "#FF0000", 
            backgroundColor: (i, el) => el === dot ? "#FF0000" : "rgba(255, 0, 0, 0.1)",
            duration: 0.3 
        });
    });
    img.addEventListener("mouseleave", () => {
        gsap.to([outline, dot], { 
            borderColor: "#14b8a6", 
            backgroundColor: (i, el) => el === dot ? "#14b8a6" : "transparent",
            duration: 0.3 
        });
    });
});

darkSections.forEach(section => {
    section.addEventListener("mouseenter", () => {
        gsap.to([outline, dot], { 
            borderColor: "#ffffff", 
            backgroundColor: (i, el) => el === dot ? "#ffffff" : "transparent",
            duration: 0.3 
        });
    });
    section.addEventListener("mouseleave", () => {
        gsap.to([outline, dot], { 
            borderColor: "#14b8a6", 
            backgroundColor: (i, el) => el === dot ? "#14b8a6" : "transparent",
            duration: 0.3 
        });
    });
});