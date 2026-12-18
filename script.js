/* Zassala Mário — Portfólio · JS principal */
(function () {
    'use strict';
    document.documentElement.classList.add('js');

    const WHATSAPP_NUMBER = '244939894626';
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Ano atual ---------- */
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------- Header + voltar ao topo (um só listener, com rAF) ---------- */
    const header = document.getElementById('header');
    const backToTop = document.getElementById('back-to-top');
    let ticking = false;
    function onScroll() {
        const y = window.scrollY;
        header.classList.toggle('scrolled', y > 40);
        backToTop.classList.toggle('show', y > 600);
        ticking = false;
    }
    window.addEventListener('scroll', function () {
        if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();
    backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });

    /* ---------- Menu mobile acessível ---------- */
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    function setMenu(open) {
        navMenu.classList.toggle('open', open);
        navToggle.setAttribute('aria-expanded', String(open));
        navToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
        navToggle.querySelector('i').className = open ? 'fas fa-xmark' : 'fas fa-bars';
    }
    navToggle.addEventListener('click', function () {
        setMenu(!navMenu.classList.contains('open'));
    });
    navMenu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && navMenu.classList.contains('open')) {
            setMenu(false);
            navToggle.focus();
        }
    });
    window.addEventListener('resize', function () {
        if (window.innerWidth > 1024) setMenu(false);
    });

    /* ---------- Link ativo por secção visível ---------- */
    const navLinks = navMenu.querySelectorAll('.nav-link');
    const sectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                const id = '#' + entry.target.id;
                navLinks.forEach(function (link) {
                    link.classList.toggle('active', link.getAttribute('href') === id);
                });
            }
        });
    }, { rootMargin: '-40% 0px -55% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { sectionObserver.observe(s); });

    /* ---------- Contadores animados (hero) ---------- */
    const counters = document.querySelectorAll('[data-count]');
    if (counters.length && !prefersReducedMotion) {
        const countObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                countObserver.unobserve(el);
                const target = parseInt(el.dataset.count, 10);
                const duration = 900;
                const start = performance.now();
                function tick(now) {
                    const p = Math.min((now - start) / duration, 1);
                    el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
                    if (p < 1) requestAnimationFrame(tick);
                }
                requestAnimationFrame(tick);
            });
        }, { threshold: 0.4 });
        counters.forEach(function (el) { countObserver.observe(el); });
    }

    /* ---------- Revelar elementos ao fazer scroll ---------- */
    const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { revealObserver.observe(el); });

    /* ---------- Filtros de projetos ---------- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('#projects-grid .project-card');
    filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            filterBtns.forEach(function (b) {
                const active = b === btn;
                b.classList.toggle('active', active);
                b.setAttribute('aria-pressed', String(active));
            });
            const filter = btn.dataset.filter;
            projectCards.forEach(function (card) {
                const show = filter === 'todos' || card.dataset.category === filter;
                card.toggleAttribute('hidden', !show);
            });
        });
    });

    /* ---------- Legendas da galeria quando houver foto real ---------- */
    document.querySelectorAll('.gallery-item').forEach(function (item) {
        const img = item.querySelector('img');
        if (img) {
            const cap = document.createElement('span');
            cap.className = 'gallery-caption';
            cap.textContent = item.dataset.title || img.alt;
            item.appendChild(cap);
        }
    });

    /* ---------- Lightbox (projetos + galeria) ---------- */
    const lightbox = document.getElementById('lightbox');
    const lightboxMedia = document.getElementById('lightbox-media');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDesc = document.getElementById('lightbox-desc');
    const lightboxClose = lightbox.querySelector('.lightbox-close');
    let lastFocused = null;

    function openLightbox(trigger) {
        const img = trigger.querySelector('img');
        lightboxTitle.textContent = trigger.dataset.title || 'Projeto';
        lightboxDesc.textContent = trigger.dataset.desc || '';
        lightboxMedia.innerHTML = '';
        if (img) {
            const clone = document.createElement('img');
            clone.src = img.getAttribute('src');
            clone.alt = img.alt || trigger.dataset.title || '';
            lightboxMedia.appendChild(clone);
        } else {
            const glyph = document.createElement('div');
            glyph.className = 'placeholder-glyph';
            glyph.innerHTML = '<i class="fas fa-image" aria-hidden="true"></i><span>Screenshot / fotografia em breve</span>';
            lightboxMedia.appendChild(glyph);
        }
        lastFocused = trigger;
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
        lightboxClose.focus();
    }
    function closeLightbox() {
        lightbox.hidden = true;
        document.body.style.overflow = '';
        if (lastFocused) lastFocused.focus();
    }
    document.querySelectorAll('.project-media, .gallery-item').forEach(function (el) {
        el.addEventListener('click', function () { openLightbox(el); });
    });
    lightbox.querySelectorAll('[data-close-lightbox]').forEach(function (el) {
        el.addEventListener('click', closeLightbox);
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
    });

    /* ---------- Modais Privacidade / Termos ---------- */
    document.querySelectorAll('[data-open-dialog]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            const dlg = document.getElementById(btn.dataset.openDialog);
            if (dlg && typeof dlg.showModal === 'function') dlg.showModal();
        });
    });

    /* ---------- Formulário de contacto (entrega real via WhatsApp) ---------- */
    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');
    const fields = {
        name: document.getElementById('f-name'),
        email: document.getElementById('f-email'),
        subject: document.getElementById('f-subject'),
        message: document.getElementById('f-message'),
        privacy: document.getElementById('f-privacy')
    };

    function setError(field, errId, message) {
        const errEl = document.getElementById(errId);
        if (errEl) errEl.textContent = message || '';
        if (field.type === 'checkbox') {
            field.setAttribute('aria-invalid', message ? 'true' : 'false');
        } else {
            field.setAttribute('aria-invalid', message ? 'true' : 'false');
        }
        return !message;
    }

    function validateField(key) {
        const f = fields[key];
        const v = (f.value || '').trim();
        switch (key) {
            case 'name':
                return setError(f, 'err-name', v.length < 2 ? 'Indica o teu nome (pelo menos 2 caracteres).' : '');
            case 'email':
                return setError(f, 'err-email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Indica um email válido.');
            case 'subject':
                return setError(f, 'err-subject', v === '' ? 'Seleciona um assunto.' : '');
            case 'message':
                return setError(f, 'err-message', v.length < 10 ? 'Escreve uma mensagem com pelo menos 10 caracteres.' : '');
            case 'privacy':
                return setError(f, 'err-privacy', f.checked ? '' : 'É preciso autorizar para enviar.');
            default:
                return true;
        }
    }

    Object.keys(fields).forEach(function (key) {
        const f = fields[key];
        f.addEventListener('blur', function () { validateField(key); });
        f.addEventListener('input', function () {
            if (f.getAttribute('aria-invalid') === 'true') validateField(key);
        });
        f.addEventListener('change', function () {
            if (f.getAttribute('aria-invalid') === 'true') validateField(key);
        });
    });

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const order = ['name', 'email', 'subject', 'message', 'privacy'];
        let firstInvalid = null;
        order.forEach(function (key) {
            const ok = validateField(key);
            if (!ok && !firstInvalid) firstInvalid = fields[key];
        });
        if (firstInvalid) {
            feedback.textContent = '';
            firstInvalid.focus();
            return;
        }
        const lines = [
            'Olá Zassala, vi o teu portfólio.',
            '',
            'Nome: ' + fields.name.value.trim(),
            'Email: ' + fields.email.value.trim(),
            'Assunto: ' + fields.subject.value,
            '',
            fields.message.value.trim()
        ];
        const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
        window.open(url, '_blank', 'noopener');
        feedback.textContent = 'A abrir o WhatsApp com a tua mensagem pronta — toca em "enviar" lá para a concluir. Obrigado!';
        form.reset();
        order.forEach(function (key) { fields[key].removeAttribute('aria-invalid'); });
    });
})();
