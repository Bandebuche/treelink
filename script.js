(() => {
  const PORTFOLIO_PROJECTS = [
    // 1. WordPress Websites (9)
    { id: 1, name: 'Digital Azadi', title: 'Digital Azadi LMS', url: 'https://www.digitalazadi.com/', category: 'WordPress', tags: ['WordPress', 'Custom LMS', 'PHP', 'SEO'] },
    { id: 2, name: 'Abbydraw Design Studio', title: 'Abbydraw Design Studio', url: 'https://abbydrawdesigns.com/', category: 'WordPress', tags: ['WordPress', 'Custom Theme', 'Branding'] },
    { id: 3, name: 'Examplad Media', title: 'Examplad Media PR', url: 'https://exampladmedia.com/', category: 'WordPress', tags: ['WordPress', 'Digital PR', 'SEO Architecture'] },
    { id: 4, name: 'Medilife Online Pharmacy', title: 'Medilife Pharmacy WooCommerce', url: 'https://medilifeonline.shop/', category: 'WordPress', tags: ['WordPress', 'WooCommerce', 'Payment Gateway', 'eCommerce'] },
    { id: 5, name: 'Minimum Code Culture', title: 'Minimum Code Culture', url: 'https://minimumcodeculture.com/', category: 'WordPress', tags: ['WordPress', 'Digital Agency', 'Custom Theme', 'SEO'] },
    { id: 6, name: 'Digitilize Construction', title: 'Digitilize Infrastructure SaaS', url: 'https://digitilizeconstruction.com/', category: 'WordPress', tags: ['WordPress', 'Enterprise Portal', 'Construction', 'SEO'] },
    { id: 7, name: 'Dan Marold Brand', title: 'Dan Marold Leadership Platform', url: 'https://danielrmarold.com/', category: 'WordPress', tags: ['WordPress', 'Executive Brand', 'Consulting'] },
    { id: 8, name: 'Kyoto Logic', title: 'Kyoto Logic — Software Studio', url: 'https://kyotologic.com/', category: 'WordPress', tags: ['WordPress', 'Software Studio', 'Custom Web', 'SEO'] },
    { id: 9, name: 'Udaanous', title: 'Udaanous Social Welfare Portal', url: 'https://udaaous.vercel.app/', category: 'WordPress', tags: ['WordPress', 'Social Welfare', 'NGO Portal', 'CSR'] },

    // 2. Chakravyuh Platform (1)
    { id: 10, name: 'Chakravyuh SaaS', title: 'Chakravyuh SaaS', url: 'https://chakravyuh.ai', category: 'Chakravyuh', tags: ['Chakravyuh', 'AI Agents', 'FastAPI', 'CRM Automation'] },

    // 3. Shopify & E-Commerce Stores (2)
    { id: 11, name: 'Hydra Audio Demo Store', title: 'Hydra Audio Store', url: 'https://www.hydraaudio.in', category: 'Shopify', tags: ['Shopify', 'Liquid', 'Stripe', 'Headless'] },
    { id: 12, name: 'Fruffles Thickshakes & Desserts', title: 'Fruffles Thickshakes & Desserts', url: 'https://fruffles.cc.cd/', category: 'Shopify', tags: ['E-Commerce', 'QSR Platform', 'Digital Menu', 'Online Ordering'] },

    // 4. SaaS Dashboards (9)
    { id: 13, name: 'Support Desk & Analytics', title: 'Support Desk • Query Tracker & Live Analytics', url: 'https://supports.cc.cd/', category: 'SaaS Dashboards', tags: ['Live Analytics', 'Query Tracker', '3D Ticket Preview', 'Google Sheets Sync'] },
    { id: 14, name: 'DA Support Admin Console', title: 'DA Support Ops & SLA Deck', url: 'https://digital-azadi-support.vercel.app/admin', category: 'SaaS Dashboards', tags: ['Admin Console', 'Kanban Queue', 'SLA Analytics', 'Real-Time Telemetry'] },
    { id: 15, name: 'Digital Azadi Support Desk', title: 'Digital Azadi Support Portal', url: 'https://digital-azadi-support.vercel.app/', category: 'SaaS Dashboards', tags: ['Support Portal', 'Ticket Dispatch', 'React', 'Operations OS'] },
    { id: 16, name: 'My Design Dashboard', title: 'My Design Dashboard', url: 'https://daily-taskudpates.lovable.app', category: 'SaaS Dashboards', tags: ['Analytics', 'React', 'TypeScript', 'Tailwind'] },
    { id: 17, name: 'PMB Product — Task OS', title: 'PMB Task OS Dashboard', url: 'https://daily-taskudpates.lovable.app', category: 'SaaS Dashboards', tags: ['KPI Tracking', 'Sprint Velocity', 'React', 'Tailwind'] },
    { id: 18, name: 'ICanServeU Portal', title: 'ICanServeU Operations Dashboard', url: 'https://task.icanserveu.com/', category: 'SaaS Dashboards', tags: ['Operations OS', 'Dashboards', 'React', 'REST API'] },
    { id: 19, name: 'Hospital Campaign Portal', title: 'Hospital Lead Funnel & Dashboard', url: 'https://journeytravel-egypt.com', category: 'SaaS Dashboards', tags: ['Lead Telemetry', 'Node.js', 'React', 'API'] },
    { id: 20, name: 'Interactive Resume', title: 'Interactive Resume & CV Dashboard', url: 'https://sbresume.lovable.app/', category: 'SaaS Dashboards', tags: ['Interactive Dashboard', 'React', 'PDF Export'] },
    { id: 21, name: 'Lovable Portfolio Showcase', title: 'Lovable Component Dashboard', url: 'https://sbportfoliosite.lovable.app', category: 'SaaS Dashboards', tags: ['Component Dashboard', 'Web Design'] },

    // 5. AI Web Apps & Agent Systems (11)
    { id: 22, name: 'Just Farm Dairy Hingoli', title: 'Just Farm Dairy Hingoli', url: 'https://justfarm.cc.cd/', category: 'AI Web Apps', tags: ['AI Web Apps', 'D2C Dairy App', 'Subscription', 'Delivery SaaS'] },
    { id: 23, name: 'Piush Bhandari Executive Showcase', title: 'Piush Bhandari — Senior Projects Leader', url: 'https://me.piushbhandari.cc.cd/', category: 'AI Web Apps', tags: ['Executive Portfolio', 'Chemical Engineering', 'Water Treatment', 'AI Agentic Developer'] },
    { id: 24, name: 'OSK Growth Studio', title: 'OSK Growth Studio (OGS)', url: 'https://www.oskgrowthstudio.com/', category: 'AI Web Apps', tags: ['Growth Agency', 'Performance Marketing', 'Paid Ads', 'Lead Gen'] },
    { id: 25, name: 'Dhane Master Webinar', title: 'Dhane Master M1 Masterclass', url: 'https://dhane-master-webinar.vercel.app/', category: 'AI Web Apps', tags: ['Education Tech', 'Webinar Funnel', 'High Conversion', 'AI Agentic Developer'] },
    { id: 26, name: 'VyaparPrarambh Webinar', title: 'VyaparPrarambh Webinar Funnel', url: 'https://test-landing-page-woad-one.vercel.app/', category: 'AI Web Apps', tags: ['Webinar Funnel', 'Landing Page', 'Conversion Rate', 'Vercel'] },
    { id: 27, name: 'ClassMate Cafe Portal', title: 'ClassMate Cafe Portal', url: 'https://classmate-cafe-portal.vercel.app/', category: 'AI Web Apps', tags: ['Interactive Portal', 'Tailwind CSS', 'Dining SaaS', 'UI/UX'] },
    { id: 28, name: 'Saoji Khaoji', title: 'Saoji Khaoji Food-Tech App', url: 'https://saojikhaojii.vercel.app/', category: 'AI Web Apps', tags: ['AI Agentic Developer', 'Interactive Web App', 'Vercel'] },
    { id: 29, name: 'Classmate Cafe', title: 'Classmate Cafe Web App', url: 'https://classmate-cafe-nagpur.vercel.app', category: 'AI Web Apps', tags: ['AI Agentic Developer', 'Web App', 'Framer Motion'] },
    { id: 30, name: 'Hr. Amin Ali Panjwani', title: 'Hr. Amin Ali Panjwani Portal', url: 'https://hr-amin-ali-panjwani.vercel.app/', category: 'AI Web Apps', tags: ['Web App', 'Automated Scheduling', 'AI Agentic Developer'] },
    { id: 31, name: 'Shorthand Class LMS', title: 'Shorthand Class LMS', url: 'https://sbportfoliosite.lovable.app', category: 'AI Web Apps', tags: ['AI Web Apps', 'EdTech LMS', 'Interactive Exams'] },
    { id: 32, name: 'GitHub Repositories', title: 'GitHub Open Source & AI Agents', url: 'https://github.com/Bandebuche', category: 'AI Web Apps', tags: ['AI Agents', 'Open Source', 'TypeScript'] },
  ];

  const CATEGORY_META = {
    'WordPress': {
      heading: 'WordPress Websites',
      badgeClass: 'cat-wp',
      iconSvg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>',
    },
    'Chakravyuh': {
      heading: 'Chakravyuh Platform',
      badgeClass: 'cat-chakra',
      iconSvg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"></path></svg>',
    },
    'Shopify': {
      heading: 'Shopify & E-Commerce Stores',
      badgeClass: 'cat-shopify',
      iconSvg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>',
    },
    'SaaS Dashboards': {
      heading: 'SaaS Dashboards',
      badgeClass: 'cat-saas',
      iconSvg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"></rect><rect width="7" height="5" x="14" y="3" rx="1"></rect><rect width="7" height="9" x="14" y="12" rx="1"></rect><rect width="7" height="5" x="3" y="16" rx="1"></rect></svg>',
    },
    'AI Web Apps': {
      heading: 'AI Web Apps & Agent Systems',
      badgeClass: 'cat-ai',
      iconSvg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"></path></svg>',
    },
  };

  const ARROW_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>';

  const cards = document.querySelectorAll('.card');
  const shareBtn = document.getElementById('share-btn');
  const toast = document.getElementById('toast');
  const feedEl = document.getElementById('projects-feed');
  const searchInput = document.getElementById('project-search');
  const clearSearchBtn = document.getElementById('clear-search');
  const filterBar = document.getElementById('filter-bar');
  const visibleCountText = document.getElementById('visible-count-text');

  let activeCategory = 'All';
  let searchQuery = '';
  let toastTimer = null;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('visible');
    }, 2400);
  };

  const formatDomain = (url) => {
    try {
      const parsed = new URL(url);
      return parsed.hostname.replace(/^www\./, '') + (parsed.pathname !== '/' ? parsed.pathname : '');
    } catch {
      return url.replace(/^https?:\/\//, '');
    }
  };

  const createProjectRow = (project) => {
    const meta = CATEGORY_META[project.category];
    const row = document.createElement('a');
    row.href = project.url;
    row.target = '_blank';
    row.rel = 'noopener noreferrer';
    row.className = 'project-row';
    row.setAttribute('aria-label', `${project.title} — ${formatDomain(project.url)}`);

    const left = document.createElement('div');
    left.className = 'project-row-left';

    const iconWrap = document.createElement('span');
    iconWrap.className = `project-cat-icon ${meta.badgeClass}`;
    iconWrap.setAttribute('aria-hidden', 'true');
    iconWrap.innerHTML = meta.iconSvg;

    const body = document.createElement('div');
    body.className = 'project-row-body';

    const title = document.createElement('div');
    title.className = 'project-row-title';
    title.textContent = project.title;

    const metaRow = document.createElement('div');
    metaRow.className = 'project-row-meta';
    const idxSpan = document.createElement('span');
    idxSpan.className = 'project-index';
    idxSpan.textContent = String(project.id).padStart(2, '0');
    const domainSpan = document.createElement('span');
    domainSpan.className = 'project-domain';
    domainSpan.textContent = `${project.name} • ${formatDomain(project.url)}`;
    metaRow.appendChild(idxSpan);
    metaRow.appendChild(domainSpan);

    const tagsRow = document.createElement('div');
    tagsRow.className = 'project-tags';
    project.tags.forEach((tagText) => {
      const tag = document.createElement('span');
      tag.className = 'project-tag';
      tag.textContent = tagText;
      tagsRow.appendChild(tag);
    });

    body.appendChild(title);
    body.appendChild(metaRow);
    body.appendChild(tagsRow);

    left.appendChild(iconWrap);
    left.appendChild(body);

    const arrow = document.createElement('span');
    arrow.className = 'circle-arrow inline';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.innerHTML = ARROW_SVG;

    row.appendChild(left);
    row.appendChild(arrow);
    return row;
  };

  const renderProjects = () => {
    if (!feedEl) return;
    const query = searchQuery.trim().toLowerCase();

    const filtered = PORTFOLIO_PROJECTS.filter((project) => {
      const matchesCat = activeCategory === 'All' || project.category === activeCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      const haystack = `${project.name} ${project.title} ${project.url} ${project.category} ${project.tags.join(' ')}`.toLowerCase();
      return haystack.includes(query);
    });

    if (visibleCountText) {
      visibleCountText.textContent = `${filtered.length} Live`;
    }

    feedEl.replaceChildren();

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      const msg = document.createElement('div');
      msg.textContent = 'No matching projects found for this filter.';
      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'reset-btn';
      resetBtn.textContent = 'Show All 32 Projects';
      resetBtn.addEventListener('click', () => {
        activeCategory = 'All';
        searchQuery = '';
        if (searchInput) searchInput.value = '';
        if (clearSearchBtn) clearSearchBtn.hidden = true;
        updateActiveChips();
        renderProjects();
      });
      empty.appendChild(msg);
      empty.appendChild(resetBtn);
      feedEl.appendChild(empty);
      return;
    }

    const categoriesToShow = activeCategory === 'All'
      ? Object.keys(CATEGORY_META)
      : [activeCategory];

    categoriesToShow.forEach((cat) => {
      const items = filtered.filter((item) => item.category === cat);
      if (items.length === 0) return;

      const group = document.createElement('div');
      group.className = 'category-group';

      const header = document.createElement('div');
      header.className = 'category-group-header';

      const heading = document.createElement('div');
      heading.className = 'category-group-title';
      heading.textContent = CATEGORY_META[cat].heading;

      const count = document.createElement('span');
      count.className = 'category-group-count';
      count.textContent = `${items.length}`;

      header.appendChild(heading);
      header.appendChild(count);
      group.appendChild(header);

      items.forEach((project) => {
        group.appendChild(createProjectRow(project));
      });

      feedEl.appendChild(group);
    });
  };

  const updateActiveChips = () => {
    if (!filterBar) return;
    filterBar.querySelectorAll('.filter-tab').forEach((tab) => {
      const isActive = tab.dataset.category === activeCategory;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
  };

  if (filterBar) {
    filterBar.addEventListener('click', (event) => {
      const tab = event.target.closest('.filter-tab');
      if (!tab) return;
      activeCategory = tab.dataset.category || 'All';
      updateActiveChips();
      renderProjects();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      searchQuery = event.target.value || '';
      if (clearSearchBtn) {
        clearSearchBtn.hidden = searchQuery.length === 0;
      }
      renderProjects();
    });
  }

  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener('click', () => {
      searchQuery = '';
      searchInput.value = '';
      clearSearchBtn.hidden = true;
      searchInput.focus();
      renderProjects();
    });
  }

  renderProjects();

  // Subtle pointer spotlight on top bento cards (fine pointers only)
  if (window.matchMedia('(pointer: fine)').matches) {
    cards.forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', `${x.toFixed(1)}%`);
        card.style.setProperty('--my', `${y.toFixed(1)}%`);
      });
    });
  }

  // Share / copy profile link
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const shareData = {
        title: 'Sachin Bandebuche | AI Software Developer',
        text: 'Check out Sachin Bandebuche — AI Software, WordPress & Shopify Developer.',
        url: window.location.href,
      };

      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }

      try {
        await navigator.clipboard.writeText(window.location.href);
        showToast('Link copied to clipboard!');
      } catch {
        showToast('Share URL: ' + window.location.href);
      }
    });
  }
})();
