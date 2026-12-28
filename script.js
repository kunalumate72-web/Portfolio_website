/* ============================================================
   SHANTANU UMATE — PORTFOLIO INTERACTIONS
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    /* ---------- 1. SCROLL PROGRESS ---------- */
    const progress = document.getElementById('scrollProgress');
    const backTop  = document.getElementById('backTop');

    const onScroll = () => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        const pct = h > 0 ? (window.scrollY / h) * 100 : 0;
        progress.style.width = pct + '%';

        backTop.classList.toggle('show', window.scrollY > 500);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    backTop.addEventListener('click', () =>
        window.scrollTo({ top: 0, behavior: 'smooth' })
    );

    /* ---------- 2. NAVBAR SCROLL STATE ---------- */
    const navbar = document.getElementById('navbar');

    const navOnScroll = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    };

    window.addEventListener('scroll', navOnScroll, { passive: true });
    navOnScroll();

    /* ---------- 3. MOBILE MENU ---------- */
    const sidemenu = document.getElementById('sidemenu');

    window.openmenu = () => sidemenu.classList.add('open');
    window.closemenu = () => sidemenu.classList.remove('open');

    document.querySelectorAll('#sidemenu a').forEach(link =>
        link.addEventListener('click', () => sidemenu.classList.remove('open'))
    );

    /* ---------- 4. ACTIVE NAV LINK ON SCROLL ---------- */
    const sections  = document.querySelectorAll('section[id]');
    const navLinks  = document.querySelectorAll('.nav-link');

    const spy = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(l => {
                    l.classList.toggle('active',
                        l.getAttribute('href') === '#' + id);
                });
            }
        });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(s => spy.observe(s));

    /* ---------- 5. REVEAL ON SCROLL ---------- */
    const revealEls = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('visible'), i * 90);
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealEls.forEach(el => revealObserver.observe(el));

    /* ---------- 6. COUNTER ANIMATION ---------- */
    const counters = document.querySelectorAll('.counter');

    const animateCount = el => {
        const target = +el.dataset.target;
        const duration = 1400;
        const start = performance.now();

        const tick = now => {
            const p = Math.min((now - start) / duration, 1);
            // easeOutExpo
            const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
            el.textContent = Math.round(eased * target);
            if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };

    const counterObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCount(entry.target);
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.6 });

    counters.forEach(c => counterObserver.observe(c));

    /* ---------- 7. SKILL BARS ---------- */
    const fills = document.querySelectorAll('.fill');

    const fillObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.width = entry.target.dataset.level + '%';
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.4 });

    fills.forEach(f => fillObserver.observe(f));

    /* ---------- 8. TYPING EFFECT ---------- */
    const typedEl = document.getElementById('typedText');
    const phrases = [
        'Frontend Web Developer',
        'UI / UX Designer',
        'Full Stack Learner',
        'App Developer'
    ];

    let pi = 0, ci = 0, deleting = false;

    const typeLoop = () => {
        const current = phrases[pi];

        if (!deleting) {
            typedEl.textContent = current.slice(0, ++ci);
            if (ci === current.length) {
                deleting = true;
                return setTimeout(typeLoop, 1600);
            }
            setTimeout(typeLoop, 75);
        } else {
            typedEl.textContent = current.slice(0, --ci);
            if (ci === 0) {
                deleting = false;
                pi = (pi + 1) % phrases.length;
                return setTimeout(typeLoop, 350);
            }
            setTimeout(typeLoop, 35);
        }
    };
    typeLoop();

    /* ---------- 9. TABS (ABOUT) ---------- */
    const tablinks    = document.getElementsByClassName('tab-links');
    const tabcontents = document.getElementsByClassName('tab-contents');

    window.opentab = (tabname, event) => {
        for (const t of tablinks) t.classList.remove('active-link');
        for (const c of tabcontents) c.classList.remove('active-tab');

        event.currentTarget.classList.add('active-link');
        document.getElementById(tabname).classList.add('active-tab');
    };

    /* ---------- 10. CURSOR GLOW (desktop) ---------- */
    const glow = document.getElementById('cursorGlow');
    let mx = 0, my = 0, gx = 0, gy = 0;

    if (window.matchMedia('(pointer: fine)').matches) {
        window.addEventListener('mousemove', e => {
            mx = e.clientX;
            my = e.clientY;
            glow.style.opacity = 1;
        });

        const loop = () => {
            gx += (mx - gx) * 0.12;
            gy += (my - gy) * 0.12;
            glow.style.transform = `translate(${gx}px, ${gy}px) translate(-50%,-50%)`;
            requestAnimationFrame(loop);
        };
        loop();
    }

    /* ---------- 11. 3D TILT ---------- */
    document.querySelectorAll('[data-tilt]').forEach(el => {
        el.addEventListener('mousemove', e => {
            if (window.innerWidth < 900) return;

            const r  = el.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width  - 0.5;
            const py = (e.clientY - r.top)  / r.height - 0.5;

            el.style.transform =
                `perspective(1000px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg) translateZ(8px)`;
        });

        el.addEventListener('mouseleave', () => {
            el.style.transform = 'perspective(1000px) rotateY(0) rotateX(0)';
        });
    });

    /* ---------- 12. MAGNETIC BUTTONS ---------- */
    document.querySelectorAll('.magnetic').forEach(btn => {
        btn.addEventListener('mousemove', e => {
            if (window.innerWidth < 900) return;
            const r = btn.getBoundingClientRect();
            const x = (e.clientX - r.left - r.width  / 2) * 0.25;
            const y = (e.clientY - r.top  - r.height / 2) * 0.35;
            btn.style.transform = `translate(${x}px, ${y}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });

    /* ---------- 13. CONTACT FORM ---------- */
    const scriptURL = 'https://script.google.com/macros/s/AKfycbxgGqbpIW0aYM7fMp1Aq-a_24CqG8UBXvzdfOPiezLtLqwDASnUZmS1rtFXVsTEVVE/exec';
    const form = document.forms['submit-to-google-sheet'];
    const statusEl = document.getElementById('formStatus');

    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault();

            const btn = form.querySelector('button[type="submit"]');
            const original = btn.innerHTML;

            btn.disabled = true;
            btn.innerHTML = '<span>Sending...</span><i class="fa-solid fa-spinner fa-spin"></i>';
            statusEl.textContent = '';
            statusEl.classList.remove('error');

            fetch(scriptURL, {
                method: 'POST',
                body: new FormData(form),
                mode: 'no-cors'
            })
            .then(() => {
                statusEl.textContent = '✓ Message sent successfully! I\'ll get back to you soon.';
                statusEl.classList.remove('error');
                form.reset();
            })
            .catch(err => {
                console.error('Error!', err.message);
                statusEl.textContent = '✕ Something went wrong. Please try again.';
                statusEl.classList.add('error');
            })
            .finally(() => {
                btn.disabled = false;
                btn.innerHTML = original;
            });
        });
    }

           /* ---------- 14. THEME TOGGLE ---------- */
    const themeToggle = document.getElementById('themeToggle');
    const root = document.documentElement;

    const applyTheme = (theme) => {
        root.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);

        if (themeToggle) {
            const icon = themeToggle.querySelector('i');
            icon.className = theme === 'light'
                ? 'fa-solid fa-sun'
                : 'fa-solid fa-moon';
        }
    };

    const savedTheme = localStorage.getItem('theme');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    applyTheme(savedTheme || (prefersLight ? 'light' : 'dark'));

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const current = root.getAttribute('data-theme');
            applyTheme(current === 'light' ? 'dark' : 'light');
        });
    }

    window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            applyTheme(e.matches ? 'light' : 'dark');
        }
    });
});