/**
 * CLOTH APPAREL STUDIO® — SMOOTH SCROLL & INTERACTION ENGINE
 * Vanilla JS, lightweight, high performance, zero external animation dependencies.
 */

document.addEventListener("DOMContentLoaded", () => {
  initScrollAnimations();
  initParallaxEffects();
  initProductPageInteractions();
});

/**
 * 1. Intersection Observer for Scroll Reveals & Staggered Elements
 */
function initScrollAnimations() {
  // Intersection Observer for major sections and blocks
  const revealElements = document.querySelectorAll(".reveal-on-scroll");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          
          // Trigger staggered child items if present
          const staggerChildren = entry.target.querySelectorAll(".stagger-item");
          staggerChildren.forEach((child, index) => {
            setTimeout(() => {
              child.classList.add("is-visible");
            }, index * 90); // 90ms stagger offset
          });

          // Unobserve after animating in
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: "0px 0px -10% 0px",
      threshold: 0.1
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Also observe standalone stagger items
    const standaloneStaggers = document.querySelectorAll(".stagger-item:not(.reveal-on-scroll .stagger-item)");
    standaloneStaggers.forEach((item, index) => {
      const singleObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      singleObserver.observe(item);
    });

  } else {
    // Fallback for older browsers
    revealElements.forEach(el => el.classList.add("is-visible"));
    document.querySelectorAll(".stagger-item").forEach(item => item.classList.add("is-visible"));
  }
}

/**
 * 2. Subtle Parallax Effect on Hero Banner Image
 */
function initParallaxEffects() {
  const parallaxTargets = document.querySelectorAll(".parallax-target");
  if (!parallaxTargets.length) return;

  let ticking = false;

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrolled = window.pageYOffset || document.documentElement.scrollTop;
        
        parallaxTargets.forEach(target => {
          // Subtle movement factor (0.2x of scroll speed)
          const yPos = scrolled * 0.22;
          target.style.transform = `translate3d(0, ${yPos}px, 0)`;
        });

        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/**
 * 3. Product Page Interactive Size Selectors & Gallery Switchers
 */
function initProductPageInteractions() {
  // Size Pills Interaction
  const sizePills = document.querySelectorAll(".size-pill-btn");
  sizePills.forEach(pill => {
    pill.addEventListener("click", (e) => {
      e.preventDefault();
      const parent = pill.closest(".size-pills-row");
      if (parent) {
        parent.querySelectorAll(".size-pill-btn").forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        
        // Update label or sync with hidden native select if available
        const selectedVal = pill.getAttribute("data-size-value");
        const labelDisplay = document.getElementById("selected-size-label");
        if (labelDisplay && selectedVal) {
          labelDisplay.innerText = selectedVal;
        }

        const nativeSelect = document.querySelector('select[name="id"]');
        if (nativeSelect) {
          const matchingOption = Array.from(nativeSelect.options).find(opt => opt.text.includes(selectedVal));
          if (matchingOption) {
            nativeSelect.value = matchingOption.value;
          }
        }
      }
    });
  });

  // Gallery Thumbnail Switcher
  const thumbBtns = document.querySelectorAll(".gallery-thumb-btn");
  const mainImage = document.getElementById("main-product-image");
  
  if (thumbBtns.length && mainImage) {
    thumbBtns.forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        thumbBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        
        const newSrc = btn.getAttribute("data-full-src");
        if (newSrc) {
          mainImage.src = newSrc;
        }
      });
    });
  }

  // Smooth scroll links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId && targetId !== "#") {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: "smooth"
          });
        }
      }
    });
  });
}
