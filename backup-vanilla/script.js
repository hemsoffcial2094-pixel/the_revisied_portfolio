/**
 * ==========================================================================
 * HEMALAH SELVARAJ - PORTFOLIO INTERACTION ENGINE (V2)
 * Vanilla JS logic for 3D canvas particles, scroll reveals, active nav states,
 * interactive 3D card tilt, cursor glow, project filtering, contact form
 * validation, and back-to-top navigation. Respects reduced-motion preferences.
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       0. REDUCED MOTION PREFERENCE
       ========================================================================== */
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const prefersReducedMotion = () => motionQuery.matches;

    /* ==========================================================================
       1. ANTI-GRAVITY CURSOR GLOW LIGHT
       ========================================================================== */
    const cursorGlow = document.getElementById('cursor-glow');
    if (cursorGlow) {
        let mouseX = 0;
        let mouseY = 0;
        let glowX = 0;
        let glowY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        const updateGlowPosition = () => {
            if (!prefersReducedMotion()) {
                const lerpFactor = 0.1;
                glowX += (mouseX - glowX) * lerpFactor;
                glowY += (mouseY - glowY) * lerpFactor;
                cursorGlow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;
            }
            requestAnimationFrame(updateGlowPosition);
        };
        updateGlowPosition();
    }

    /* ==========================================================================
       2. ZERO-GRAVITY ASCENDING PARTICLE NETWORK (HERO BACKDROP)
       ========================================================================== */
    const canvas = document.getElementById('hero-particles');
    if (canvas && !prefersReducedMotion()) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let clickSparks = [];
        let animationFrameId;

        const particleCount = window.innerWidth < 768 ? 20 : 50;
        const connectionDistance = 140;

        const resizeCanvas = () => {
            canvas.width = canvas.parentElement.offsetWidth;
            canvas.height = canvas.parentElement.offsetHeight;
        };

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        class AntiGravityParticle {
            constructor() {
                this.reset();
                this.y = Math.random() * canvas.height;
            }

            reset() {
                this.x = Math.random() * canvas.width;
                this.y = canvas.height + 20;
                this.radius = Math.random() * 2.5 + 1;
                this.vy = -(Math.random() * 0.4 + 0.15);
                this.vx = (Math.random() - 0.5) * 0.2;
                this.alpha = Math.random() * 0.4 + 0.15;
            }

            update() {
                this.y += this.vy;
                this.x += this.vx;
                if (this.y < -20) {
                    this.reset();
                }
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 46, 46, ${this.alpha})`;
                ctx.shadowBlur = 8;
                ctx.shadowColor = 'rgba(255, 46, 46, 0.4)';
                ctx.fill();
                ctx.shadowBlur = 0;
            }
        }

        class CyberSpark {
            constructor(x, y) {
                this.x = x;
                this.y = y;
                this.radius = Math.random() * 2 + 0.5;
                const angle = Math.random() * Math.PI * 2;
                const speed = Math.random() * 2 + 1;
                this.vx = Math.cos(angle) * speed;
                this.vy = Math.sin(angle) * speed - 0.5;
                this.alpha = 1.0;
                this.decay = Math.random() * 0.02 + 0.015;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;
                this.alpha -= this.decay;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 46, 46, ${this.alpha})`;
                ctx.shadowBlur = 10;
                ctx.shadowColor = 'rgba(255, 46, 46, 0.8)';
                ctx.fill();
                ctx.shadowBlur = 0;
            }
        }

        const initParticles = () => {
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push(new AntiGravityParticle());
            }
        };
        initParticles();

        if (!('ontouchstart' in window)) {
            canvas.parentElement.addEventListener('click', (e) => {
                const rect = canvas.getBoundingClientRect();
                const clickX = e.clientX - rect.left;
                const clickY = e.clientY - rect.top;
                for (let i = 0; i < 15; i++) {
                    clickSparks.push(new CyberSpark(clickX, clickY));
                }
            });
        }

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach(p => {
                p.update();
                p.draw();
            });

            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < connectionDistance) {
                        const alpha = (1 - (dist / connectionDistance)) * 0.07;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(255, 46, 46, ${alpha})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
            }

            for (let i = clickSparks.length - 1; i >= 0; i--) {
                const spark = clickSparks[i];
                spark.update();
                spark.draw();

                if (spark.alpha <= 0) {
                    clickSparks.splice(i, 1);
                }
            }

            animationFrameId = requestAnimationFrame(animate);
        };
        animate();
    }

    /* ==========================================================================
       3. INTERACTIVE 3D CARD TILT EFFECT (DESKTOP, MOTION ALLOWED)
       ========================================================================== */
    const interactiveCards = document.querySelectorAll('.skill-card, .project-card');

    if (window.innerWidth > 900 && !prefersReducedMotion()) {
        interactiveCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const percentX = (x / rect.width) - 0.5;
                const percentY = (y / rect.height) - 0.5;

                const maxRotation = 10;
                const rotateY = percentX * maxRotation;
                const rotateX = -percentY * maxRotation;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-12px) scale(1.03)`;
                card.style.borderColor = 'rgba(255, 46, 46, 0.4)';
                card.style.boxShadow = `0 25px 50px -15px rgba(0,0,0,0.85), 0 0 30px rgba(255, 46, 46, 0.22)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
                card.style.borderColor = '';
                card.style.boxShadow = '';
            });
        });
    }

    /* ==========================================================================
       4. SCROLL REVEAL OBSERVER
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal');

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
        revealElements.forEach(el => el.classList.add('active'));
    } else {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

        revealElements.forEach(el => revealObserver.observe(el));
    }

    /* ==========================================================================
       5. NAVBAR SCROLL STATE & ACTIVE LINK TRACKER
       ========================================================================== */
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-menu .nav-link');

    // Sections that actually appear in the nav, in document order.
    const navSectionEls = [...navLinks]
        .map(link => {
            const id = (link.getAttribute('href') || '').replace('#', '');
            return document.getElementById(id);
        })
        .filter(Boolean);

    const handleScroll = () => {
        if (navbar) {
            navbar.classList.toggle('navbar-scrolled', window.scrollY > 50);
        }

        const probe = window.scrollY + 160; // point just under the navbar

        // Find the last nav section whose top the probe has passed. This keeps a
        // nav item lit even while scrolling through sections that have no link
        // (case studies, github, certifications, learning, beyond, resume).
        let currentLink = null;
        navSectionEls.forEach(sec => {
            if (probe >= sec.offsetTop) {
                const id = sec.getAttribute('id');
                currentLink = document.querySelector(`.nav-menu .nav-link[href="#${id}"]`) || currentLink;
            }
        });
        // Before the first nav section, default to Home.
        if (!currentLink) {
            currentLink = document.querySelector('.nav-menu .nav-link[href="#home"]');
        }

        navLinks.forEach(link => {
            const isCurrent = link === currentLink;
            link.classList.toggle('active', isCurrent);
            if (isCurrent) {
                link.setAttribute('aria-current', 'true');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    /* ==========================================================================
       6. MOBILE DRAWER TOGGLE (HAMBURGER TOGGLER)
       ========================================================================== */
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navMenuLinks = document.querySelectorAll('.nav-menu a');

    const setMenuState = (open) => {
        if (!mobileToggle || !navMenu) return;
        mobileToggle.classList.toggle('open', open);
        navMenu.classList.toggle('open', open);
        mobileToggle.setAttribute('aria-expanded', String(open));
        document.body.classList.toggle('overflow-hidden', open);
    };

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            setMenuState(!navMenu.classList.contains('open'));
        });

        navMenuLinks.forEach(link => {
            link.addEventListener('click', () => setMenuState(false));
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('open')) {
                setMenuState(false);
                mobileToggle.focus();
            }
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) setMenuState(false);
        });
    }

    /* ==========================================================================
       7. PROJECT FILTERING
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('#projects-grid .project-card');
    const filterStatus = document.getElementById('filter-status');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;

            filterButtons.forEach(btn => {
                const isActive = btn === button;
                btn.classList.toggle('active', isActive);
                btn.setAttribute('aria-pressed', String(isActive));
            });

            let visible = 0;
            projectCards.forEach(card => {
                const show = filter === 'all' || card.dataset.category === filter;
                card.hidden = !show;
                if (show) visible++;
            });

            if (filterStatus) {
                filterStatus.textContent = `Showing ${visible} project${visible === 1 ? '' : 's'}${filter === 'all' ? '' : ` in ${button.textContent.trim()}`}.`;
            }
        });
    });

    /* ==========================================================================
       8. CONTACT FORM — VALIDATION + HONEST EMAIL HANDOFF
       No backend is configured: on valid submit we open the visitor's email
       app with a pre-filled message. Nothing is silently "sent".
       ========================================================================== */
    const contactForm = document.getElementById('portfolio-contact-form');
    const formStatus = document.getElementById('form-status');
    const CONTACT_EMAIL = 'Hemalah.biz1202@gmail.com';

    const validators = {
        name: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).'),
        email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.'),
        subject: (v) => (v.trim().length >= 2 ? '' : 'Please add a short subject.'),
        message: (v) => (v.trim().length >= 10 ? '' : 'Please write a message of at least 10 characters.')
    };

    const validateField = (field) => {
        const validator = validators[field.name];
        if (!validator) return true;
        const error = validator(field.value);
        const errorEl = document.getElementById(`${field.name}-error`);
        field.setAttribute('aria-invalid', error ? 'true' : 'false');
        if (errorEl) errorEl.textContent = error;
        return !error;
    };

    if (contactForm) {
        const fields = ['name', 'email', 'subject', 'message'].map(n => contactForm.elements[n]);

        fields.forEach(field => {
            field.addEventListener('blur', () => validateField(field));
            field.addEventListener('input', () => {
                if (field.getAttribute('aria-invalid') === 'true') validateField(field);
            });
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const results = fields.map(validateField);
            const allValid = results.every(Boolean);

            if (!allValid) {
                formStatus.className = 'form-status error';
                formStatus.textContent = '> TRANSMISSION_BLOCKED: Please fix the highlighted fields.';
                const firstInvalid = fields.find(f => f.getAttribute('aria-invalid') === 'true');
                if (firstInvalid) firstInvalid.focus();
                return;
            }

            const name = contactForm.elements.name.value.trim();
            const email = contactForm.elements.email.value.trim();
            const subject = contactForm.elements.subject.value.trim();
            const message = contactForm.elements.message.value.trim();

            const body = [
                `Name: ${name}`,
                `Email: ${email}`,
                '',
                message
            ].join('\n');

            const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

            formStatus.className = 'form-status success';
            formStatus.innerHTML = `> DRAFT_READY: Opening your email app to send this message to ${CONTACT_EMAIL}. Nothing is sent automatically — <a href="${mailtoHref}">click here if it didn't open</a>.`;

            window.location.href = mailtoHref;
            contactForm.reset();
            fields.forEach(f => f.removeAttribute('aria-invalid'));
        });
    }

    /* ==========================================================================
       9. BACK TO TOP + FOOTER YEAR
       ========================================================================== */
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
            const logo = document.querySelector('.navbar .logo');
            if (logo) logo.focus({ preventScroll: true });
        });
    }

    const footerYear = document.getElementById('footer-year');
    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }
});

/* ==========================================================================
   CINEMATIC VIDEO STAGE (V3)
   A fixed WebGL canvas renders the supplied clips as a corridor of
   video-textured planes. Scroll position drives the camera: scrolling down
   zooms forward into the next clip, scrolling up reverses it. Falls back to
   static poster crossfade when WebGL is unavailable or reduced-motion is set.
   All clips are muted + looping; only planes near the camera are loaded and
   played (progressive), and the render loop idles when nothing changes.
   ========================================================================== */
(function cinematicStage() {
    'use strict';

    var media = window.PORTFOLIO_MEDIA || [];
    if (!media.length) return;

    var body = document.body;
    var canvas = document.getElementById('cine-canvas');
    var fallbackEl = document.getElementById('cine-fallback');
    var progressBar = document.getElementById('scroll-progress-bar');
    var muteBtn = document.getElementById('cine-mute');
    var pauseBtn = document.getElementById('cine-pause');
    var reduceQ = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Resolve manifest entries to DOM sections (ignore any with no element).
    var items = [];
    for (var i = 0; i < media.length; i++) {
        var secEl = document.getElementById(media[i].section);
        if (secEl) items.push({ id: media[i].section, video: media[i].video, poster: media[i].poster, el: secEl });
    }
    if (!items.length) return;

    function scrollY() { return window.pageYOffset || document.documentElement.scrollTop || 0; }

    function updateProgress() {
        var doc = document.documentElement;
        var max = doc.scrollHeight - window.innerHeight;
        var p = max > 0 ? scrollY() / max : 0;
        p = Math.min(1, Math.max(0, p));
        if (progressBar) progressBar.style.transform = 'scaleX(' + p + ')';
    }

    // Continuous section focus: pinned to a section through most of its height,
    // ramping to the next only within a band just before the next section.
    function computeFocus() {
        var probe = scrollY() + window.innerHeight * 0.35;
        var idx = 0;
        for (var i = 0; i < items.length; i++) { if (items[i].el.offsetTop <= probe) idx = i; }
        var frac = 0;
        var next = items[idx + 1];
        if (next) {
            var band = window.innerHeight * 0.8;
            frac = (probe - (next.el.offsetTop - band)) / band;
            frac = Math.min(1, Math.max(0, frac));
        }
        return idx + frac;
    }

    body.classList.add('cine-on');

    var hasTHREE = (typeof window.THREE !== 'undefined');
    var supportsWebGL = (function () {
        try { var c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl'))); }
        catch (e) { return false; }
    })();
    var reduced = reduceQ.matches;

    if (!hasTHREE || !supportsWebGL || reduced) {
        initFallback();
    } else {
        try { initWebGL(); }
        catch (err) {
            console.warn('Cinematic stage unavailable, using poster fallback:', err);
            body.classList.remove('cine-anim');
            initFallback();
        }
    }

    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();

    /* ---------------- FALLBACK: static poster crossfade ---------------- */
    function initFallback() {
        body.classList.add('cine-static');
        if (!fallbackEl) return;
        var layers = items.map(function (it) {
            var d = document.createElement('div');
            d.className = 'cine-fallback-layer';
            d.style.backgroundImage = 'url("' + it.poster + '")';
            fallbackEl.appendChild(d);
            return d;
        });
        var cur = -1;
        function pick() {
            var idx = 0;
            var probe = scrollY() + window.innerHeight * 0.4;
            for (var i = 0; i < items.length; i++) { if (items[i].el.offsetTop <= probe) idx = i; }
            if (idx !== cur) {
                cur = idx;
                for (var j = 0; j < layers.length; j++) layers[j].classList.toggle('active', j === cur);
            }
        }
        window.addEventListener('scroll', pick, { passive: true });
        pick();
    }

    /* ---------------- WEBGL: scroll-controlled 3D zoom corridor ---------------- */
    function initWebGL() {
        body.classList.add('cine-anim');

        var FOC = 10;               // distance at which a plane fills the view
        var SPACING = FOC * 0.8;    // depth gap between consecutive planes
        var FOV = 45;
        var PLANE_ASPECT = 16 / 9;  // all clips are 1920x1080

        var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
        renderer.setClearColor(0x000000, 0);
        if (THREE.sRGBEncoding) renderer.outputEncoding = THREE.sRGBEncoding;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2));

        var scene = new THREE.Scene();
        var camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 600);
        camera.position.set(0, 0, FOC);

        var texLoader = new THREE.TextureLoader();
        var planes = [];
        var planeW = 1, planeH = 1;

        // Hidden-but-rendered holder so lazily-created videos reliably decode
        // off-screen (detached / display:none videos often won't produce frames).
        var videoHolder = document.createElement('div');
        videoHolder.setAttribute('aria-hidden', 'true');
        videoHolder.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;pointer-events:none;overflow:hidden;z-index:-1;';
        document.body.appendChild(videoHolder);

        function sizePlanes() {
            var w = window.innerWidth, h = window.innerHeight;
            renderer.setSize(w, h, false);
            camera.aspect = w / h; camera.updateProjectionMatrix();
            var vH = 2 * FOC * Math.tan((FOV * Math.PI / 180) / 2);
            var vW = vH * camera.aspect;
            planeH = Math.max(vH, vW / PLANE_ASPECT) * 1.08;
            planeW = planeH * PLANE_ASPECT;
            for (var k = 0; k < planes.length; k++) planes[k].mesh.scale.set(planeW, planeH, 1);
        }

        for (var n = 0; n < items.length; n++) {
            (function (idx) {
                var it = items[idx];
                var poster = texLoader.load(it.poster);
                if (THREE.sRGBEncoding) poster.encoding = THREE.sRGBEncoding;
                var mat = new THREE.MeshBasicMaterial({ map: poster, transparent: true, opacity: 0, depthWrite: false, depthTest: false, toneMapped: false });
                var mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
                mesh.position.set(0, 0, -idx * SPACING);
                mesh.renderOrder = -idx; // closer (lower index) planes draw on top for the dissolve
                mesh.visible = false;
                scene.add(mesh);
                planes.push({ it: it, mesh: mesh, mat: mat, z: -idx * SPACING, video: null, tex: null });
            })(n);
        }
        sizePlanes();

        var muted = true;
        var userPaused = false;

        // Swap the plane to a live VideoTexture only once the video is actually
        // producing frames; until then the loaded poster texture stays visible.
        function swapWhenReady(p, v) {
            if (p.tex || !v) return;
            if (v.readyState >= 2 && v.videoWidth > 0) {
                var t = new THREE.VideoTexture(v);
                if (THREE.sRGBEncoding) t.encoding = THREE.sRGBEncoding;
                t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = false;
                p.tex = t;
                p.mat.map = t; p.mat.needsUpdate = true;
            }
        }

        function ensureVideo(p) {
            if (p.video) return;
            var v = document.createElement('video');
            v.src = p.it.video;
            v.poster = p.it.poster;
            v.muted = true; v.defaultMuted = true;
            v.loop = true; v.playsInline = true; v.autoplay = true;
            v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.setAttribute('webkit-playsinline', '');
            v.preload = 'auto';
            v.addEventListener('loadeddata', function () { swapWhenReady(p, v); });
            v.addEventListener('canplay', function () { swapWhenReady(p, v); });
            v.addEventListener('playing', function () { swapWhenReady(p, v); });
            v.addEventListener('timeupdate', function () { swapWhenReady(p, v); });
            // On error, keep the poster (do nothing) so the plane never goes blank.
            v.addEventListener('error', function () { try { v.load(); } catch (e) {} });
            try { videoHolder.appendChild(v); v.load(); } catch (e) {}
            p.video = v;
        }

        function smoothstep(a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }

        var focus = 0, targetFocus = 0;
        var px = 0, py = 0, tpx = 0, tpy = 0;
        var running = false;
        var PARALLAX = window.innerWidth < 768 ? 0 : 0.6;

        function frame() {
            focus += (targetFocus - focus) * 0.09;
            camera.position.z = FOC - focus * SPACING;
            px += (tpx - px) * 0.06; py += (tpy - py) * 0.06;
            camera.position.x = px; camera.position.y = py;

            var anyPlaying = false;
            for (var k = 0; k < planes.length; k++) {
                var p = planes[k];
                var d = camera.position.z - p.z;
                if (d <= 0.001) { p.mesh.visible = false; p.mat.opacity = 0; if (p.video && !p.video.paused) p.video.pause(); continue; }
                var t = d / FOC;
                var op = (1 - smoothstep(1.05, 2.6, t)) * smoothstep(0.35, 1.0, t);
                p.mat.opacity = op;
                p.mesh.visible = op > 0.002;
                var near = t > 0.22 && t < 2.9;
                if (near && !userPaused) {
                    ensureVideo(p);
                    if (p.video) {
                        if (p.video.paused) { var pr = p.video.play(); if (pr && pr.catch) pr.catch(function () {}); }
                        anyPlaying = true;
                    }
                } else if (p.video && !p.video.paused) { p.video.pause(); }
                if (p.tex) p.tex.needsUpdate = true;
            }

            renderer.render(scene, camera);

            var moving = Math.abs(targetFocus - focus) > 0.0006 || Math.abs(tpx - px) > 0.001 || Math.abs(tpy - py) > 0.001;
            if (moving || anyPlaying) requestAnimationFrame(frame);
            else running = false;
        }
        function ensureLoop() { if (!running) { running = true; requestAnimationFrame(frame); } }

        function onScroll() { targetFocus = computeFocus(); updateProgress(); ensureLoop(); }
        window.addEventListener('scroll', onScroll, { passive: true });

        function onResize() { sizePlanes(); PARALLAX = window.innerWidth < 768 ? 0 : 0.6; if (!PARALLAX) { tpx = 0; tpy = 0; } targetFocus = computeFocus(); updateProgress(); ensureLoop(); }
        window.addEventListener('resize', onResize);

        if (PARALLAX) {
            window.addEventListener('mousemove', function (e) {
                tpx = (e.clientX / window.innerWidth - 0.5) * PARALLAX;
                tpy = -(e.clientY / window.innerHeight - 0.5) * PARALLAX;
                ensureLoop();
            }, { passive: true });
        }

        function unlock() {
            for (var k = 0; k < planes.length; k++) { var p = planes[k]; if (p.video && p.mesh.visible && !userPaused) { var pr = p.video.play(); if (pr && pr.catch) pr.catch(function () {}); } }
            ensureLoop();
        }
        window.addEventListener('pointerdown', unlock);
        window.addEventListener('keydown', unlock);

        if (muteBtn) {
            muteBtn.addEventListener('click', function () {
                muted = !muted;
                for (var k = 0; k < planes.length; k++) if (planes[k].video) planes[k].video.muted = muted;
                muteBtn.classList.toggle('sound-on', !muted);
                muteBtn.setAttribute('aria-pressed', String(!muted));
                muteBtn.setAttribute('aria-label', muted ? 'Unmute background video' : 'Mute background video');
                muteBtn.title = muted ? 'Unmute background video' : 'Mute background video';
                ensureLoop();
            });
        }
        if (pauseBtn) {
            pauseBtn.addEventListener('click', function () {
                userPaused = !userPaused;
                if (userPaused) { for (var k = 0; k < planes.length; k++) if (planes[k].video && !planes[k].video.paused) planes[k].video.pause(); }
                else unlock();
                pauseBtn.classList.toggle('is-paused', userPaused);
                pauseBtn.setAttribute('aria-pressed', String(userPaused));
                pauseBtn.setAttribute('aria-label', userPaused ? 'Play background video' : 'Pause background video');
                pauseBtn.title = userPaused ? 'Play background video' : 'Pause background video';
                ensureLoop();
            });
        }

        document.addEventListener('visibilitychange', function () {
            if (document.hidden) { for (var k = 0; k < planes.length; k++) if (planes[k].video && !planes[k].video.paused) planes[k].video.pause(); }
            else if (!userPaused) unlock();
        });

        window.addEventListener('pagehide', function () {
            for (var k = 0; k < planes.length; k++) { var p = planes[k]; if (p.video) { try { p.video.pause(); p.video.removeAttribute('src'); p.video.load(); } catch (e) {} } }
            try { renderer.dispose(); } catch (e) {}
        });

        targetFocus = computeFocus(); focus = targetFocus;
        updateProgress();
        ensureLoop();

        if (reduceQ.addEventListener) {
            reduceQ.addEventListener('change', function (e) {
                if (e.matches) { body.classList.remove('cine-anim'); body.classList.add('cine-static'); }
            });
        }
    }
})();
