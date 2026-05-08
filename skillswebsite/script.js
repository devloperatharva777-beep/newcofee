/* ═══════════════════════════════════════════
   BREW & BLOOM — GSAP Animations
   Following gsap-core, gsap-timeline,
   gsap-scrolltrigger, gsap-performance skills
   ═══════════════════════════════════════════ */

// ─── Register Plugin (gsap-scrolltrigger: register once) ───
gsap.registerPlugin(ScrollTrigger);

// ─── Preloader ───
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  gsap.to(preloader, {
    autoAlpha: 0,          // gsap-core: prefer autoAlpha over opacity
    duration: 0.6,
    delay: 0.8,
    ease: "power2.inOut",
    onComplete: () => {
      preloader.classList.add("hidden");
      initAnimations();
    }
  });
});

// ─── Navbar scroll behavior ───
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 80);
});

// ─── Mobile nav toggle ───
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => {
  navToggle.classList.toggle("active");
  navLinks.classList.toggle("open");
});
// Close mobile menu on link click
navLinks.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navToggle.classList.remove("active");
    navLinks.classList.remove("open");
  });
});

// ─── Menu category tabs ───
const menuTabs = document.querySelectorAll(".menu-tab");
const menuCards = document.querySelectorAll(".menu-card");

menuTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const cat = tab.dataset.category;
    menuTabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    // Animate out visible cards, switch, animate in
    const visible = document.querySelectorAll('.menu-card[style=""],.menu-card:not([style*="display:none"])');
    gsap.to(visible, {
      autoAlpha: 0,
      y: 20,
      duration: 0.25,
      ease: "power2.in",
      stagger: 0.03,
      onComplete: () => {
        menuCards.forEach(c => {
          c.style.display = c.dataset.category === cat ? "" : "none";
        });
        const newCards = document.querySelectorAll(`.menu-card[data-category="${cat}"]`);
        gsap.fromTo(newCards,
          { autoAlpha: 0, y: 30 },
          {
            autoAlpha: 1, y: 0,
            duration: 0.5,
            ease: "power2.out",
            stagger: 0.08       // gsap-performance: use stagger over separate tweens
          }
        );
        ScrollTrigger.refresh();  // gsap-scrolltrigger: refresh after layout changes
      }
    });
  });
});

// ═══════════════════════════════════════════
//  GSAP ANIMATION INIT
// ═══════════════════════════════════════════
function initAnimations() {

  // ─── Responsive / reduced motion (gsap-core: gsap.matchMedia) ───
  const mm = gsap.matchMedia();

  mm.add(
    {
      isDesktop: "(min-width: 769px)",
      isMobile: "(max-width: 768px)",
      reduceMotion: "(prefers-reduced-motion: reduce)"
    },
    (context) => {
      const { isDesktop, reduceMotion } = context.conditions;

      // Skip animations for reduced-motion preference
      if (reduceMotion) {
        gsap.set(".gsap-fade-up, .gsap-fade-left, .gsap-fade-right, .gsap-scale-in", {
          autoAlpha: 1, x: 0, y: 0, scale: 1
        });
        return;
      }

      // ═══ HERO INTRO TIMELINE (gsap-timeline: use timeline for sequencing) ═══
      const heroTl = gsap.timeline({
        defaults: { duration: 0.8, ease: "power3.out" }  // gsap-timeline: pass defaults
      });

      heroTl
        .from("#heroBg", { scale: 1.3, duration: 2, ease: "power2.out" }, 0)
        .from("#heroBadge", { autoAlpha: 0, y: 20 }, 0.3)
        .from("#heroTitle", { autoAlpha: 0, y: 50, duration: 1 }, 0.5)
        .from("#heroTitle em", { autoAlpha: 0, scale: 0.8, rotation: -3, duration: 0.6, ease: "back.out(1.7)" }, 0.9)
        .from("#heroSubtitle", { autoAlpha: 0, y: 30 }, 1)
        .from("#heroCta", { autoAlpha: 0, y: 30 }, 1.2)
        .from(".hero-scroll", { autoAlpha: 0 }, 1.5);

      // ═══ Hero parallax on scroll (gsap-scrolltrigger: scrub) ═══
      gsap.to("#heroBg", {
        y: 150,
        scale: 1.15,
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true    // gsap-scrolltrigger: scrub for scroll-linked
        }
      });

      // ═══ SECTION REVEAL ANIMATIONS ═══
      // gsap-scrolltrigger: ScrollTrigger.batch for coordinated entrance
      ScrollTrigger.batch(".gsap-fade-up", {
        onEnter: (elements) => {
          gsap.to(elements, {
            autoAlpha: 1,
            y: 0,
            duration: isDesktop ? 0.8 : 0.5,
            ease: "power2.out",
            stagger: 0.12,        // gsap-performance: stagger over separate tweens
            overwrite: true
          });
        },
        start: "top 85%",
        once: true
      });

      // About section: left/right fade
      document.querySelectorAll(".gsap-fade-left").forEach(el => {
        gsap.to(el, {
          autoAlpha: 1,
          x: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            toggleActions: "play none none none"
          }
        });
      });

      document.querySelectorAll(".gsap-fade-right").forEach(el => {
        gsap.to(el, {
          autoAlpha: 1,
          x: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            toggleActions: "play none none none"
          }
        });
      });

      // ═══ Menu card hover micro-animation ═══
      menuCards.forEach(card => {
        card.addEventListener("mouseenter", () => {
          gsap.to(card, { scale: 1.02, duration: 0.3, ease: "power2.out" });
        });
        card.addEventListener("mouseleave", () => {
          gsap.to(card, { scale: 1, duration: 0.3, ease: "power2.out" });
        });
      });

      // ═══ Section title parallax (subtle) ═══
      if (isDesktop) {
        document.querySelectorAll(".section-title").forEach(title => {
          gsap.to(title, {
            y: -20,
            scrollTrigger: {
              trigger: title,
              start: "top 90%",
              end: "bottom 30%",
              scrub: 1     // gsap-scrolltrigger: numeric scrub for smooth lag
            }
          });
        });
      }

      // ═══ Team cards stagger ═══
      gsap.to(".team-card.gsap-fade-up", {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        ease: "power2.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: ".team-grid",
          start: "top 80%",
          toggleActions: "play none none none"
        }
      });

      // ═══ Contact cards slide in ═══
      gsap.to(".contact-card", {
        autoAlpha: 1,
        x: 0,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".contact-info-cards",
          start: "top 80%",
          toggleActions: "play none none none"
        }
      });

      // Set initial state for contact cards
      gsap.set(".contact-card", { autoAlpha: 0, x: -30 });

    }
  );
}

// ─── Smooth scroll for anchor links ───
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", (e) => {
    const target = document.querySelector(a.getAttribute("href"));
    if (target) {
      e.preventDefault();
      gsap.to(window, {
        scrollTo: { y: target, offsetY: 80 },
        duration: 1,
        ease: "power2.inOut"
      });
    }
  });
});
