document.addEventListener("DOMContentLoaded", function () {
  const html = document.documentElement;

  const themeToggleButton = document.getElementById("theme-toggle-button");

  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  const sections = document.querySelectorAll("main section[id]");

  const portfolioFilters = document.querySelectorAll(".portfolio-filter");

  const portfolioItems = document.querySelectorAll(".portfolio-item");

  const nextTestimonial = document.getElementById("next-testimonial");

  const prevTestimonial = document.getElementById("prev-testimonial");

  const testimonialCards = document.querySelectorAll(".testimonial-card");

  const carouselIndicators = document.querySelectorAll(".carousel-indicator");

  const scrollToTopButton = document.getElementById("scroll-to-top");

  const settingsToggle = document.getElementById("settings-toggle");

  const settingsSidebar = document.getElementById("settings-sidebar");

  const resetSettings = document.getElementById("reset-settings");

  const themeColorsGrid = document.getElementById("theme-colors-grid");

  function updateThemeButton() {
    const isDark = html.classList.contains("dark");

    if (themeToggleButton) {
      themeToggleButton.setAttribute("aria-pressed", isDark);

      themeToggleButton.setAttribute(
        "aria-label",
        isDark ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن",
      );
    }
  }

  function setTheme(isDark) {
    if (isDark) {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }

    updateThemeButton();
  }

  // Load saved theme
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "light") {
    html.classList.remove("dark");
  } else if (savedTheme === "dark") {
    html.classList.add("dark");
  }

  updateThemeButton();

  // Theme button
  if (themeToggleButton) {
    themeToggleButton.addEventListener("click", function () {
      const isDark = html.classList.contains("dark");

      setTheme(!isDark);
    });
  }

  function updateActiveNav() {
    const scrollPosition = window.scrollY + 150;

    let currentSection = "";

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        currentSection = section.id;
      }
    });

    navLinks.forEach(function (link) {
      const href = link.getAttribute("href");

      link.classList.remove("text-primary", "font-bold");

      link.classList.add("text-slate-600", "dark:text-slate-300");

      if (href === "#" + currentSection) {
        link.classList.remove("text-slate-600", "dark:text-slate-300");

        link.classList.add("text-primary", "font-bold");
      }
    });
  }

  window.addEventListener("scroll", updateActiveNav);

  updateActiveNav();

  navLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      const targetId = this.getAttribute("href");

      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      const header = document.getElementById("header");

      const headerHeight = header ? header.offsetHeight : 0;

      const targetPosition = target.offsetTop - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    });
  });

  portfolioFilters.forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = this.getAttribute("data-filter");

      // Remove active state from all buttons
      portfolioFilters.forEach(function (btn) {
        btn.classList.remove(
          "active",
          "bg-linear-to-r",
          "from-primary",
          "to-secondary",
          "text-white",
        );

        btn.classList.add(
          "bg-white",
          "dark:bg-slate-800",
          "text-slate-600",
          "dark:text-slate-300",
        );

        btn.setAttribute("aria-pressed", "false");
      });

      // Add active state
      this.classList.add(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
      );

      this.classList.remove(
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300",
      );

      this.setAttribute("aria-pressed", "true");

      // Filter projects
      portfolioItems.forEach(function (item) {
        const category = item.getAttribute("data-category");

        if (filter === "all" || category === filter) {
          item.classList.remove("hidden");

          // Small animation
          item.style.opacity = "0";

          setTimeout(function () {
            item.style.opacity = "1";
          }, 50);
        } else {
          item.classList.add("hidden");
        }
      });
    });
  });

  let currentTestimonial = 0;

  const totalTestimonials = testimonialCards.length;

  function showTestimonial(index) {
    if (totalTestimonials === 0) return;

    // Make sure index stays in range
    if (index >= totalTestimonials) {
      currentTestimonial = 0;
    } else if (index < 0) {
      currentTestimonial = totalTestimonials - 1;
    } else {
      currentTestimonial = index;
    }

    /*
      الـ HTML عندك بيعرض الكروت جنب بعض
      باستخدام flex و w-1/3.
      لذلك هنحرّك الـ container نفسه.
    */

    const carouselContainer = testimonialCards[0]?.parentElement;

    if (carouselContainer) {
      const cardWidth = testimonialCards[0].offsetWidth;

      carouselContainer.style.transform = `translateX(${currentTestimonial * cardWidth}px)`;

      carouselContainer.style.transition = "transform 0.5s ease";
    }

    // Update indicators
    carouselIndicators.forEach(function (indicator, index) {
      const isActive = index === currentTestimonial;

      indicator.setAttribute("aria-selected", isActive);

      indicator.classList.toggle("bg-accent", isActive);

      indicator.classList.toggle("bg-slate-400", !isActive);
    });
  }

  // Next
  if (nextTestimonial) {
    nextTestimonial.addEventListener("click", function () {
      showTestimonial(currentTestimonial + 1);
    });
  }

  // Previous
  if (prevTestimonial) {
    prevTestimonial.addEventListener("click", function () {
      showTestimonial(currentTestimonial - 1);
    });
  }

  // Indicators
  carouselIndicators.forEach(function (indicator) {
    indicator.addEventListener("click", function () {
      const index = Number(this.getAttribute("data-index"));

      showTestimonial(index);
    });
  });

  // Auto Play
  let testimonialInterval = setInterval(function () {
    showTestimonial(currentTestimonial + 1);
  }, 5000);

  // Stop autoplay while hovering
  const testimonialsSection = document.getElementById("testimonials");

  if (testimonialsSection) {
    testimonialsSection.addEventListener("mouseenter", function () {
      clearInterval(testimonialInterval);
    });

    testimonialsSection.addEventListener("mouseleave", function () {
      testimonialInterval = setInterval(function () {
        showTestimonial(currentTestimonial + 1);
      }, 5000);
    });
  }

  // Initialize carousel
  showTestimonial(0);

  function toggleScrollTopButton() {
    if (!scrollToTopButton) return;

    if (window.scrollY > 500) {
      scrollToTopButton.classList.remove("opacity-0", "invisible");

      scrollToTopButton.classList.add("opacity-100", "visible");
    } else {
      scrollToTopButton.classList.remove("opacity-100", "visible");

      scrollToTopButton.classList.add("opacity-0", "invisible");
    }
  }

  window.addEventListener("scroll", toggleScrollTopButton);

  if (scrollToTopButton) {
    scrollToTopButton.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  let settingsOpen = false;

  function toggleSettings() {
    if (!settingsSidebar) return;

    settingsOpen = !settingsOpen;

    if (settingsOpen) {
      settingsSidebar.classList.remove("translate-x-full");

      settingsSidebar.classList.add("translate-x-0");

      settingsToggle?.setAttribute("aria-expanded", "true");
    } else {
      settingsSidebar.classList.remove("translate-x-0");

      settingsSidebar.classList.add("translate-x-full");

      settingsToggle?.setAttribute("aria-expanded", "false");
    }
  }

  if (settingsToggle) {
    settingsToggle.addEventListener("click", toggleSettings);
  }

  const colors = [
    {
      name: "Indigo",
      primary: "#6366f1",
      secondary: "#8b5cf6",
      accent: "#ec4899",
    },
    {
      name: "Blue",
      primary: "#3b82f6",
      secondary: "#06b6d4",
      accent: "#14b8a6",
    },
    {
      name: "Green",
      primary: "#10b981",
      secondary: "#14b8a6",
      accent: "#06b6d4",
    },
    {
      name: "Orange",
      primary: "#f97316",
      secondary: "#f59e0b",
      accent: "#ef4444",
    },
    {
      name: "Pink",
      primary: "#ec4899",
      secondary: "#d946ef",
      accent: "#8b5cf6",
    },
    {
      name: "Red",
      primary: "#ef4444",
      secondary: "#f97316",
      accent: "#eab308",
    },
    {
      name: "Purple",
      primary: "#8b5cf6",
      secondary: "#a855f7",
      accent: "#ec4899",
    },
    {
      name: "Cyan",
      primary: "#06b6d4",
      secondary: "#3b82f6",
      accent: "#8b5cf6",
    },
  ];

  function applyColors(color) {
    html.style.setProperty("--color-primary", color.primary);

    html.style.setProperty("--color-secondary", color.secondary);

    html.style.setProperty("--color-accent", color.accent);

    // Also update common variables
    html.style.setProperty("--primary", color.primary);

    html.style.setProperty("--secondary", color.secondary);

    html.style.setProperty("--accent", color.accent);

    localStorage.setItem("portfolioColors", JSON.stringify(color));
  }

  function createColorButtons() {
    if (!themeColorsGrid) return;

    themeColorsGrid.innerHTML = "";

    colors.forEach(function (color) {
      const button = document.createElement("button");

      button.type = "button";

      button.className =
        "w-12 h-12 rounded-xl border-2 border-white dark:border-slate-700 shadow-md hover:scale-110 transition-transform duration-300";

      button.title = color.name;

      button.setAttribute("aria-label", color.name);

      button.style.background = `linear-gradient(135deg, ${color.primary}, ${color.secondary}, ${color.accent})`;

      button.addEventListener("click", function () {
        applyColors(color);
      });

      themeColorsGrid.appendChild(button);
    });
  }

  createColorButtons();

  // Load saved colors
  const savedColors = localStorage.getItem("portfolioColors");

  if (savedColors) {
    try {
      applyColors(JSON.parse(savedColors));
    } catch (error) {
      console.log("Invalid saved colors");
    }
  }

  const fonts = [
    {
      name: "Tajawal",
      value: "'Tajawal', sans-serif",
    },
    {
      name: "Cairo",
      value: "'Cairo', sans-serif",
    },
    {
      name: "Alexandria",
      value: "'Alexandria', sans-serif",
    },
    {
      name: "Arial",
      value: "Arial, sans-serif",
    },
  ];

  function createFontButtons() {
    const fontContainer = document.querySelector("#font-options");

    if (!fontContainer) return;

    fontContainer.innerHTML = "";

    fonts.forEach(function (font) {
      const button = document.createElement("button");

      button.type = "button";

      button.textContent = font.name;

      button.className =
        "w-full p-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-primary hover:text-primary transition-all";

      button.style.fontFamily = font.value;

      button.addEventListener("click", function () {
        document.body.style.fontFamily = font.value;

        localStorage.setItem("portfolioFont", font.value);
      });

      fontContainer.appendChild(button);
    });
  }

  createFontButtons();

  // Load saved font
  const savedFont = localStorage.getItem("portfolioFont");

  if (savedFont) {
    document.body.style.fontFamily = savedFont;
  }

  if (resetSettings) {
    resetSettings.addEventListener("click", function () {
      // Reset theme
      setTheme(true);

      // Reset colors
      const defaultColors = colors[0];

      applyColors(defaultColors);

      // Reset font
      document.body.style.fontFamily = "'Tajawal', sans-serif";

      localStorage.removeItem("portfolioFont");

      // Close sidebar
      if (settingsOpen) {
        toggleSettings();
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && settingsOpen) {
      toggleSettings();
    }
  });

  document.addEventListener("click", function (event) {
    if (!settingsOpen) return;

    const clickedInside = settingsSidebar?.contains(event.target);

    const clickedButton = settingsToggle?.contains(event.target);

    if (!clickedInside && !clickedButton) {
      toggleSettings();
    }
  });

  toggleScrollTopButton();

  console.log("Portfolio JavaScript Loaded Successfully 🚀");
});
