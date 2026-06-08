const initAboutSection = () => {
    const section = document.querySelector('[data-gsap-section="about"]');
    if (!section) return;

    const title = section.querySelector('[data-animation="title"]');
    const subtitle = section.querySelector('[data-animation="subtitle"]');
    const para = section.querySelector('[data-animation="para"]');
    const listItems = section.querySelectorAll('[data-animation="list"] li');
    const cta = section.querySelector('[data-animation="cta-btn"]');
    const imgContainer = section.querySelector('.aspect-4\\/6');

    // 1. Split Text
    const splitTitle = new SplitText(title, { type: "lines" });
    const splitSubtitle = new SplitText(subtitle, { type: "lines" });
    const splitPara = new SplitText(para, { type: "lines" });

    // 2. Perspective for depth
    gsap.set([subtitle, para], { perspective: 1000 });

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: section,
            start: "top 70%",
            toggleActions: "play none none reverse"
        }
    });

    tl.from(splitTitle.lines, {
        duration: 0.2,
        opacity: 0,
        rotationX: -90,
        transformOrigin: "50% 0% -100",
        stagger: 0.15,
        ease: "expo.out"
    })
        .from(imgContainer, {
            clipPath: "inset(0% 0% 100% 0%)", // Reveals from bottom to top
            duration: 1.5,
            ease: "power4.inOut"
        })
        .from(splitSubtitle.lines, {
            rotationX: -90,
            opacity: 0,
            transformOrigin: "50% 0% -100",
            stagger: 0.1,
            duration: 1.2,
            ease: "expo.out"
        }, "-=1") // Starts during the image reveal
        .from(splitPara.lines, {
            rotationX: -80,
            opacity: 0,
            transformOrigin: "50% 0% -50",
            stagger: 0.08,
            duration: 1,
            ease: "power3.out"
        }, "-=0.8")
        .from(listItems, {
            opacity: 0,
            y: 25,
            scale: 0.95,
            duration: 0.6,
            stagger: 0.12,
            ease: "expo.out"
        })
        .from(cta, {
            scale: 0,
            duration: 1.2,
            ease: "bounce.out" // Your requested bounce effect
        }, "-=0.5");
};

const initIconsSection = () => {
    const section = document.querySelector('[data-gsap-section="icons"]');
    if (!section) return;

    const title = section.querySelector('[data-animation="anim-title"]');
    const subtitle = section.querySelector('[data-animation="anim-subtitle"]');
    const cards = section.querySelectorAll('[data-animation="anim-card"]');

    // 1. Initialize SplitText once
    const titleSplit = new SplitText(title, { type: "lines" });
    const subtitleSplit = new SplitText(subtitle, { type: "lines" });

    // 2. Set Perspective on the container of the lines
    gsap.set([title, subtitle], { perspective: 400 });

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });

    // 3. The Parallel-to-Perpendicular Flip
    tl.from(titleSplit.lines, {
        duration: 1.2,
        opacity: 0,
        rotationX: -90,                  // Move it down slightly as it flips up
        transformOrigin: "50% 0% -100", // Pivot from the top, recessed 100px in Z-space
        force3D: true,
        stagger: 0.15,
        ease: "expo.out"           // High energy start, smooth finish
    })
        .from(subtitleSplit.lines, {
            duration: 1,
            opacity: 0,
            rotationX: -80,
            transformOrigin: "50% 0% -50",
            force3D: true,
            stagger: 0.1,
            ease: "power3.out"
        }, "-=0.8")
        .from(cards, {
            duration: 0.8,
            opacity: 0,
            y: 30,
            stagger: 0.1,
            ease: "power2.out"
        }, "-=0.6");
};
const initPartnersSection = () => {
    const section = document.querySelector('[data-gsap-section="partners"]');
    if (!section) return;

    const title = section.querySelector('[data-animation="title"]');
    const cards = section.querySelectorAll('[data-animation="card"]');
    // Selecting the text content below each image
    const cardContent = section.querySelectorAll('.flex.flex-col');

    // 1. Split Title
    const splitTitle = new SplitText(title, { type: "lines" });
    gsap.set(title, { perspective: 1000 });

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: section,
            start: "top 75%",
            toggleActions: "play none none reverse"
        }
    });

    // 2. Animation Sequence
    tl.from(splitTitle.lines, {
        rotationX: -90,
        opacity: 0,
        transformOrigin: "50% 0% -100",
        duration: 1.2,
        stagger: 0.1,
        ease: "expo.out"
    })
        .from(cards, {
            x: 100,
            opacity: 0,
            scale: 0.9,
            duration: 1,
            stagger: 0.2,
            ease: "power4.out"
        }, "-=0.8")
        .from(cardContent, {
            x: 20,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2, // Matches the timing of the cards
            ease: "power2.out"
        }, "-=0.7");
};
const initBlogsSection = () => {
    const section = document.querySelector('[data-gsap-section="blogs"]');
    if (!section) return;

    const title = section.querySelector('[data-animation="title"]');
    const subtitle = section.querySelector('[data-animation="subtitle"]');
    const blogCards = section.querySelectorAll('[data-animation="blog-card"]');

    // 1. Split text for the 3D effect
    const splitTitle = new SplitText(title, { type: "lines" });
    const splitSubtitle = new SplitText(subtitle, { type: "lines,words" });

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: section,
            start: "top 75%",
            toggleActions: "play none none reverse"
        }
    });

    // 2. Setup 3D space
    gsap.set([title, subtitle], { perspective: 1000 });

    // 3. Animation Sequence
    tl.from(splitTitle.lines, {
        duration: 1.2,
        opacity: 0,
        rotationX: -90,                  // Move it down slightly as it flips up
        transformOrigin: "50% 0% -100", // Pivot from the top, recessed 100px in Z-space
        force3D: true,
        stagger: 0.15,
        ease: "expo.out"           // High energy start, smooth finish
    })
        .from(splitSubtitle.lines, {
            duration: 1,
            opacity: 0,
            rotationX: -80,
            transformOrigin: "50% 0% -50",
            force3D: true,
            stagger: 0.1,
            ease: "power3.out"
        }, "-=0.8")
        .from(blogCards, {
            x: 100,
            opacity: 0,
            duration: 1.2,
            ease: "power4.out",
            stagger: 0.1
        }, "-=0.8")
        // Target images inside cards for a subtle zoom-in
        .from(section.querySelectorAll('[data-animation="blog-card"] img'), {
            scale: 1.4,
            duration: 1.2,
            ease: "expo.out"
        }, "-=1.2");
};
const setupAnimations = () => {
    initIconsSection();
    initAboutSection();
    initPartnersSection();
    initBlogsSection();
};

document.addEventListener("DOMContentLoaded", () => {
    document.fonts.ready.then(() => {
        setupAnimations();
    });
});
document.addEventListener("resize", () => {
    document.fonts.ready.then(() => {
        setupAnimations();
    })
});