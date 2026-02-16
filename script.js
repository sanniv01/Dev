document.addEventListener('DOMContentLoaded', init);

function init() {
    setupModals();
    setupContactForm();
    setupClock();
    setupParticles();
}

/* ---------- Modal system ---------- */
function setupModals() {
    const map = {
        desk: 'about-modal',
        laptop: 'projects-modal',
        window: 'contact-modal',
    };

    Object.entries(map).forEach(([id, modalId]) => {
        const el = document.getElementById(id);
        const modal = document.getElementById(modalId);
        if (!el || !modal) return;

        el.addEventListener('click', (e) => {
            createRipple(e);
            openModal(modal);
        });
        el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal(modal);
            }
        });
    });

    // Close buttons
    document.querySelectorAll('.modal-close').forEach((btn) => {
        btn.addEventListener('click', () => {
            closeModal(btn.closest('.modal'));
        });
    });

    // Click backdrop to close
    document.querySelectorAll('.modal').forEach((modal) => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal(modal);
        });
    });

    // ESC to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const open = document.querySelector('.modal.open');
            if (open) closeModal(open);
        }
    });
}

function openModal(modal) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
}

/* ---------- Ripple / particle burst on click ---------- */
function createRipple(e) {
    const x = e.clientX;
    const y = e.clientY;
    const count = 14;
    for (let i = 0; i < count; i++) {
        const p = document.createElement('span');
        const angle = (Math.PI * 2 * i) / count;
        const dist = 40 + Math.random() * 30;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist;
        const size = 3 + Math.random() * 4;
        const hue = 250 + Math.random() * 60; // purples-pinks
        Object.assign(p.style, {
            position: 'fixed',
            left: x + 'px',
            top: y + 'px',
            width: size + 'px',
            height: size + 'px',
            borderRadius: '50%',
            background: `hsl(${hue},80%,65%)`,
            pointerEvents: 'none',
            zIndex: 9999,
            transition: 'all .55s cubic-bezier(.4,0,.2,1)',
            opacity: 1,
        });
        document.body.appendChild(p);
        requestAnimationFrame(() => {
            p.style.transform = `translate(${dx}px,${dy}px) scale(0)`;
            p.style.opacity = '0';
        });
        setTimeout(() => p.remove(), 600);
    }
}

/* ---------- Contact form ---------- */
function setupContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = form.querySelector('#name').value.trim();
        const email = form.querySelector('#email').value.trim();
        const msg = form.querySelector('#message').value.trim();

        if (!name || !email || !msg) {
            toast('Please fill in all fields', 'error');
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            toast('Invalid email address', 'error');
            return;
        }
        toast('Message sent! 🎉', 'success');
        form.reset();
    });
}

/* ---------- Toast ---------- */
function toast(text, type) {
    const el = document.createElement('div');
    el.textContent = text;
    const bg = type === 'success'
        ? 'linear-gradient(135deg,#34d399,#059669)'
        : 'linear-gradient(135deg,#f87171,#ef4444)';
    Object.assign(el.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '.7rem 1.4rem',
        background: bg,
        color: '#fff',
        borderRadius: '10px',
        fontWeight: 600,
        fontSize: '.9rem',
        fontFamily: "'Space Grotesk',sans-serif",
        zIndex: 10000,
        boxShadow: '0 8px 24px rgba(0,0,0,.35)',
        animation: 'slideInRight .35s ease',
    });
    document.body.appendChild(el);
    setTimeout(() => {
        el.style.animation = 'slideOutRight .35s ease forwards';
        setTimeout(() => el.remove(), 400);
    }, 2800);
}

/* ---------- Wall Clock ---------- */
function setupClock() {
    const hHand = document.getElementById('hour-hand');
    const mHand = document.getElementById('minute-hand');
    if (!hHand || !mHand) return;

    function tick() {
        const now = new Date();
        const h = now.getHours() % 12;
        const m = now.getMinutes();
        hHand.style.transform = `rotate(${h * 30 + m * 0.5}deg)`;
        mHand.style.transform = `rotate(${m * 6}deg)`;
    }
    tick();
    setInterval(tick, 30000);
}

/* ---------- Ambient floating particles on <canvas> ---------- */
function setupParticles() {
    const canvas = document.getElementById('particles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h;
    const dots = [];
    const COUNT = 50;

    function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    for (let i = 0; i < COUNT; i++) {
        dots.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: 1 + Math.random() * 1.5,
            dx: (Math.random() - 0.5) * 0.3,
            dy: (Math.random() - 0.5) * 0.3,
            a: 0.15 + Math.random() * 0.25,
        });
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);
        dots.forEach((d) => {
            d.x += d.dx;
            d.y += d.dy;
            if (d.x < 0) d.x = w;
            if (d.x > w) d.x = 0;
            if (d.y < 0) d.y = h;
            if (d.y > h) d.y = 0;
            ctx.beginPath();
            ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(124,92,252,${d.a})`;
            ctx.fill();
        });
        requestAnimationFrame(draw);
    }
    draw();
}
