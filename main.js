/**
 * Karthick Raja T.M - Portfolio Core Script
 */

document.addEventListener('DOMContentLoaded', () => {
  // Init Theme
  initTheme();
  
  // Mobile Nav Toggle
  initMobileNav();
  
  // Typing Effect
  initTypingEffect();
  
  // Interactive Background Canvas
  initParticleCanvas();
  
  // Skill Tabs Toggle
  initSkillTabs();
  
  // Project Filter
  initProjectFilters();
  
  // Scroll Reveal Observer
  initScrollReveal();
  
  // Scroll Indicator & Nav Scroll styling
  initNavScroll();
  
  // Contact Form Handling
  initContactForm();
  
  // Interactive ML Labs Switcher
  initLabsSwitcher();
  
  // ML Simulators & Tools
  initDriftSimulator();
  initSilentGuardAnalyser();
  initKidneyTracker();
  
  // Resume Modal Viewer
  initResumeModal();
});

/* =========================================================================
   Theme Management
   ========================================================================= */
function initTheme() {
  document.documentElement.setAttribute('data-theme', 'light');
}

/* =========================================================================
   Mobile Navigation Drawer
   ========================================================================= */
function initMobileNav() {
  const menuToggle = document.getElementById('mobile-toggle');
  const navLinksContainer = document.querySelector('.nav-links');
  const navLinks = document.querySelectorAll('.nav-links a');
  
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinksContainer.classList.toggle('active');
  });
  
  // Close menu when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navLinksContainer.classList.remove('active');
    });
  });
}

/* =========================================================================
   Typing Effect for Subtitle
   ========================================================================= */
function initTypingEffect() {
  const target = document.querySelector('.typed-text');
  if (!target) return;
  
  const words = ["ML Engineer", "Student Mentor", "Hackathon Explorer"];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;
  
  function type() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      target.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 40;
    } else {
      target.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 120;
    }
    
    if (!isDeleting && charIndex === currentWord.length) {
      // Pause at the end of the word
      typeSpeed = 1500;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typeSpeed = 400; // brief pause before next word
    }
    
    setTimeout(type, typeSpeed);
  }
  
  // Start the typing sequence
  setTimeout(type, 500);
}

/* =========================================================================
   Particle Network Canvas Background
   ========================================================================= */
function initParticleCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  let animationFrameId;
  
  // Resize canvas
  function resizeCanvas() {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
  }
  
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  
  // Particle Options
  const particles = [];
  const particleCount = Math.min(60, Math.floor((canvas.width * canvas.height) / 15000));
  const connectionDistance = 120;
  const mouse = { x: null, y: null, radius: 150 };
  
  // Track Mouse Movement (inside Hero section only)
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });
  
  canvas.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });
  
  // Particle Class
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.6;
      this.vy = (Math.random() - 0.5) * 0.6;
      this.radius = Math.random() * 2 + 1;
      
      // Determine colors based on themes (we fetch current theme dynamically)
      this.updateColor();
    }
    
    updateColor() {
      this.color = 'rgba(24, 144, 255, 0.25)';
      this.connectColor = 'rgba(24, 144, 255, 0.05)';
    }
    
    update() {
      this.updateColor();
      
      // Boundaries check
      if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
      if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
      
      // Mouse interaction (repulsion)
      if (mouse.x !== null && mouse.y !== null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          
          this.x += Math.cos(angle) * force * 2;
          this.y += Math.sin(angle) * force * 2;
        }
      }
      
      this.x += this.vx;
      this.y += this.vy;
    }
    
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
    }
  }
  
  // Initialize particles
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }
  
  // Animation Loop
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Update and draw particles
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    
    // Draw connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < connectionDistance) {
          const opacity = (1 - (dist / connectionDistance)) * 0.8;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          
          // Connect line color
          ctx.strokeStyle = `rgba(24, 144, 255, ${opacity * 0.08})`;
            
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    
    animationFrameId = requestAnimationFrame(animate);
  }
  
  animate();
  
  // Clean up animation on window unload
  window.addEventListener('beforeunload', () => {
    cancelAnimationFrame(animationFrameId);
  });
}

/* =========================================================================
   Skill Pane Switcher
   ========================================================================= */
function initSkillTabs() {
  const tabs = document.querySelectorAll('.skills-tab-btn');
  const panes = document.querySelectorAll('.skills-pane');
  
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetCategory = tab.dataset.category;
      
      // Update Tab button active state
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      // Update Pane visibility
      panes.forEach(pane => {
        if (pane.id === `skills-${targetCategory}`) {
          pane.classList.add('active');
        } else {
          pane.classList.remove('active');
        }
      });
    });
  });
}

/* =========================================================================
   Project Filters
   ========================================================================= */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filterValue = btn.dataset.filter;
      
      // Update button styles
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Filter project cards
      projectCards.forEach(card => {
        if (filterValue === 'all') {
          card.style.display = 'flex';
          setTimeout(() => card.style.opacity = '1', 50);
        } else {
          const categories = card.dataset.category.split(' ');
          if (categories.includes(filterValue)) {
            card.style.display = 'flex';
            setTimeout(() => card.style.opacity = '1', 50);
          } else {
            card.style.opacity = '0';
            card.style.display = 'none';
          }
        }
      });
    });
  });
}

/* =========================================================================
   Scroll Reveal Animation (IntersectionObserver)
   ========================================================================= */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Stop observing once animated
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });
  
  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
}

/* =========================================================================
   Nav Styling & Active Links on Scroll (ScrollSpy)
   ========================================================================= */
function initNavScroll() {
  const navbar = document.querySelector('.navbar');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');
  
  window.addEventListener('scroll', () => {
    // 1. Add background blur style on scroll
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    // 2. Active menu link updates (ScrollSpy)
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 200; // offset to trigger slightly earlier
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });
}

/* =========================================================================
   Contact Form Handler & Custom Notification System
   ========================================================================= */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Basic Client-Side Validation
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const msgInput = document.getElementById('form-message');
    
    if (!nameInput.value.trim() || !emailInput.value.trim() || !msgInput.value.trim()) {
      showToast('Please fill out all fields.', 'error');
      return;
    }
    
    if (!validateEmail(emailInput.value.trim())) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    
    // Success State Mock
    // In real use case, you can post this data to an API (e.g. Formspree or EmailJS)
    const btnSubmit = form.querySelector('.btn-submit');
    const originalText = btnSubmit.innerHTML;
    
    btnSubmit.innerHTML = 'Sending...';
    btnSubmit.disabled = true;
    
    setTimeout(() => {
      showToast('Thank you! Your message was sent successfully.', 'success');
      form.reset();
      btnSubmit.innerHTML = originalText;
      btnSubmit.disabled = false;
    }, 1500);
  });
}

function validateEmail(email) {
  const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(String(email).toLowerCase());
}

/* =========================================================================
   Toast Notification System
   ========================================================================= */
function showToast(message, type = 'success') {
  // Create toast container if it doesn't exist
  let toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }
  
  // Create Toast
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  // Define icons based on type
  const icon = type === 'success' 
    ? `<svg class="toast-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>`
    : `<svg class="toast-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>`;
    
  toast.innerHTML = `
    ${icon}
    <div class="toast-content">${message}</div>
    <div class="toast-bar"></div>
  `;
  
  toastContainer.appendChild(toast);
  
  // Force reflow and show
  setTimeout(() => toast.classList.add('show'), 50);
  
  // Auto Dismiss after 4 seconds
  const dismissTimeout = setTimeout(() => {
    dismissToast(toast);
  }, 4000);
  
  // Dismiss on click
  toast.addEventListener('click', () => {
    clearTimeout(dismissTimeout);
    dismissToast(toast);
  });
}

function dismissToast(toast) {
  toast.classList.remove('show');
  // Wait for slide animation
  setTimeout(() => {
    if (toast.parentNode) {
      toast.parentNode.removeChild(toast);
    }
  }, 400);
}

/* =========================================================================
   Interactive ML Labs Switcher
   ========================================================================= */
function initLabsSwitcher() {
  const tabs = document.querySelectorAll('.lab-tab-btn');
  const panels = document.querySelectorAll('.lab-panel');
  
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetPanelId = `lab-${tab.dataset.lab}`;
      
      // Toggle tabs
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      // Toggle panels
      panels.forEach(p => {
        if (p.id === targetPanelId) {
          p.classList.add('active');
        } else {
          p.classList.remove('active');
        }
      });
    });
  });
}

/* =========================================================================
   DriftGuard Data & Concept Drift MLOps Analyzer
   ========================================================================= */
function initDriftSimulator() {
  const canvas = document.getElementById('driftguard-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const dataSlider = document.getElementById('feature-shift-slider');
  const conceptSlider = document.getElementById('concept-shift-slider');
  
  const valDataDrift = document.getElementById('val-data-drift');
  const valConceptDrift = document.getElementById('val-concept-drift');
  
  const psiVal = document.getElementById('drift-psi-val');
  const pVal = document.getElementById('drift-p-val');
  const statusVal = document.getElementById('drift-status');
  const alarmOverlay = document.getElementById('drift-alarm-overlay');
  
  let animationId = null;
  let audioCtx = null;
  let lastBeepTime = 0;
  
  // Accuracy timeline buffer
  const historyLimit = 60;
  const accuracyHistory = [];
  for (let i = 0; i < historyLimit; i++) {
    accuracyHistory.push(95 + (Math.random() - 0.5) * 2);
  }
  let frameCounter = 0;
  
  function resizeCanvas() {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
  }
  resizeCanvas();
  
  // Audio alarm generator
  function playDriftAlert() {
    const now = Date.now();
    if (now - lastBeepTime < 350) return; // limit sound repetition
    lastBeepTime = now;
    
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, audioCtx.currentTime); // Alert tone
      osc.frequency.exponentialRampToValueAtTime(220, audioCtx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 0.15);
    } catch (e) {}
  }
  
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const dataDriftPct = parseFloat(dataSlider.value); // 0 to 100
    const conceptDriftPct = parseFloat(conceptSlider.value); // 0 to 100
    
    // Update numerical display labels
    valDataDrift.textContent = dataDriftPct;
    valConceptDrift.textContent = conceptDriftPct;
    
    // Statistical calculations
    // PSI ranges from 0.010 to 0.45 depending on data drift
    const psi = 0.010 + (dataDriftPct / 100) * 0.42;
    psiVal.textContent = psi.toFixed(3);
    
    // Kolmogorov-Smirnov p-value drops as concept drift increases
    const pValue = Math.max(0.0001, 1.0 - (conceptDriftPct / 100) * 0.999);
    pVal.textContent = pValue > 0.01 ? pValue.toFixed(2) : pValue.toExponential(3);
    
    // Determine MLOps Model Health Status
    let isCritical = false;
    let isWarning = false;
    
    if (psi >= 0.25 || pValue < 0.05) {
      isCritical = true;
    } else if (psi >= 0.1 || pValue < 0.15) {
      isWarning = true;
    }
    
    if (isCritical) {
      statusVal.textContent = 'DRIFT DETECTED';
      statusVal.className = 'stat-val status-red';
      statusVal.style.color = 'hsl(0, 100%, 65%)';
      alarmOverlay.classList.add('alerting');
      playDriftAlert();
    } else if (isWarning) {
      statusVal.textContent = 'WARNING';
      statusVal.className = 'stat-val';
      statusVal.style.color = '#faad14'; // Warning orange/yellow
      alarmOverlay.classList.remove('alerting');
    } else {
      statusVal.textContent = 'HEALTHY';
      statusVal.className = 'stat-val status-green';
      statusVal.style.color = ''; // reset to CSS default
      alarmOverlay.classList.remove('alerting');
    }
    
    // Update Accuracy history timeline (every 10 frames)
    frameCounter++;
    if (frameCounter >= 10) {
      frameCounter = 0;
      const targetBase = 95 - (conceptDriftPct / 100) * 35; // Accuracy decays to ~60%
      const noise = (Math.random() - 0.5) * 3;
      const point = Math.max(10, Math.min(100, targetBase + noise));
      accuracyHistory.push(point);
      if (accuracyHistory.length > historyLimit) {
        accuracyHistory.shift();
      }
    }
    
    // -------------------------------------------------------------
    // UPPER HALF VISUALIZER: Feature Distribution Shifts (PDF curves)
    // -------------------------------------------------------------
    const midY = canvas.height * 0.45;
    
    // Draw visualizer axis background grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, midY);
      ctx.stroke();
    }
    
    // Draw Baseline Axis
    ctx.strokeStyle = 'var(--border-color)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(10, midY);
    ctx.lineTo(canvas.width - 10, midY);
    ctx.stroke();
    
    // Draw Reference Bell Curve (Standard Normal distribution)
    const stdDevRef = canvas.width * 0.08;
    const meanRef = canvas.width * 0.35;
    const ampRef = midY * 0.7; // curve height
    
    // Reference curve points
    ctx.beginPath();
    for (let x = 0; x < canvas.width; x++) {
      const exponent = -Math.pow(x - meanRef, 2) / (2 * Math.pow(stdDevRef, 2));
      const y = midY - ampRef * Math.exp(exponent);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = 'hsl(210, 100%, 60%)'; // Cyan
    ctx.lineWidth = 3;
    ctx.stroke();
    
    // Fill reference curve
    ctx.lineTo(canvas.width, midY);
    ctx.lineTo(0, midY);
    ctx.closePath();
    ctx.fillStyle = 'rgba(24, 144, 255, 0.08)';
    ctx.fill();
    
    // Draw Production Bell Curve (Shifted based on Data Drift)
    const meanProd = canvas.width * (0.35 + (dataDriftPct / 100) * 0.35);
    const stdDevProd = canvas.width * (0.08 + (dataDriftPct / 100) * 0.03); // distribution spreads out
    const ampProd = midY * (0.7 - (dataDriftPct / 100) * 0.15); // distribution flattens
    
    ctx.beginPath();
    for (let x = 0; x < canvas.width; x++) {
      const exponent = -Math.pow(x - meanProd, 2) / (2 * Math.pow(stdDevProd, 2));
      const y = midY - ampProd * Math.exp(exponent);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = isCritical ? 'hsl(0, 100%, 65%)' : 'hsl(263, 90%, 67%)'; // Red or Purple
    ctx.lineWidth = 3;
    ctx.stroke();
    
    // Fill production curve
    ctx.lineTo(canvas.width, midY);
    ctx.lineTo(0, midY);
    ctx.closePath();
    ctx.fillStyle = isCritical ? 'rgba(255, 59, 48, 0.1)' : 'rgba(114, 46, 209, 0.12)';
    ctx.fill();
    
    // Add text labels on canvas
    ctx.fillStyle = 'var(--text-muted)';
    ctx.font = '500 11px var(--font-heading)';
    ctx.fillText('Reference PDF', meanRef - 35, midY - ampRef - 8);
    ctx.fillStyle = isCritical ? 'hsl(0, 100%, 65%)' : 'var(--text-primary)';
    ctx.fillText('Production PDF', meanProd - 35, midY - ampProd - 8);
    
    // Title inside visualizer
    ctx.fillStyle = 'var(--text-primary)';
    ctx.font = '600 12px var(--font-heading)';
    ctx.fillText('FEATURE DATA DISTRIBUTIONS', 15, 22);
    
    // -------------------------------------------------------------
    // LOWER HALF VISUALIZER: Accuracy Timeline Graph
    // -------------------------------------------------------------
    const lowerStartY = midY + 20;
    const lowerHeight = canvas.height - lowerStartY - 10;
    
    // Divider line
    ctx.strokeStyle = 'var(--border-color)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(10, lowerStartY - 10);
    ctx.lineTo(canvas.width - 10, lowerStartY - 10);
    ctx.stroke();
    
    // Title of timeline
    ctx.fillStyle = 'var(--text-primary)';
    ctx.font = '600 12px var(--font-heading)';
    ctx.fillText('PREDICTION ACCURACY MONITOR (F1-SCORE)', 15, lowerStartY + 12);
    
    // Draw timeline grid lines (horizontal 90%, 80%, 70%)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;
    
    [90, 80, 70, 60].forEach(accVal => {
      const graphY = lowerStartY + 25 + (1.0 - (accVal - 50) / 50) * (lowerHeight - 35);
      ctx.beginPath();
      ctx.moveTo(10, graphY);
      ctx.lineTo(canvas.width - 10, graphY);
      ctx.stroke();
      
      // Label text
      ctx.fillStyle = 'var(--text-muted)';
      ctx.font = '500 10px var(--font-body)';
      ctx.fillText(`${accVal}%`, canvas.width - 32, graphY - 4);
    });
    
    // Plot the accuracy points as a continuous line
    if (accuracyHistory.length > 1) {
      ctx.beginPath();
      const stepX = (canvas.width - 50) / (historyLimit - 1);
      
      for (let i = 0; i < accuracyHistory.length; i++) {
        const val = accuracyHistory[i];
        const graphX = 15 + i * stepX;
        // Map 50% - 100% to graph Y bounds
        const graphY = lowerStartY + 25 + (1.0 - (val - 50) / 50) * (lowerHeight - 35);
        
        if (i === 0) ctx.moveTo(graphX, graphY);
        else ctx.lineTo(graphX, graphY);
      }
      
      // Select stroke color based on current accuracy
      const currentAccuracy = accuracyHistory[accuracyHistory.length - 1];
      if (currentAccuracy > 85) {
        ctx.strokeStyle = 'hsl(210, 100%, 60%)'; // Blue
      } else if (currentAccuracy > 75) {
        ctx.strokeStyle = '#faad14'; // Warning Yellow/Orange
      } else {
        ctx.strokeStyle = 'hsl(0, 100%, 65%)'; // Red
      }
      ctx.lineWidth = 3.5;
      ctx.stroke();
      
      // Glowing line shadow effect
      ctx.shadowBlur = 8;
      ctx.shadowColor = ctx.strokeStyle;
      ctx.stroke();
      ctx.shadowBlur = 0; // reset
    }
    
    animationId = requestAnimationFrame(draw);
  }
  
  draw();
  window.addEventListener('resize', resizeCanvas);
}

/* =========================================================================
   SilentGuard Realtime Audio Classifier Lab
   ========================================================================= */
function initSilentGuardAnalyser() {
  const canvas = document.getElementById('silentguard-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const micBtn = document.getElementById('mic-toggle-btn');
  const synthBtn = document.getElementById('synthetic-audio-btn');
  const freqVal = document.getElementById('audio-freq');
  const noiseVal = document.getElementById('audio-db');
  const statusVal = document.getElementById('audio-status');
  const screamAlert = document.getElementById('scream-alert');
  
  let audioCtx = null;
  let analyser = null;
  let source = null;
  let micActive = false;
  let synthActive = false;
  let bufferLength = 0;
  let dataArray = null;
  let loopId = null;
  let alarmSound = null;
  
  function resize() {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
  }
  resize();
  
  // Synth buzzer for scream alert
  function triggerBuzzer(state) {
    if (state) {
      if (alarmSound) return;
      try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        
        alarmSound = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        alarmSound.connect(gain);
        gain.connect(audioCtx.destination);
        
        alarmSound.type = 'sine';
        alarmSound.frequency.setValueAtTime(880, audioCtx.currentTime); // high pitch warning
        gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
        
        alarmSound.start();
      } catch (e) {}
    } else {
      if (alarmSound) {
        try {
          alarmSound.stop();
        } catch (e) {}
        alarmSound = null;
      }
    }
  }

  // Draw loop
  function drawWaves() {
    loopId = requestAnimationFrame(drawWaves);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw background grids
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;
    for (let i = 0; i < canvas.width; i += 30) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvas.height);
      ctx.stroke();
    }
    for (let i = 0; i < canvas.height; i += 30) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(canvas.width, i);
      ctx.stroke();
    }
    
    let isScream = false;
    let amplitude = 0;
    
    if (micActive && analyser) {
      // 1. Process Live Mic data
      analyser.getByteFrequencyData(dataArray);
      
      const barWidth = (canvas.width / bufferLength) * 2.5;
      let barHeight;
      let x = 0;
      let peakFreqIndex = 0;
      let maxVal = 0;
      
      for (let i = 0; i < bufferLength; i++) {
        barHeight = dataArray[i];
        if (barHeight > maxVal) {
          maxVal = barHeight;
          peakFreqIndex = i;
        }
        
        ctx.fillStyle = `rgba(114, 46, 209, ${barHeight / 255})`;
        ctx.fillRect(x, canvas.height - barHeight * 1.2, barWidth - 2, barHeight * 1.2);
        x += barWidth;
      }
      
      // Calculate dynamic DB & Freq
      amplitude = maxVal;
      const db = Math.round((amplitude / 255) * 100);
      const freq = Math.round(peakFreqIndex * (audioCtx.sampleRate / analyser.fftSize));
      
      freqVal.textContent = freq + ' Hz';
      noiseVal.textContent = db + ' dB';
      
      // Scream Detection logic (High db + High frequency screen thresholds)
      if (db > 75 && freq > 600) {
        isScream = true;
      }
      
    } else if (synthActive) {
      // 2. Process Synthetic wave simulation
      const time = Date.now() * 0.005;
      const center = canvas.height / 2;
      
      // Simulate random scream spikes
      const isSpiking = (Math.sin(time * 0.1) > 0.5);
      
      ctx.beginPath();
      ctx.lineWidth = 3;
      ctx.strokeStyle = isSpiking ? '#ff3b30' : '#52c41a';
      
      for (let x = 0; x < canvas.width; x++) {
        let y = center;
        if (isSpiking) {
          y += Math.sin(x * 0.06 + time) * 60 * Math.sin(x * 0.01) + (Math.random() - 0.5) * 15;
          amplitude = 210;
        } else {
          y += Math.sin(x * 0.02 + time) * 12 + Math.cos(x * 0.05) * 5;
          amplitude = 45;
        }
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      
      const db = isSpiking ? Math.round(78 + Math.random() * 12) : Math.round(25 + Math.random() * 8);
      const freq = isSpiking ? Math.round(820 + Math.random() * 150) : 0;
      
      freqVal.textContent = freq + ' Hz';
      noiseVal.textContent = db + ' dB';
      isScream = isSpiking;
    } else {
      // 3. Resting Flatline wave
      ctx.beginPath();
      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      const center = canvas.height / 2;
      for (let x = 0; x < canvas.width; x++) {
        const y = center + Math.sin(x * 0.01 + Date.now() * 0.001) * 3;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      
      freqVal.textContent = '0 Hz';
      noiseVal.textContent = '0 dB';
    }
    
    // Status states
    if (isScream) {
      statusVal.textContent = 'SCREAM DETECTED';
      statusVal.className = 'stat-val status-red';
      screamAlert.classList.add('alerting');
      triggerBuzzer(true);
    } else {
      statusVal.textContent = micActive || synthActive ? 'LISTENING' : 'SILENT';
      statusVal.className = micActive || synthActive ? 'stat-val status-green' : 'stat-val';
      screamAlert.classList.remove('alerting');
      triggerBuzzer(false);
    }
  }
  
  // Microphone Trigger
  micBtn.addEventListener('click', async () => {
    if (micActive) {
      // Turn Off
      micActive = false;
      micBtn.innerHTML = 'Start Microphone <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" width="16" height="16"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>';
      if (source) source.disconnect();
      triggerBuzzer(false);
    } else {
      // Turn On
      try {
        synthActive = false;
        synthBtn.textContent = 'Run Synthetic Demo';
        
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256;
        
        source = audioCtx.createMediaStreamSource(stream);
        source.connect(analyser);
        
        bufferLength = analyser.frequencyBinCount;
        dataArray = new Uint8Array(bufferLength);
        
        micActive = true;
        micBtn.innerHTML = 'Stop Microphone';
      } catch (err) {
        showToast('Microphone access denied. Try Synthetic Demo!', 'error');
      }
    }
  });
  
  // Synthetic Trigger
  synthBtn.addEventListener('click', () => {
    if (synthActive) {
      synthActive = false;
      synthBtn.textContent = 'Run Synthetic Demo';
      triggerBuzzer(false);
    } else {
      if (micActive) {
        micActive = false;
        micBtn.innerHTML = 'Start Microphone';
        if (source) source.disconnect();
      }
      synthActive = true;
      synthBtn.textContent = 'Stop Synthetic Demo';
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
  });
  
  drawWaves();
  window.addEventListener('resize', resize);
}

/* =========================================================================
   Wearable Kidney Function Monitor Tracker
   ========================================================================= */
function initKidneyTracker() {
  const chartCanvas = document.getElementById('egfr-chart-canvas');
  if (!chartCanvas) return;
  
  const ctx = chartCanvas.getContext('2d');
  
  // Form Controls
  const impedanceSlider = document.getElementById('egfr-impedance');
  const hrSlider = document.getElementById('egfr-hr');
  const tempSlider = document.getElementById('egfr-temp');
  
  const impLabel = document.getElementById('val-impedance');
  const hrLabel = document.getElementById('val-hr');
  const tempLabel = document.getElementById('val-temp');
  
  const outputNum = document.getElementById('egfr-output-num');
  const statusBadge = document.getElementById('egfr-status-badge');
  
  // Historical data
  const dataPoints = [88.5, 89.0, 89.2, 88.9, 89.4, 89.4];
  const timeLabels = ['10m ago', '8m ago', '6m ago', '4m ago', '2m ago', 'Now'];
  
  // Setup Chart.js
  const textColor = '#2d3748';
  const gridColor = 'rgba(0,0,0,0.05)';
  
  const myChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: timeLabels,
      datasets: [{
        label: 'eGFR Levels',
        data: dataPoints,
        borderColor: '#1890ff',
        backgroundColor: 'rgba(24, 144, 255, 0.1)',
        borderWidth: 3,
        pointBackgroundColor: '#00f0ff',
        pointHoverRadius: 6,
        tension: 0.3,
        fill: true
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: {
          grid: { color: gridColor },
          ticks: { color: textColor, font: { family: 'Outfit' } }
        },
        y: {
          min: 10,
          max: 130,
          grid: { color: gridColor },
          ticks: { color: textColor, font: { family: 'Outfit' } }
        }
      }
    }
  });
  
  // eGFR estimation formula
  function recalculate() {
    const imp = parseFloat(impedanceSlider.value);
    const hr = parseFloat(hrSlider.value);
    const temp = parseFloat(tempSlider.value);
    
    // Labels
    impLabel.textContent = imp;
    hrLabel.textContent = hr;
    tempLabel.textContent = temp.toFixed(1);
    
    // Mock eGFR biomedical regression
    // Standard baseline range: Impedance ~400, HR ~75. Creatinine ~1.0
    // Higher impedance = higher creatinine = lower eGFR
    const creatinine = (imp * 0.0016) + (hr * 0.004) - (temp - 36.5) * 0.08;
    let egfr = 175 * Math.pow(creatinine, -1.154);
    
    // Bounds check
    if (egfr > 120) egfr = 120;
    if (egfr < 10) egfr = 10;
    
    const finalValue = parseFloat(egfr.toFixed(1));
    outputNum.textContent = finalValue;
    
    // Badge status styling
    if (finalValue >= 90) {
      statusBadge.textContent = 'Normal';
      statusBadge.className = 'result-badge status-green';
    } else if (finalValue >= 60) {
      statusBadge.textContent = 'Mild Reduction';
      statusBadge.className = 'result-badge status-orange';
    } else {
      statusBadge.textContent = 'Kidney Risk Alert';
      statusBadge.className = 'result-badge status-red';
    }
    
    // Shift data and update chart labels
    dataPoints.shift();
    dataPoints.push(finalValue);
    myChart.update();
  }
  
  // Events
  [impedanceSlider, hrSlider, tempSlider].forEach(slider => {
    slider.addEventListener('input', recalculate);
  });
  
  // No theme toggle event listener since website is light-mode only
  
  recalculate();
}

/* =========================================================================
   Glassmorphic Resume Modal triggers
   ========================================================================= */
function initResumeModal() {
  const modal = document.getElementById('resume-modal');
  const openBtn = document.getElementById('resume-open-btn');
  const closeBtn = document.getElementById('resume-close-btn');
  
  if (!modal || !openBtn) return;
  
  openBtn.addEventListener('click', () => {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Lock background scrolling
  });
  
  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Unlock scrolling
  };
  
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  
  // Close on outer container backdrop click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });
  
  // Close on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

