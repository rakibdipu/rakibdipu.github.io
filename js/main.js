/**
 * =============================================================================
 * MD. RAKIB HASSAN DIPU - PORTFOLIO CORE ENGINE & RENDERER
 * =============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  const data = window.portfolioData;
  if (!data) {
    console.error('Portfolio data not found.');
    return;
  }

  // 1. Initialize Components
  initHero(data);
  initTypingEffect(data.personal.titles);
  initStats(data.stats);
  initEducation(data.education);
  initSkills(data.skillCategories);
  initProjects(data.projects);
  initPublications(data.publications);
  initVolunteering(data.volunteering);
  initAwards(data.awards);
  initContact(data.personal, data.socials);
  initNavigation();
  initScrollAnimations();
  initThemeToggle();
  initContactForm(data.personal.email);

  const yr = document.getElementById('current-year');
  if (yr) yr.textContent = new Date().getFullYear();
});

/* ==========================================================================
   HERO SECTION RENDERER
   ========================================================================== */
function initHero(data) {
  const p = data.personal;
  const s = data.socials;

  const heroName = document.getElementById('hero-name');
  if (heroName) heroName.textContent = p.name;

  const heroTagline = document.getElementById('hero-tagline');
  if (heroTagline) heroTagline.textContent = p.tagline;

  const heroAvatar = document.getElementById('hero-avatar');
  if (heroAvatar && p.avatar) {
    heroAvatar.src = p.avatar;
    heroAvatar.alt = p.name;
  }

  const cvBtn = document.getElementById('btn-download-cv');
  if (cvBtn && p.resumeUrl) {
    cvBtn.href = p.resumeUrl;
  }

  // Social Links in Hero
  const heroSocials = document.getElementById('hero-socials');
  if (heroSocials) {
    heroSocials.innerHTML = `
      <a href="${s.github}" target="_blank" rel="noopener noreferrer" class="social-btn" title="GitHub">
        <i class="fa-brands fa-github"></i>
      </a>
      <a href="${s.linkedin}" target="_blank" rel="noopener noreferrer" class="social-btn" title="LinkedIn">
        <i class="fa-brands fa-linkedin-in"></i>
      </a>
      <a href="${s.codeforces}" target="_blank" rel="noopener noreferrer" class="social-btn" title="Codeforces">
        <i class="fa-solid fa-code"></i>
      </a>
      <a href="${s.email}" class="social-btn" title="Email">
        <i class="fa-solid fa-envelope"></i>
      </a>
      <a href="${s.whatsapp}" target="_blank" rel="noopener noreferrer" class="social-btn" title="WhatsApp">
        <i class="fa-brands fa-whatsapp"></i>
      </a>
    `;
  }

  // About Me text
  const aboutBio = document.getElementById('about-bio');
  if (aboutBio) {
    aboutBio.textContent = p.bio;
  }
}

/* ==========================================================================
   DYNAMIC TYPING EFFECT
   ========================================================================== */
function initTypingEffect(titles) {
  const typerElement = document.getElementById('role-typer');
  if (!typerElement || !titles || titles.length === 0) return;

  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typeSpeed = 80;
  const deleteSpeed = 40;
  const pauseTime = 1800;

  function type() {
    const currentTitle = titles[titleIndex];
    if (isDeleting) {
      typerElement.textContent = currentTitle.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typerElement.textContent = currentTitle.substring(0, charIndex + 1);
      charIndex++;
    }

    let nextSpeed = isDeleting ? deleteSpeed : typeSpeed;

    if (!isDeleting && charIndex === currentTitle.length) {
      nextSpeed = pauseTime;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      nextSpeed = 400;
    }

    setTimeout(type, nextSpeed);
  }

  type();
}

/* ==========================================================================
   STATS SECTION
   ========================================================================== */
function initStats(stats) {
  const container = document.getElementById('stats-container');
  if (!container || !stats) return;

  container.innerHTML = stats.map(stat => `
    <div class="stat-card glass-card reveal">
      <div class="stat-icon-wrapper">
        <i class="fa-solid fa-${stat.icon || 'chart-line'}"></i>
      </div>
      <div>
        <div class="stat-value">${stat.value}</div>
        <div class="stat-label">${stat.label}</div>
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   EDUCATION TIMELINE
   ========================================================================== */
function initEducation(education) {
  const container = document.getElementById('education-timeline');
  if (!container || !education) return;

  container.innerHTML = education.map(edu => `
    <div class="timeline-item ${edu.current ? 'current' : ''} reveal">
      <div class="timeline-dot"></div>
      <div class="education-card glass-card">
        <h4 class="edu-degree">${edu.degree}</h4>
        <div class="edu-institution">${edu.institution}</div>
        <div class="edu-meta">
          <span><i class="fa-regular fa-calendar"></i> ${edu.period}</span>
          ${edu.result ? `<span><i class="fa-solid fa-star"></i> ${edu.result}</span>` : ''}
          <span><i class="fa-solid fa-location-dot"></i> ${edu.location}</span>
        </div>
        <p class="edu-desc">${edu.description}</p>
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   SKILLS MATRIX
   ========================================================================== */
function initSkills(categories) {
  const container = document.getElementById('skills-container');
  if (!container || !categories) return;

  const iconMap = {
    cpu: 'fa-microchip',
    brain: 'fa-brain',
    terminal: 'fa-terminal',
    zap: 'fa-bolt',
    layers: 'fa-network-wired'
  };

  container.innerHTML = categories.map(cat => `
    <div class="skill-category-card glass-card reveal">
      <div class="skill-cat-header">
        <div class="skill-cat-icon">
          <i class="fa-solid ${iconMap[cat.icon] || 'fa-code'}"></i>
        </div>
        <h3 class="skill-cat-title">${cat.title}</h3>
      </div>
      <div class="skill-items">
        ${cat.skills.map(s => `
          <div class="skill-item">
            <div class="skill-item-info">
              <span>${s.name}</span>
              <span class="text-gradient">${s.level}%</span>
            </div>
            <div class="skill-bar-bg">
              <div class="skill-bar-fill" style="width: ${s.level}%;"></div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   PROJECTS SHOWCASE & FILTERING
   ========================================================================== */
let allProjects = [];
let currentCategory = 'all';
let searchKeyword = '';

function initProjects(projects) {
  allProjects = projects || [];
  renderProjects();

  // Category filter tabs
  const tabs = document.querySelectorAll('.filter-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentCategory = tab.getAttribute('data-category');
      renderProjects();
    });
  });

  // Search input
  const searchInput = document.getElementById('project-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchKeyword = e.target.value.toLowerCase().trim();
      renderProjects();
    });
  }
}

function renderProjects() {
  const container = document.getElementById('projects-grid');
  if (!container) return;

  const filtered = allProjects.filter(p => {
    const matchesCategory = currentCategory === 'all' || p.category === currentCategory;
    const matchesSearch = !searchKeyword ||
      p.title.toLowerCase().includes(searchKeyword) ||
      p.subtitle.toLowerCase().includes(searchKeyword) ||
      p.summary.toLowerCase().includes(searchKeyword) ||
      p.tags.some(t => t.toLowerCase().includes(searchKeyword));
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem;">
        <i class="fa-solid fa-magnifying-glass" style="font-size: 2.5rem; color: var(--text-dim); margin-bottom: 1rem;"></i>
        <h4 style="font-size: 1.25rem; margin-bottom: 0.5rem;">No matching projects found</h4>
        <p style="color: var(--text-muted);">Try adjusting your search terms or filter category.</p>
      </div>
    `;
    return;
  }

  const projectIconMap = {
    radio: 'fa-tower-broadcast',
    activity: 'fa-chart-line',
    video: 'fa-video',
    map: 'fa-route',
    'heart-pulse': 'fa-heart-pulse',
    'git-commit': 'fa-code-branch',
    box: 'fa-boxes-stacked',
    'message-square': 'fa-comments',
    wind: 'fa-wind',
    bot: 'fa-robot',
    'shield-alert': 'fa-shield-halved'
  };

  container.innerHTML = filtered.map(p => `
    <div class="project-card glass-card reveal">
      <div class="project-header">
        <div class="project-header-icon">
          <i class="fa-solid ${projectIconMap[p.icon] || 'fa-laptop-code'}"></i>
        </div>
        ${p.featured ? `<span class="featured-badge"><i class="fa-solid fa-star"></i> Featured</span>` : ''}
      </div>
      <div class="project-body">
        <h3 class="project-title">${p.title}</h3>
        <div class="project-subtitle">${p.subtitle}</div>
        <p class="project-desc">${p.summary}</p>
        <div class="project-tags">
          ${p.tags.slice(0, 4).map(t => `<span class="project-tag">${t}</span>`).join('')}
          ${p.tags.length > 4 ? `<span class="project-tag">+${p.tags.length - 4}</span>` : ''}
        </div>
        <div class="project-footer">
          <div class="project-links">
            ${p.github ? `<a href="${p.github}" target="_blank" rel="noopener noreferrer" class="project-link-btn" title="View Source Code"><i class="fa-brands fa-github"></i> Code</a>` : ''}
            ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener noreferrer" class="project-link-btn" title="Live Demo"><i class="fa-solid fa-arrow-up-right-from-square"></i> Demo</a>` : ''}
          </div>
          <button class="project-details-btn" onclick="openProjectModal('${p.id}')">
            Details <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   PROJECT MODAL
   ========================================================================== */
window.openProjectModal = function(projectId) {
  const project = allProjects.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById('project-modal');
  const modalContent = document.getElementById('modal-project-details');
  if (!modal || !modalContent) return;

  modalContent.innerHTML = `
    <div style="margin-bottom: 1.25rem;">
      <span class="section-tag" style="margin-bottom: 0.65rem;">${project.category.toUpperCase()} PROJECT</span>
      <h2 style="font-size: 1.65rem; font-weight: 800; margin-bottom: 0.35rem;">${project.title}</h2>
      <div style="color: var(--primary-light); font-weight: 600; font-size: 0.95rem; margin-bottom: 1.25rem;">
        ${project.subtitle}
      </div>
      
      <div style="background: rgba(0, 0, 0, 0.25); padding: 1.25rem; border-radius: var(--radius-sm); border: 1px solid var(--border-color); margin-bottom: 1.5rem;">
        <h4 style="font-size: 0.95rem; color: var(--text-main); margin-bottom: 0.5rem; text-transform: uppercase; letter-spacing: 0.5px;">Technical Overview</h4>
        <p style="color: var(--text-muted); line-height: 1.75; font-size: 0.92rem; white-space: pre-line;">${project.fullDescription || project.summary}</p>
      </div>

      ${project.highlights && project.highlights.length > 0 ? `
        <div style="margin-bottom: 1.5rem;">
          <h4 style="font-size: 0.95rem; margin-bottom: 0.75rem; color: var(--text-main);">Key Highlights & Capabilities</h4>
          <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.5rem;">
            ${project.highlights.map(h => `
              <li style="display: flex; align-items: flex-start; gap: 0.6rem; font-size: 0.9rem; color: var(--text-muted);">
                <i class="fa-solid fa-circle-check" style="color: var(--secondary); margin-top: 0.2rem;"></i>
                <span>${h}</span>
              </li>
            `).join('')}
          </ul>
        </div>
      ` : ''}

      <div style="margin-bottom: 1.75rem;">
        <h4 style="font-size: 0.95rem; margin-bottom: 0.65rem; color: var(--text-main);">Technologies & Tools Used</h4>
        <div class="project-tags">
          ${project.tags.map(t => `<span class="project-tag" style="font-size: 0.82rem; padding: 0.3rem 0.7rem;">${t}</span>`).join('')}
        </div>
      </div>

      <div style="display: flex; gap: 1rem; flex-wrap: wrap; padding-top: 1rem; border-top: 1px solid var(--border-color);">
        ${project.github ? `
          <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
            <i class="fa-brands fa-github"></i> View GitHub Repository
          </a>
        ` : ''}
        ${project.demo ? `
          <a href="${project.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
            <i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo
          </a>
        ` : ''}
      </div>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
};

window.closeProjectModal = function() {
  const modal = document.getElementById('project-modal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
};

// Close modal on escape key or clicking backdrop
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') window.closeProjectModal();
});

const modalOverlay = document.getElementById('project-modal');
if (modalOverlay) {
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) window.closeProjectModal();
  });
}

/* ==========================================================================
   RESEARCH & PUBLICATIONS
   ========================================================================== */
function initPublications(publications) {
  const container = document.getElementById('publications-container');
  if (!container || !publications) return;

  container.innerHTML = publications.map((pub, idx) => `
    <div class="publication-card glass-card reveal">
      <div class="pub-status-badge">
        <i class="fa-solid fa-scroll"></i> ${pub.status} (${pub.date})
      </div>
      <h3 class="pub-title">${pub.title}</h3>
      <div class="pub-venue"><i class="fa-solid fa-landmark"></i> ${pub.conference}</div>
      <div class="pub-authors"><i class="fa-solid fa-user-pen"></i> Authors: ${pub.authors}</div>
      <div class="pub-abstract">
        <strong>Abstract:</strong> ${pub.abstract}
      </div>
      <div class="pub-actions">
        <button class="btn btn-outline btn-sm" onclick="copyBibtex(${idx})">
          <i class="fa-solid fa-quote-right"></i> Copy BibTeX Citation
        </button>
      </div>
    </div>
  `).join('');
}

window.copyBibtex = function(index) {
  const pub = window.portfolioData.publications[index];
  if (!pub || !pub.bibtex) return;

  navigator.clipboard.writeText(pub.bibtex).then(() => {
    showToast('BibTeX citation copied to clipboard!');
  }).catch(err => {
    console.error('Failed to copy', err);
  });
};

/* ==========================================================================
   VOLUNTEERING & LEADERSHIP
   ========================================================================== */
function initVolunteering(volunteering) {
  const container = document.getElementById('volunteering-container');
  if (!container || !volunteering) return;

  container.innerHTML = volunteering.map(item => `
    <div class="volunteer-card glass-card reveal">
      <div class="volunteer-badge">${item.category}</div>
      <h3 class="volunteer-role">${item.role}</h3>
      <div class="volunteer-org">${item.organization}</div>
      <div class="volunteer-period"><i class="fa-regular fa-calendar"></i> ${item.period}</div>
      <p class="volunteer-desc">${item.description}</p>
      ${item.impact ? `
        <div class="volunteer-impact">
          <strong><i class="fa-solid fa-bullseye"></i> Key Impact:</strong> ${item.impact}
        </div>
      ` : ''}
    </div>
  `).join('');
}

/* ==========================================================================
   AWARDS & HONORS
   ========================================================================== */
function initAwards(awards) {
  const container = document.getElementById('awards-container');
  if (!container || !awards) return;

  container.innerHTML = awards.map(a => `
    <div class="award-card glass-card reveal">
      <div class="award-icon-box">
        <i class="fa-solid fa-trophy"></i>
      </div>
      <h4 class="award-title">${a.title}</h4>
      <div class="award-issuer">${a.issuer} &bull; ${a.date}</div>
      <p class="award-desc">${a.description}</p>
    </div>
  `).join('');
}

/* ==========================================================================
   CONTACT SECTION
   ========================================================================== */
function initContact(p, s) {
  const contactInfo = document.getElementById('contact-info-list');
  if (contactInfo) {
    contactInfo.innerHTML = `
      <div class="contact-card-item glass-card reveal">
        <div class="contact-icon-wrapper">
          <i class="fa-solid fa-envelope"></i>
        </div>
        <div>
          <div class="contact-item-title">Direct Email</div>
          <a href="${s.email}" class="contact-item-val">${p.email}</a>
        </div>
      </div>
      
      <div class="contact-card-item glass-card reveal">
        <div class="contact-icon-wrapper">
          <i class="fa-solid fa-phone"></i>
        </div>
        <div>
          <div class="contact-item-title">Phone & WhatsApp</div>
          <a href="${s.whatsapp}" target="_blank" rel="noopener noreferrer" class="contact-item-val">${p.phone}</a>
        </div>
      </div>

      <div class="contact-card-item glass-card reveal">
        <div class="contact-icon-wrapper">
          <i class="fa-solid fa-location-dot"></i>
        </div>
        <div>
          <div class="contact-item-title">Location</div>
          <div class="contact-item-val">${p.location}</div>
        </div>
      </div>

      <div class="contact-card-item glass-card reveal">
        <div class="contact-icon-wrapper">
          <i class="fa-solid fa-share-nodes"></i>
        </div>
        <div>
          <div class="contact-item-title">Connect on Networks</div>
          <div style="display: flex; gap: 0.65rem; margin-top: 0.45rem;">
            <a href="${s.github}" target="_blank" rel="noopener noreferrer" class="social-btn" title="GitHub"><i class="fa-brands fa-github"></i></a>
            <a href="${s.linkedin}" target="_blank" rel="noopener noreferrer" class="social-btn" title="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
            <a href="${s.codeforces}" target="_blank" rel="noopener noreferrer" class="social-btn" title="Codeforces"><i class="fa-solid fa-code"></i></a>
          </div>
        </div>
      </div>
    `;
  }
}

/* ==========================================================================
   CONTACT FORM & TOAST
   ========================================================================== */
function initContactForm(receiverEmail) {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const subject = document.getElementById('form-subject').value.trim();
    const message = document.getElementById('form-message').value.trim();

    if (!name || !email || !message) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    const mailtoUrl = `mailto:${receiverEmail}?subject=${encodeURIComponent(subject || 'Portfolio Inquiry from ' + name)}&body=${encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message)}`;
    window.location.href = mailtoUrl;

    showToast('Opening email client to send your message!');
    form.reset();
  });
}

function showToast(message) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color: var(--secondary);"></i> ${message}`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'toastSlideOut 0.3s forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* ==========================================================================
   NAVIGATION & ACTIVE LINK TRACKING
   ========================================================================== */
function initNavigation() {
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-xmark');
      }
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        const icon = mobileToggle.querySelector('i');
        if (icon) {
          icon.classList.add('fa-bars');
          icon.classList.remove('fa-xmark');
        }
      });
    });
  }

  // Active section tracking on scroll
  window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(sec => {
      const sectionHeight = sec.offsetHeight;
      const sectionTop = sec.offsetTop - 120;
      const sectionId = sec.getAttribute('id');
      const link = document.querySelector(`.nav-link[href*="${sectionId}"]`);

      if (link) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      }
    });
  });
}

/* ==========================================================================
   SCROLL REVEAL ANIMATIONS
   ========================================================================== */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ==========================================================================
   THEME TOGGLE
   ========================================================================== */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  const savedTheme = localStorage.getItem('rakib_portfolio_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  toggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('rakib_portfolio_theme', newTheme);
    updateThemeIcon(newTheme);
  });
}

function updateThemeIcon(theme) {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;
  const icon = toggleBtn.querySelector('i');
  if (icon) {
    if (theme === 'light') {
      icon.className = 'fa-solid fa-moon';
      toggleBtn.title = 'Switch to Dark Mode';
    } else {
      icon.className = 'fa-solid fa-sun';
      toggleBtn.title = 'Switch to Light Mode';
    }
  }
}
