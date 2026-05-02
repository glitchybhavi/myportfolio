gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {
  const mainContent = document.getElementById('mainContent');

  // Keyhole Reveal
  setTimeout(() => {
    mainContent.classList.add('zoomed-out');
    
    // Unlock scrolling
    setTimeout(() => {
      document.body.style.overflow = 'auto';
      initScrollAnimations();
    }, 1800);
  }, 500); 
});

function initScrollAnimations() {
  
  // 1. The Statement Text (Scroll-tied fade up)
  gsap.fromTo(".statement-text", 
    { opacity: 0, y: 50 },
    {
      scrollTrigger: {
        trigger: ".statement-text",
        start: "top 85%", 
        end: "top 50%",   
        scrub: 1, // Tied to scroll wheel
      },
      opacity: 1,
      y: 0,
    }
  );

  // 2. The Mac "Pop-In" Effect for Projects
  // We grab all project containers and apply the spring physics to them
  const projects = document.querySelectorAll(".project-container");

  projects.forEach((project) => {
    gsap.fromTo(project, 
      // Starting State: small, invisible, slightly pushed down
      { opacity: 0, scale: 0.85, y: 80 }, 
      // Ending State: full size, visible, zero offset
      {
        scrollTrigger: {
          trigger: project,
          start: "top 75%", // Triggers when the top of the project hits 75% of the screen
          toggleActions: "play none none reverse" // Plays on scroll down, reverses on scroll up
        },
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.2,
        // THIS is the magic Apple Spring curve
        ease: "back.out(1.5)" 
      }
    );
  });
}