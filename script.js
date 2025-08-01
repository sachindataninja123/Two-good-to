function locoScrollAnimation() {
  gsap.registerPlugin(ScrollTrigger);

  // Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

  const locoScroll = new LocomotiveScroll({
    el: document.querySelector(".main"),
    smooth: true,
  });
  // each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
  locoScroll.on("scroll", ScrollTrigger.update);

  // tell ScrollTrigger to use these proxy methods for the ".main" element since Locomotive Scroll is hijacking things
  ScrollTrigger.scrollerProxy(".main", {
    scrollTop(value) {
      return arguments.length
        ? locoScroll.scrollTo(value, 0, 0)
        : locoScroll.scroll.instance.scroll.y;
    }, // we don't have to define a scrollLeft because we're only scrolling vertically.
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
    // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
    pinType: document.querySelector(".main").style.transform
      ? "transform"
      : "fixed",
  });

  // each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll.
  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

  // after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
  ScrollTrigger.refresh();
}
locoScrollAnimation();

function navbarAnimation() {
    gsap.to(".svg svg", {
  transform: "translateY(-130%)",
  scrollTrigger: {
    scroller: ".main",
    trigger: ".svg",
    start: "top 0%",
    end: "top -5%",
    scrub: true,
  },
});
gsap.to(".nav-part2 .links", {
  transform: "translateY(-130%)",
  opacity :0,
  scrollTrigger: {
    scroller: ".main",
    trigger: ".svg",
    start: "top 0%",
    end: "top -5%",
    scrub: true,
  },
});
}
navbarAnimation();

function videoConAnimation() {
  var videoIcon = document.querySelector(".video-container");
  var playBtn = document.querySelector(".play");

  videoIcon.addEventListener("mousemove", function () {
    gsap.to(playBtn, {
      opacity: 1,
      scale: 1,
    });
  });
  videoIcon.addEventListener("mouseleave", function () {
    gsap.to(playBtn, {
      opacity: 0,
      scale: 0,
    });
  });
  videoIcon.addEventListener("mousemove", (e) => {
    // console.log(e.clientX , e.clientY);
    gsap.to(playBtn, {
      left: e.clientX - 80,
      top: e.clientY - 80,
    });
  });
}

videoConAnimation();

function loadingAnimation() {
  gsap.from(".hero h1", {
    y: 70,
    delay: 0.2,
    duration: 0.4,
    stagger: 0.3,
    opacity: 0,
  });
  gsap.from(".hero .video-container", {
    y: 70,
    delay: 0.5,
    scale: 0.9,
    duration: 0.6,
    opacity: 0,
  });
}

loadingAnimation();

function cursorAnimation() {
  document.addEventListener("mousemove", (e) => {
    gsap.to(".cursor", {
      left: e.clientX,
      top: e.clientY,
      overwrite: "auto",
    });
  });

  document.querySelectorAll(".p3-images").forEach((elem) => {
    elem.addEventListener("mousemove", () => {
      gsap.to(".cursor", {
        transform: `translate(-50%, -50%) scale(1)`,
        overwrite: "auto",
      });
    });

    elem.addEventListener("mouseleave", () => {
      gsap.to(".cursor", {
        transform: `translate(-50%, -50%) scale(0)`,
        overwrite: "auto",
      });
    });
  });
}

cursorAnimation();
