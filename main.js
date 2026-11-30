const topBtn = document.getElementById('top-btn');
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');
const nav = document.querySelector('.nav');

window.addEventListener('scroll', function () {
    const y = window.scrollY;
    topBtn.classList.toggle('show', y > 500);
    nav.classList.toggle('scrolled', y > 10);
});

// Back to top: always scroll to the very top of the page, smoothly.
topBtn.addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    history.replaceState(null, '', location.pathname + location.search);
});

menuBtn.addEventListener('click', function () {
    const open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
});

navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
    });
});

document.getElementById('year').textContent = new Date().getFullYear();

// ---------- Light / dark toggle (initial theme is set by theme.js) ----------
(function themeToggle() {
    const root = document.documentElement;
    const btn = document.getElementById('theme-btn');
    const system = window.matchMedia('(prefers-color-scheme: dark)');

    function apply(theme) {
        root.setAttribute('data-theme', theme);
        btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
    apply(root.getAttribute('data-theme') || 'light');

    btn.addEventListener('click', function () {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        apply(next);
        try { localStorage.setItem('theme', next); } catch (e) {}
    });
    // No saved choice yet? Keep following the device setting if it changes.
    system.addEventListener('change', function (e) {
        let saved = null;
        try { saved = localStorage.getItem('theme'); } catch (err) {}
        if (!saved) apply(e.matches ? 'dark' : 'light');
    });
})();

// ---------- Contact details (encoded so scrapers can't read them from the HTML) ----------
(function contactReveal() {
    const CONTACT = {
        email: { value: 'cnlhbmFsYmVydG1hc3VuZ3NvbmdAZ21haWwuY29t', scheme: 'mailto:', icon: 'fas fa-envelope' },
        phone: { value: 'KzYzOTQ3NzkyODIzNg==', scheme: 'tel:', icon: 'fas fa-phone' },
    };
    function formatPhone(p) { return p.replace(/^\+63(\d{3})(\d{3})(\d{4})$/, '+63 $1 $2 $3'); }

    document.querySelectorAll('[data-contact]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            const item = CONTACT[btn.dataset.contact];
            if (!item) return;
            const value = atob(item.value);
            const link = document.createElement('a');
            link.className = btn.className;
            link.href = item.scheme + value;
            const icon = document.createElement('i');
            icon.className = item.icon;
            link.append(icon, ' ' + (btn.dataset.contact === 'phone' ? formatPhone(value) : value));
            btn.replaceWith(link);
            link.focus();
        });
    });
})();

// ---------- Scroll reveal + active nav link ----------
if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js');

    const revealTargets = document.querySelectorAll(
        '.section h2, .card, .case-main, .case-side, .flow, .skill-group, .approach > div, .promise li, .timeline li, .extra, .contact-inner'
    );
    const revealer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('in');
            revealer.unobserve(entry.target);
        });
    }, { rootMargin: '0px 0px -8% 0px' });
    revealTargets.forEach(function (el) {
        // Stagger siblings in the same grid/list slightly.
        const i = Array.prototype.indexOf.call(el.parentElement.children, el);
        el.style.transitionDelay = Math.min(i, 5) * 60 + 'ms';
        el.classList.add('reveal');
        revealer.observe(el);
    });

    const linkFor = {};
    navLinks.querySelectorAll('a[href^="#"]').forEach(function (a) { linkFor[a.getAttribute('href').slice(1)] = a; });
    const spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            // Clear first, so sections without a nav link (hero, skills) leave nothing highlighted.
            navLinks.querySelectorAll('a.active').forEach(function (a) { a.classList.remove('active'); });
            const link = linkFor[entry.target.id];
            if (link) link.classList.add('active');
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section').forEach(function (s) { spy.observe(s); });
}

// ---------- Projects (data lives in projects.js) ----------
(function renderProjects() {
    const grid = document.getElementById('project-grid');
    const filters = document.getElementById('project-filters');
    if (!grid || typeof PROJECTS === 'undefined') return;

    function escapeHtml(str) {
        return String(str).replace(/[&<>"']/g, function (ch) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
        });
    }

    function card(p) {
        const tags = p.tags.map(function (t) { return '<span>' + escapeHtml(t) + '</span>'; }).join('');
        const link = p.link
            ? '<a class="project-link" href="' + escapeHtml(p.link) + '" target="_blank" rel="noopener">' +
              escapeHtml(p.linkLabel || 'View project') + ' <i class="fas fa-arrow-up-right-from-square"></i></a>'
            : '<span class="project-link muted-link">Internal project</span>';
        return (
            '<article class="project' + (p.featured ? ' project-featured' : '') + '">' +
                '<div class="project-img"><img src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(p.title) + ' preview" loading="lazy"></div>' +
                '<div class="project-body">' +
                    '<p class="project-cat">' + (p.featured ? '<span class="badge">Featured</span> ' : '') + escapeHtml(p.category) + '</p>' +
                    '<h3>' + escapeHtml(p.title) + '</h3>' +
                    (p.client
                        ? '<p class="project-client"><i class="fas fa-building"></i> ' +
                          (p.clientUrl
                              ? '<a href="' + escapeHtml(p.clientUrl) + '" target="_blank" rel="noopener">' + escapeHtml(p.client) + '</a>'
                              : escapeHtml(p.client)) +
                          '</p>'
                        : '') +
                    '<p>' + escapeHtml(p.description) + '</p>' +
                    '<div class="tags">' + tags + '</div>' +
                    link +
                '</div>' +
            '</article>'
        );
    }

    function show(category) {
        const list = category === 'All' ? PROJECTS : PROJECTS.filter(function (p) { return p.category === category; });
        grid.innerHTML = list.map(card).join('');
        filters.querySelectorAll('button').forEach(function (b) {
            const active = b.dataset.cat === category;
            b.classList.toggle('active', active);
            b.setAttribute('aria-selected', active);
        });
    }

    const categories = ['All'].concat(
        PROJECTS.map(function (p) { return p.category; })
            .filter(function (c, i, arr) { return arr.indexOf(c) === i; })
    );
    // Only one category? Filter buttons add nothing, so hide them.
    if (categories.length <= 2) {
        filters.hidden = true;
        grid.innerHTML = PROJECTS.map(card).join('');
        return;
    }
    filters.innerHTML = categories.map(function (c) {
        const count = c === 'All' ? PROJECTS.length : PROJECTS.filter(function (p) { return p.category === c; }).length;
        return '<button type="button" role="tab" data-cat="' + escapeHtml(c) + '">' + escapeHtml(c) + ' <small>' + count + '</small></button>';
    }).join('');
    filters.addEventListener('click', function (e) {
        const btn = e.target.closest('button');
        if (btn) show(btn.dataset.cat);
    });

    show('All');
})();
