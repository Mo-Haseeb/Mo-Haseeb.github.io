(() => {
  'use strict';

  /* Exact skills & proficiency ratings (out of 5) from Mohamed Haseeb's CV */
  const SKILLS = [
    { name: 'Linux & Bash Scripting', level: 5, category: 'automation', label: 'Cloud & Automation' },
    { name: 'OpenText Tools', level: 5, category: 'observability', label: 'Observability & APM' },
    { name: 'Zabbix', level: 5, category: 'observability', label: 'Observability & APM' },
    { name: 'Datadog', level: 5, category: 'observability', label: 'Observability & APM' },
    { name: 'Prometheus', level: 5, category: 'observability', label: 'Observability & APM' },
    { name: 'Network Monitoring NPM', level: 5, category: 'networking', label: 'Pipelines & Networking' },
    { name: 'BMC Helix Operations & AIOps', level: 5, category: 'observability', label: 'Observability & APM' },
    { name: 'SNMP', level: 5, category: 'networking', label: 'Pipelines & Networking' },
    { name: 'Riverbed APM', level: 4, category: 'observability', label: 'Observability & APM' },
    { name: 'Riverbed NetIM', level: 4, category: 'observability', label: 'Observability & APM' },
    { name: 'Cribl Edge & Stream', level: 4, category: 'networking', label: 'Pipelines & Networking' },
    { name: 'Grafana Products', level: 4, category: 'observability', label: 'Observability & APM' },
    { name: 'OSI Model', level: 4, category: 'networking', label: 'Pipelines & Networking' },
    { name: 'Networking Protocols', level: 4, category: 'networking', label: 'Pipelines & Networking' },
    { name: 'XML & JSON', level: 4, category: 'data', label: 'Databases & Formats' },
    { name: 'Splunk', level: 3, category: 'observability', label: 'Observability & APM' },
    { name: 'Dynatrace', level: 3, category: 'observability', label: 'Observability & APM' },
    { name: 'Oracle Enterprise Manager (OEM)', level: 3, category: 'observability', label: 'Observability & APM' },
    { name: 'GitHub', level: 3, category: 'automation', label: 'Cloud & Automation' },
    { name: 'CI/CD Pipeline', level: 3, category: 'automation', label: 'Cloud & Automation' },
    { name: 'PowerShell Scripting', level: 3, category: 'automation', label: 'Cloud & Automation' },
    { name: 'Ansible', level: 3, category: 'automation', label: 'Cloud & Automation' },
    { name: 'AWS Environment', level: 3, category: 'automation', label: 'Cloud & Automation' },
    { name: 'SD-WAN', level: 2, category: 'networking', label: 'Pipelines & Networking' },
    { name: 'Fortinet', level: 2, category: 'networking', label: 'Pipelines & Networking' },
    { name: 'Docker', level: 2, category: 'automation', label: 'Cloud & Automation' },
    { name: 'Oracle & SQL Databases', level: 2, category: 'data', label: 'Databases & Formats' },
    { name: 'GCP Environment', level: 2, category: 'automation', label: 'Cloud & Automation' },
    { name: 'Azure Environment', level: 2, category: 'automation', label: 'Cloud & Automation' },
    { name: 'VAS Applications', level: 2, category: 'networking', label: 'Pipelines & Networking' }
  ];

  /* Exact certifications & verified links extracted from Mohamed Haseeb's CV PDF */
  const CERTIFICATIONS = [
    {
      title: 'Level 2: Cribl Certified Observability Engineer (CCOE) Admin',
      issuer: 'Cribl',
      category: 'observability',
      url: 'https://ccoecertificates.cribl.io/0a1ce0c1-5e07-4514-9d3e-bbd9bf1150b9',
      cta: 'Verify Credential'
    },
    {
      title: 'Level 1: Cribl Certified Observability Engineer (CCOE) User',
      issuer: 'Cribl',
      category: 'observability',
      url: 'https://ccoecertificates.cribl.io/a5c99134-0cd0-4449-b551-40d1990011f9',
      cta: 'Verify Credential'
    },
    {
      title: 'Cisco Certified Network Associate (CCNA)',
      issuer: 'Cisco',
      category: 'networking',
      credentialId: 'Cisco ID: CSCO12928969',
      url: 'https://cp.certmetrics.com/cisco/en/public/verify/credential/424094169086HKZH',
      cta: 'Verify Credential'
    },
    {
      title: 'AWS Cloud Practitioner Essentials',
      issuer: 'AWS Training & Certification',
      category: 'cloud',
      url: 'https://www.credly.com/badges/1e8cebec-6b5b-49bd-b2b2-b0cbcb2f53ba/linked_in',
      cta: 'View Badge'
    },
    {
      title: 'Fundamentals of Management',
      issuer: 'UC Irvine · Coursera',
      category: 'management',
      url: 'https://www.coursera.org/account/accomplishments/verify/H5VS2QEHW6UU',
      cta: 'Verify Credential'
    },
    {
      title: 'Docker Training Course for the Absolute Beginner',
      issuer: 'KodeKloud',
      category: 'cloud',
      url: 'https://kodekloud.com/certificate-verification/2D0D4CEEADD3-2D0D418CDC57-2D0D415E52AB/',
      cta: 'Verify Credential'
    },
    {
      title: 'AppResponse Core Professional',
      issuer: 'Riverbed',
      category: 'observability'
    },
    {
      title: 'NetIM Core Professional',
      issuer: 'Riverbed',
      category: 'observability'
    },
    {
      title: 'Aternity Core Professional EUEM',
      issuer: 'Riverbed',
      category: 'observability'
    },
    {
      title: 'Oracle Enterprise Manager Cloud Control 13c: Install and Upgrade',
      issuer: 'Oracle University',
      category: 'observability'
    },
    {
      title: 'Oracle Enterprise Manager Cloud Control 13c: Administration',
      issuer: 'Oracle University',
      category: 'observability'
    },
    {
      title: 'IT Essentials: PC Hardware and Software',
      issuer: 'Cisco',
      category: 'networking'
    }
  ];

  const externalIcon = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"></path></svg>`;

  /* Theme Handling */
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('mh-theme');

  if (savedTheme === 'dark' || savedTheme === 'light') {
    root.setAttribute('data-theme', savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    root.setAttribute('data-theme', 'dark');
  }

  themeToggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('mh-theme', next);
  });

  /* Mobile Menu */
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  menuToggle?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  /* Print / Save PDF */
  document.getElementById('print-btn')?.addEventListener('click', () => {
    window.print();
  });

  /* Toast Helper */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  /* Copy Email */
  document.querySelectorAll('.copy-email-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-email');
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email}`);
      } catch {
        const helper = document.createElement('input');
        helper.value = email;
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        helper.remove();
        showToast(`Copied ${email}`);
      }
    });
  });

  /* Render Skills */
  const skillsGrid = document.getElementById('skills-grid');
  const skillsEmpty = document.getElementById('skills-empty');
  const skillSearch = document.getElementById('skill-search');
  const skillTabs = document.getElementById('skill-tabs');
  let activeSkillFilter = 'all';
  let searchQuery = '';

  function renderDots(level) {
    let html = '';
    for (let i = 1; i <= 5; i += 1) {
      html += `<span class="dot${i <= level ? ' is-filled' : ''}" aria-hidden="true"></span>`;
    }
    return `<div class="dots" role="img" aria-label="Proficiency ${level} out of 5">${html}</div>`;
  }

  function renderSkills() {
    if (!skillsGrid) return;
    const query = searchQuery.trim().toLowerCase();
    const filtered = SKILLS.filter((skill) => {
      const matchesCat = activeSkillFilter === 'all' || skill.category === activeSkillFilter;
      const matchesText = !query || skill.name.toLowerCase().includes(query) || skill.label.toLowerCase().includes(query);
      return matchesCat && matchesText;
    });

    if (filtered.length === 0) {
      skillsGrid.innerHTML = '';
      if (skillsEmpty) {
        const globalMatches = query
          ? SKILLS.filter((s) => s.name.toLowerCase().includes(query) || s.label.toLowerCase().includes(query)).length
          : 0;
        if (activeSkillFilter !== 'all' && globalMatches > 0) {
          skillsEmpty.innerHTML = `No matches in this category. <button type="button" id="reset-skill-filter" style="background:none;border:none;padding:0;color:var(--accent);font-weight:600;text-decoration:underline;cursor:pointer;">Show ${globalMatches} match${globalMatches === 1 ? '' : 'es'} across all skills</button>`;
          skillsEmpty.querySelector('#reset-skill-filter')?.addEventListener('click', () => {
            activeSkillFilter = 'all';
            skillTabs?.querySelectorAll('.tab-btn').forEach((b) => {
              const active = b.getAttribute('data-filter') === 'all';
              b.classList.toggle('is-active', active);
              b.setAttribute('aria-selected', String(active));
            });
            renderSkills();
          });
        } else {
          skillsEmpty.textContent = 'No skills match your search query.';
        }
        skillsEmpty.hidden = false;
      }
      return;
    }

    if (skillsEmpty) skillsEmpty.hidden = true;
    skillsGrid.innerHTML = filtered
      .map(
        (skill) => `
        <div class="skill-item">
          <div class="skill-info">
            <span class="skill-name">${skill.name}</span>
            <span class="skill-cat">${skill.label}</span>
          </div>
          ${renderDots(skill.level)}
        </div>`
      )
      .join('');
  }

  skillTabs?.addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    activeSkillFilter = btn.getAttribute('data-filter') || 'all';
    skillTabs.querySelectorAll('.tab-btn').forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderSkills();
  });

  skillSearch?.addEventListener('input', (e) => {
    searchQuery = e.target.value || '';
    renderSkills();
  });

  /* Render Certifications */
  const certsGrid = document.getElementById('certs-grid');
  const certTabs = document.getElementById('cert-tabs');
  let activeCertFilter = 'all';

  function renderCerts() {
    if (!certsGrid) return;
    const filtered = CERTIFICATIONS.filter((cert) => {
      if (activeCertFilter === 'all') return true;
      if (activeCertFilter === 'verified') return Boolean(cert.url);
      return cert.category === activeCertFilter;
    });

    certsGrid.innerHTML = filtered
      .map(
        (cert) => `
        <article class="cert-card">
          <div>
            <p class="cert-issuer">${cert.issuer}</p>
            <h3 class="cert-title">${cert.title}</h3>
            ${cert.credentialId ? `<p class="cert-id">${cert.credentialId}</p>` : ''}
          </div>
          <div class="cert-footer">
            ${
              cert.url
                ? `<a href="${cert.url}" target="_blank" rel="noopener noreferrer" class="verify-link"><span>${cert.cta}</span>${externalIcon}</a>`
                : `<span class="cert-status-text">Endorsed by ${cert.issuer}</span>`
            }
          </div>
        </article>`
      )
      .join('');
  }

  certTabs?.addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    activeCertFilter = btn.getAttribute('data-cert-filter') || 'all';
    certTabs.querySelectorAll('.tab-btn').forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderCerts();
  });

  /* Scrollspy Active Nav Link */
  const sections = document.querySelectorAll('main section[id], footer[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  if ('IntersectionObserver' in window) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navAnchors.forEach((a) => {
            a.classList.toggle('is-current', a.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => spyObserver.observe(sec));

    /* Subtle Reveal */
    const revealTargets = document.querySelectorAll('.org-group, .leadership-panel, .edu-item');
    revealTargets.forEach((el) => el.classList.add('reveal'));
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  /* Init */
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  renderSkills();
  renderCerts();
})();
