let mm = gsap.matchMedia();

mm.add("(min-width: 1024px)", () => {
    const track = document.querySelector('[data-horizontal="track"]');
    const wrapper = document.querySelector('[data-horizontal="wrapper"]');
    const panels = track.querySelectorAll('section');
    gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
            trigger: wrapper,
            pin: true,
            scrub: 1,
            start: "top top",
            end: () => "+=" + track.scrollWidth,
            invalidateOnRefresh: true,
            snap: {
                snapTo: 1 / (panels.length - 1), // Calculates increments automatically
                duration: { min: 0.1, max: 0.3 }, // Speed of the snap
                delay: 0.05, // Wait 0.1s after scrolling stops to snap
                ease: "power3.inOut" 
            }
        }
    });

    return () => {
        gsap.set(track, { clearProps: "all" });
    };
});

