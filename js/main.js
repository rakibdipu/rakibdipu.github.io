/**
 * =============================================================================
 * MD. RAKIB HASSAN DIPU - CORE ENGINE & RENDERER (SHUVODIP EDITORIAL STYLE)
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
  initStats(data.stats);
  initEducation(data.education);
  initProjects(data.projects);
  initPublications(data.publications);
  initVolunteering(data.volunteering);
  initAwards(data.awards);
  initContact(data.personal, data.socials);
  initNavigation();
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
  const heroAvatar = document.getElementById('hero-avatar');
  if (heroAvatar && p.avatar) {
    heroAvatar.src = p.avatar;
    heroAvatar.alt = p.name;
  }

  const cvBtn = document.getElementById('btn-download-cv');
  if (cvBtn && p.resumeUrl) {
    cvBtn.href = p.resumeUrl;
  }
}

/* ==========================================================================
   STATS SECTION
   ========================================================================== */
function initStats(stats) {
  const container = document.getElementById('stats-container');
  if (!container || !stats) return;

  const iconMap = {
    code: 'fa-code',
    'book-open': 'fa-book-bookmark',
    users: 'fa-user-group',
    award: 'fa-award'
  };

  container.innerHTML = stats.map(stat => `
    <div class="stat-item">
      <div class="stat-icon">
        <i class="fa-solid ${iconMap[stat.icon] || 'fa-chart-line'}"></i>
      </div>
      <div>
        <div class="stat-num">${stat.value}</div>
        <div class="stat-title">${stat.label}</div>
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   EDUCATION JOURNEY
   ========================================================================== */
function initEducation(education) {
  const container = document.getElementById('education-timeline');
  if (!container || !education) return;

  container.innerHTML = education.map(edu => `
    <div class="timeline-card box-card">
      <div class="timeline-card-header">
        <div class="timeline-degree">${edu.degree}</div>
        <div class="timeline-period">${edu.period} ${edu.result ? `&bull; ${edu.result}` : ''}</div>
      </div>
      <div class="timeline-institution">${edu.institution} &bull; ${edu.location}</div>
      <div class="timeline-desc">${edu.description}</div>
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

  const tabs = document.querySelectorAll('.filter-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentCategory = tab.getAttribute('data-category');
      renderProjects();
    });
  });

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
      <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem; font-family: var(--font-mono); color: var(--text-dim);">
        <i class="fa-solid fa-magnifying-glass" style="font-size: 2rem; margin-bottom: 0.8rem; color: var(--accent-gold);"></i>
        <div>NO MATCHING PROJECTS FOUND</div>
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
    'shield-alert': 'fa-shield-halved',
    sparkles: 'fa-wand-magic-sparkles',
    'graduation-cap': 'fa-graduation-cap',
    brain: 'fa-brain'
  };

  container.innerHTML = filtered.map(p => `
    <div class="project-card box-card">
      <div class="project-header-top">
        <div class="project-icon-tag">
          <i class="fa-solid ${projectIconMap[p.icon] || 'fa-code'}"></i>
        </div>
        ${p.featured ? `<span class="project-featured-badge">★ FEATURED</span>` : ''}
      </div>
      <h3 class="project-title">${p.title}</h3>
      <div class="project-subtitle">${p.subtitle}</div>
      <p class="project-desc">${p.summary}</p>
      <div class="project-tags-list">
        ${p.tags.slice(0, 5).map(t => `<span class="project-tag-item">${t}</span>`).join('')}
      </div>
      <div class="project-card-footer">
        <div class="project-action-links">
          ${p.github ? `<a href="${p.github}" target="_blank" rel="noopener noreferrer" class="project-link-btn"><i class="fa-brands fa-github"></i> CODE</a>` : ''}
          ${p.demo ? (
            p.demo.includes('ieeexplore') 
              ? `<a href="${p.demo}" target="_blank" rel="noopener noreferrer" class="project-link-btn" style="color: var(--accent-gold);"><i class="fa-solid fa-scroll"></i> IEEE PAPER</a>`
              : `<a href="${p.demo}" target="_blank" rel="noopener noreferrer" class="project-link-btn"><i class="fa-solid fa-arrow-up-right-from-square"></i> DEMO</a>`
          ) : ''}
        </div>
        <button class="project-modal-trigger" onclick="openProjectModal('${p.id}')">
          DETAILS &rarr;
        </button>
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
      <span class="section-tag" style="margin-bottom: 0.5rem;">${project.category.toUpperCase()} PROJECT</span>
      <h2 style="font-family: var(--font-serif); font-size: 1.85rem; color: var(--text-serif); margin-bottom: 0.35rem;">${project.title}</h2>
      <div style="font-family: var(--font-mono); color: var(--accent-teal); font-size: 0.85rem; margin-bottom: 1.25rem;">
        ${project.subtitle}
      </div>
      
      <div style="background: var(--bg-subtle); padding: 1.25rem; border-radius: var(--radius-sm); border-left: 3px solid var(--accent-gold); margin-bottom: 1.5rem;">
        <h4 style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--accent-gold); margin-bottom: 0.5rem; text-transform: uppercase;">Technical Overview</h4>
        <p style="color: var(--text-muted); line-height: 1.75; font-size: 0.92rem; white-space: pre-line;">${project.fullDescription || project.summary}</p>
      </div>

      ${project.highlights && project.highlights.length > 0 ? `
        <div style="margin-bottom: 1.5rem;">
          <h4 style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--accent-teal); margin-bottom: 0.75rem; text-transform: uppercase;">Key Highlights</h4>
          <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.5rem;">
            ${project.highlights.map(h => `
              <li style="display: flex; align-items: flex-start; gap: 0.6rem; font-size: 0.9rem; color: var(--text-muted);">
                <span style="color: var(--accent-gold); font-family: var(--font-mono);">&gt;</span>
                <span>${h}</span>
              </li>
            `).join('')}
          </ul>
        </div>
      ` : ''}

      <div style="margin-bottom: 1.75rem;">
        <h4 style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--text-dim); margin-bottom: 0.65rem; text-transform: uppercase;">Tech Stack</h4>
        <div style="display: flex; flex-wrap: wrap; gap: 0.45rem;">
          ${project.tags.map(t => `<span class="tech-pill">${t}</span>`).join('')}
        </div>
      </div>

      <div style="display: flex; gap: 1rem; flex-wrap: wrap; padding-top: 1.25rem; border-top: 1px solid var(--border-color);">
        ${project.github ? `
          <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-dark-outline btn-sm">
            <i class="fa-brands fa-github"></i> GITHUB REPO
          </a>
        ` : ''}
        ${project.demo ? (
          project.demo.includes('ieeexplore')
            ? `
              <a href="${project.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">
                <i class="fa-solid fa-scroll"></i> READ ON IEEE XPLORE
              </a>
            `
            : `
              <a href="${project.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">
                <i class="fa-solid fa-arrow-up-right-from-square"></i> LIVE DEMO
              </a>
            `
        ) : ''}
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
    <div class="publication-card box-card">
      <div class="pub-meta-badge">
        <i class="fa-solid fa-scroll"></i> ${pub.status} &bull; ${pub.date}
      </div>
      <h3 class="pub-title">${pub.title}</h3>
      <div class="pub-venue">${pub.conference} &bull; ${pub.venue}</div>
      <div class="pub-abstract-box">
        <strong>Abstract:</strong> ${pub.abstract}
      </div>
      <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
        ${pub.url ? `
          <a href="${pub.url}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">
            <i class="fa-solid fa-arrow-up-right-from-square"></i> VIEW ON IEEE XPLORE
          </a>
        ` : ''}
        <button class="btn btn-dark-outline btn-sm" onclick="copyBibtex(${idx})">
          <i class="fa-solid fa-quote-right"></i> COPY BIBTEX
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
  });
};

/* ==========================================================================
   VOLUNTEERING & LEADERSHIP
   ========================================================================== */
function initVolunteering(volunteering) {
  const container = document.getElementById('volunteering-container');
  if (!container || !volunteering) return;

  container.innerHTML = volunteering.map(item => `
    <div class="volunteer-card box-card">
      <h3 class="volunteer-role">${item.role}</h3>
      <div class="volunteer-org">${item.organization}</div>
      <div class="volunteer-period">${item.period}</div>
      <p class="volunteer-desc">${item.description}</p>
      ${item.impact ? `
        <div class="volunteer-impact-tag">
          <strong>&gt; IMPACT:</strong> ${item.impact}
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
    <div class="award-card box-card">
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
      <div class="contact-box-item box-card">
        <div class="contact-icon"><i class="fa-solid fa-envelope"></i></div>
        <div>
          <div class="contact-label">EMAIL</div>
          <a href="${s.email}" class="contact-value">${p.email}</a>
        </div>
      </div>
      
      <div class="contact-box-item box-card">
        <div class="contact-icon"><i class="fa-solid fa-phone"></i></div>
        <div>
          <div class="contact-label">PHONE / WHATSAPP</div>
          <a href="${s.whatsapp}" target="_blank" rel="noopener noreferrer" class="contact-value">${p.phone}</a>
        </div>
      </div>

      <div class="contact-box-item box-card">
        <div class="contact-icon"><i class="fa-solid fa-location-dot"></i></div>
        <div>
          <div class="contact-label">LOCATION</div>
          <div class="contact-value">${p.location}</div>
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
      showToast('Please fill in all required fields.');
      return;
    }

    const mailtoUrl = `mailto:${receiverEmail}?subject=${encodeURIComponent(subject || 'Portfolio Contact from ' + name)}&body=${encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message)}`;
    window.location.href = mailtoUrl;

    showToast('Opening email client...');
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
  toast.innerHTML = `<i class="fa-solid fa-check" style="color: var(--accent-gold);"></i> ${message}`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3500);
}

/* ==========================================================================
   NAVIGATION & ACTIVE LINK TRACKING
   ========================================================================== */
function initNavigation() {
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-tab-link');
  const quickPills = document.querySelectorAll('.quick-nav-pill');
  const quickNavTrack = document.querySelector('.mobile-quick-nav-track');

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

  // Quick nav pills click handler
  quickPills.forEach(pill => {
    pill.addEventListener('click', () => {
      quickPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      pill.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    });
  });

  // ScrollSpy with auto-centering on mobile quick nav
  window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(sec => {
      const sectionHeight = sec.offsetHeight;
      const sectionTop = sec.offsetTop - 140;
      const sectionId = sec.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        // Desktop nav
        const link = document.querySelector(`.nav-tab-link[href*="${sectionId}"]`);
        if (link) {
          navLinks.forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }

        // Mobile Quick Nav
        const pill = document.querySelector(`.quick-nav-pill[data-target="${sectionId}"]`);
        if (pill && !pill.classList.contains('active')) {
          quickPills.forEach(p => p.classList.remove('active'));
          pill.classList.add('active');
          if (quickNavTrack) {
            pill.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
          }
        }
      }
    });
  }, { passive: true });
}

/* ==========================================================================
   THEME TOGGLE
   ========================================================================== */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  const savedTheme = localStorage.getItem('rakib_portfolio_theme') || 'dark';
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
