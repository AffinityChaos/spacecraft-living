let mm = gsap.matchMedia();

mm.add("(min-width: 1024px)", () => {
    const track = document.querySelector('[data-horizontal="track"]');
    const wrapper = document.querySelector('[data-horizontal="wrapper"]');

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
        }
    });

    return () => {
        gsap.set(track, { clearProps: "all" });
    };
});

