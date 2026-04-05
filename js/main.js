/* =============================================
   LUMINA — Portfólio Fotográfico
   main.js
   ============================================= */

'use strict';

/* ==========================================
   1. PRELOADER
   ========================================== */
const Preloader = (() => {
    const el = document.getElementById('preloader');
    const fill = document.querySelector('.preloader-fill');
    const counter = document.querySelector('.preloader-counter');

    function run() {
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 16 + 2;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                setTimeout(hide, 350);
            }
            fill.style.width = progress + '%';
            counter.textContent = Math.floor(progress) + '%';
        }, 75);
    }

    function hide() {
        el.classList.add('hidden');
        document.body.style.overflow = '';
        // Dispara reveals do hero após preloader sair
        document.querySelectorAll('#hero .reveal-up').forEach(node => {
            node.classList.add('revealed');
        });
        const heroImg = document.getElementById('heroImg');
        if (heroImg) heroImg.style.transform = 'scale(1) translateY(0)';
    }

    return { run };
})();

document.body.style.overflow = 'hidden';
window.addEventListener('load', Preloader.run);


/* ==========================================
   2. CURSOR CUSTOMIZADO
   ========================================== */
const Cursor = (() => {
    const dot = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');
    if (!dot || !follower) return { init: () => { } };

    let mouseX = 0, mouseY = 0;
    let fX = 0, fY = 0;

    function init() {
        document.addEventListener('mousemove', e => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            dot.style.left = e.clientX + 'px';
            dot.style.top = e.clientY + 'px';
        });

        // Hover em elementos interativos
        document.querySelectorAll('a, button, .gallery-item, .album-card, .filter-btn')
            .forEach(el => {
                el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
                el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
            });

        animate();
    }

    function animate() {
        fX += (mouseX - fX) * 0.11;
        fY += (mouseY - fY) * 0.11;
        follower.style.left = fX + 'px';
        follower.style.top = fY + 'px';
        requestAnimationFrame(animate);
    }

    return { init };
})();

Cursor.init();


/* ==========================================
   3. NAVEGAÇÃO
   ========================================== */
const Nav = (() => {
    const nav = document.getElementById('nav');
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    function init() {
        // Scroll → adiciona classe .scrolled
        window.addEventListener('scroll', () => {
            nav.classList.toggle('scrolled', window.scrollY > 80);
        }, { passive: true });

        // Hamburguer
        menuBtn.addEventListener('click', () => {
            const isOpen = menuBtn.classList.toggle('open');
            mobileMenu.classList.toggle('open', isOpen);
            mobileMenu.setAttribute('aria-hidden', String(!isOpen));
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        // Fecha ao clicar em link do menu mobile
        mobileMenu.querySelectorAll('.mobile-link, .mobile-logo-link').forEach(link => {
            link.addEventListener('click', () => {
                menuBtn.classList.remove('open');
                mobileMenu.classList.remove('open');
                mobileMenu.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = '';
            });
        });

        // Scroll suave em todas as âncoras
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', e => {
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }

    return { init };
})();

Nav.init();


/* ==========================================
   4. HERO — SLIDESHOW
   ========================================== */
const HeroSlider = (() => {
    const imgEl = document.getElementById('heroImg');
    const indexEl = document.getElementById('heroImgIndex');

    /* ── Para trocar as imagens do hero:
       Substitua as URLs abaixo pelos caminhos das suas fotos.
       Exemplo: 'images/hero/foto1.jpg'
    ─────────────────────────────────────────── */
    const images = [
        'https://picsum.photos/1920/1080?grayscale&random=10',
        'https://picsum.photos/1920/1080?grayscale&random=11',
        'https://picsum.photos/1920/1080?grayscale&random=12',
        'https://picsum.photos/1920/1080?grayscale&random=13',
        'https://picsum.photos/1920/1080?grayscale&random=14',
    ];

    let current = 0;

    function next() {
        current = (current + 1) % images.length;
        imgEl.style.opacity = '0';
        setTimeout(() => {
            imgEl.src = images[current];
            imgEl.style.opacity = '1';
            indexEl.textContent = String(current + 1).padStart(2, '0');
        }, 600);
    }

    function init() {
        if (!imgEl) return;
        setInterval(next, 5500);
    }

    return { init };
})();

HeroSlider.init();


/* ==========================================
   5. SCROLL REVEALS
   ========================================== */
const Reveals = (() => {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

    function init() {
        // Exclui hero — é controlado pelo preloader
        document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
            if (!el.closest('#hero')) observer.observe(el);
        });
    }

    return { init };
})();

Reveals.init();


/* ==========================================
   6. PARALLAX — IMAGEM DO ABOUT
   ========================================== */
const Parallax = (() => {
    const img = document.querySelector('.parallax-img');

    function init() {
        if (!img) return;
        window.addEventListener('scroll', () => {
            const frame = img.closest('.about-img-frame');
            const rect = frame.getBoundingClientRect();
            const offset = rect.top + rect.height / 2 - window.innerHeight / 2;
            img.style.transform = `translateY(${offset * 0.07}px)`;
        }, { passive: true });
    }

    return { init };
})();

Parallax.init();


/* ==========================================
   7. CONTADORES ANIMADOS
   ========================================== */
const Counters = (() => {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.querySelectorAll('.stat-num').forEach(el => {
                const target = parseInt(el.dataset.target);
                const duration = 1400;
                const step = target / (duration / 16);
                let current = 0;
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) { current = target; clearInterval(timer); }
                    el.textContent = Math.floor(current);
                }, 16);
            });
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.4 });

    function init() {
        const stats = document.querySelector('.about-stats');
        if (stats) observer.observe(stats);
    }

    return { init };
})();

Counters.init();


/* ==========================================
   8. GALERIA — GRID + FILTROS + LIGHTBOX
   ========================================== */
const Gallery = (() => {

    /* ── Para adicionar fotos à galeria:
       Inclua um novo objeto no array abaixo.
       Campos: id (único), title, category, wide (boolean), tall (boolean), seed (número)
       Quando tiver imagem real: substitua seed por img: 'images/gallery/foto.jpg'
    ─────────────────────────────────────────── */
    const data = [
        { id: 1, title: 'Névoa Dourada', category: 'landscape', wide: true, tall: false, seed: 30 },
        { id: 2, title: 'Olhos do Tempo', category: 'portrait', wide: false, tall: true, seed: 31 },
        { id: 3, title: 'Concreto Vivo', category: 'urban', wide: false, tall: false, seed: 32 },
        { id: 4, title: 'Silêncio Verde', category: 'nature', wide: false, tall: false, seed: 33 },
        { id: 5, title: 'Luz Dispersa', category: 'landscape', wide: false, tall: false, seed: 34 },
        { id: 6, title: 'Rua sem Nome', category: 'urban', wide: true, tall: false, seed: 35 },
        { id: 7, title: 'Raiz Exposta', category: 'nature', wide: false, tall: true, seed: 36 },
        { id: 8, title: 'Presença', category: 'portrait', wide: false, tall: false, seed: 37 },
        { id: 9, title: 'Horizonte Suave', category: 'landscape', wide: false, tall: false, seed: 38 },
        { id: 10, title: 'Entre Prédios', category: 'urban', wide: false, tall: false, seed: 39 },
    ];

    const labels = {
        landscape: 'Paisagem', portrait: 'Retrato',
        urban: 'Urbano', nature: 'Natureza',
    };

    const grid = document.getElementById('galleryGrid');
    let filter = 'all';
    let lbIndex = 0;
    let visible = [];

    function imgUrl(item, large = false) {
        if (item.img) return item.img;  // imagem real
        const w = large ? 1400 : (item.wide ? 640 : 400);
        const h = large ? 900 : (item.tall ? 560 : 400);
        return `https://picsum.photos/${w}/${h}?grayscale&random=${item.seed}`;
    }

    function buildItem(item) {
        const div = document.createElement('div');
        div.className = 'gallery-item'
            + (item.wide ? ' wide' : '')
            + (item.tall ? ' tall' : '');
        div.dataset.category = item.category;
        div.dataset.id = item.id;

        div.innerHTML = `
      <img src="${imgUrl(item)}" alt="${item.title}" loading="lazy" />
      <div class="gallery-item-overlay">
        <div class="gallery-item-cat">${labels[item.category]}</div>
        <div class="gallery-item-title">${item.title}</div>
      </div>`;

        div.addEventListener('click', () => openLightbox(item.id));
        return div;
    }

    function render() {
        grid.innerHTML = '';
        const obs = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'none';
                }
            });
        }, { threshold: 0.08 });

        data.forEach((item, i) => {
            const el = buildItem(item);
            el.style.opacity = '0';
            el.style.transform = 'translateY(16px)';
            el.style.transition = `opacity 0.55s ease ${i * 0.04}s, transform 0.55s ease ${i * 0.04}s`;
            grid.appendChild(el);
            obs.observe(el);
        });
    }

    function applyFilter(cat) {
        filter = cat;
        grid.querySelectorAll('.gallery-item').forEach(el => {
            const match = cat === 'all' || el.dataset.category === cat;
            el.style.display = match ? '' : 'none';
        });
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === cat);
        });
    }

    // ── Lightbox ──────────────────────────────
    const lb = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightboxImg');
    const lbCap = document.getElementById('lightboxCaption');

    function openLightbox(id) {
        visible = data.filter(d => filter === 'all' || d.category === filter);
        lbIndex = visible.findIndex(d => d.id === id);
        showLbItem();
        lb.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lb.classList.remove('active');
        document.body.style.overflow = '';
    }

    function showLbItem() {
        const item = visible[lbIndex];
        if (!item) return;
        lbImg.src = imgUrl(item, true);
        lbImg.alt = item.title;
        lbCap.textContent = `${item.title} — ${labels[item.category]}`;
    }

    function prevLb() {
        lbIndex = (lbIndex - 1 + visible.length) % visible.length;
        showLbItem();
    }

    function nextLb() {
        lbIndex = (lbIndex + 1) % visible.length;
        showLbItem();
    }

    function bindLightbox() {
        document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
        document.getElementById('lightboxPrev').addEventListener('click', prevLb);
        document.getElementById('lightboxNext').addEventListener('click', nextLb);
        lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
        document.addEventListener('keydown', e => {
            if (!lb.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') prevLb();
            if (e.key === 'ArrowRight') nextLb();
        });
    }

    function init() {
        render();
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
        });
        bindLightbox();
    }

    return { init };
})();

Gallery.init();


/* ==========================================
   9. ÁLBUNS
   ========================================== */
const Albums = (() => {

    /* ── Para adicionar um álbum:
       Inclua um objeto no array abaixo.
       Campos: title, count (0 = "Em breve"), seed
       Com imagem real: substitua seed por img: 'images/albums/capa.jpg'
    ─────────────────────────────────────────── */
    const data = [
        { title: 'Territórios Invisíveis', count: 0, seed: 50 },
        { title: 'Luz de Inverno', count: 0, seed: 51 },
        { title: 'Retratos do Cotidiano', count: 0, seed: 52 },
        { title: 'Arquiteturas Silenciosas', count: 0, seed: 53 },
        { title: 'Oceano Interior', count: 0, seed: 54 },
        { title: 'Fronteiras', count: 0, seed: 55 },
    ];

    const grid = document.getElementById('albumsGrid');

    function buildCard(item, i) {
        const num = String(i + 1).padStart(2, '0');
        const src = item.img || `https://picsum.photos/700/530?grayscale&random=${item.seed}`;
        const info = item.count > 0 ? `${item.count} fotografias` : 'Em breve';

        const div = document.createElement('div');
        div.className = 'album-card';
        div.style.transitionDelay = (i * 0.08) + 's';
        div.innerHTML = `
      <img src="${src}" alt="${item.title}" loading="lazy" />
      <div class="album-info">
        <div class="album-num">Álbum ${num}</div>
        <div class="album-title">${item.title}</div>
        <div class="album-count">${info}</div>
      </div>
      <div class="album-arrow">↗</div>`;
        return div;
    }

    function init() {
        data.forEach((item, i) => grid.appendChild(buildCard(item, i)));

        const obs = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) entry.target.classList.add('revealed');
            });
        }, { threshold: 0.1 });

        grid.querySelectorAll('.album-card').forEach(card => obs.observe(card));
    }

    return { init };
})();

Albums.init();


/* ==========================================
   10. FORMULÁRIO DE CONTATO
   ========================================== */
const ContactForm = (() => {
    function init() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        form.addEventListener('submit', e => {
            e.preventDefault();
            const btn = form.querySelector('.form-submit span');
            const prev = btn.textContent;
            btn.textContent = 'Mensagem enviada ✓';
            form.style.opacity = '0.6';
            form.style.pointerEvents = 'none';
            setTimeout(() => {
                btn.textContent = prev;
                form.style.opacity = '';
                form.style.pointerEvents = '';
                form.reset();
            }, 3500);
        });
    }

    return { init };
})();

ContactForm.init();


/* ==========================================
   11. PARALLAX NO SCROLL DO HERO
   ========================================== */
const HeroParallax = (() => {
    const hero = document.getElementById('hero');
    const img = document.getElementById('heroImg');

    function init() {
        if (!hero || !img) return;
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            if (scrollY < hero.offsetHeight) {
                img.style.transform = `scale(1) translateY(${scrollY * 0.22}px)`;
            }
        }, { passive: true });
    }

    return { init };
})();

HeroParallax.init();