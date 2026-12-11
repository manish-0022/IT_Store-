(function () {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. 3D subtle tilt & spotlight follow on desktop
    const shell = document.getElementById('loginShell');
    if (shell && !reducedMotion) {
        shell.addEventListener('mousemove', (e) => {
            const rect = shell.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            shell.style.setProperty('--mx', x + 'px');
            shell.style.setProperty('--my', y + 'px');

            const rx = ((y / rect.height) - 0.5) * -4;
            const ry = ((x / rect.width) - 0.5) * 4;
            shell.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        });

        shell.addEventListener('mouseleave', () => {
            shell.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
        });
    }

    // 2. Typing animation on showcase tagline
    const typingEl = document.getElementById('typingText');
    const phrases = [
        'Manage serialized IT inventory',
        'Track receiving & department issues',
        'Real-time hospital asset visibility',
        'Print-ready stock & audit reports'
    ];
    if (typingEl && !reducedMotion) {
        let pIdx = 0;
        let cIdx = phrases[0].length;
        let deleting = true;

        function stepTyping() {
            const current = phrases[pIdx];
            if (deleting) {
                cIdx--;
                typingEl.textContent = current.slice(0, cIdx);
                if (cIdx <= 0) {
                    deleting = false;
                    pIdx = (pIdx + 1) % phrases.length;
                    setTimeout(stepTyping, 320);
                    return;
                }
                setTimeout(stepTyping, 26);
            } else {
                cIdx++;
                typingEl.textContent = current.slice(0, cIdx);
                if (cIdx >= current.length) {
                    deleting = true;
                    setTimeout(stepTyping, 2000);
                    return;
                }
                setTimeout(stepTyping, 48);
            }
        }
        setTimeout(stepTyping, 1800);
    }

    // 3. Password visibility toggle & Caps Lock detector
    const pwInput = document.getElementById('passwordInput');
    const toggleBtn = document.getElementById('togglePwBtn');
    const toggleIcon = document.getElementById('togglePwIcon');
    const capsHint = document.getElementById('capsHint');

    if (toggleBtn && pwInput) {
        toggleBtn.addEventListener('click', () => {
            const isHidden = pwInput.type === 'password';
            pwInput.type = isHidden ? 'text' : 'password';
            toggleIcon.className = isHidden ? 'bi bi-eye-slash' : 'bi bi-eye';
            pwInput.focus();
        });
    }

    if (pwInput && capsHint) {
        ['keyup', 'keydown'].forEach(evt => {
            pwInput.addEventListener(evt, (e) => {
                if (e.getModifierState && e.getModifierState('CapsLock')) {
                    capsHint.classList.add('visible');
                } else {
                    capsHint.classList.remove('visible');
                }
            });
        });
        pwInput.addEventListener('blur', () => capsHint.classList.remove('visible'));
    }

    // 4. Button ripple & loading spinner on submit
    const submitBtn = document.getElementById('submitBtn');
    const loginForm = document.getElementById('loginForm');
    const btnLabel = document.getElementById('btnLabel');
    const btnSpinner = document.getElementById('btnSpinner');

    if (submitBtn) {
        submitBtn.addEventListener('click', (e) => {
            if (reducedMotion) return;
            const rect = submitBtn.getBoundingClientRect();
            const circle = document.createElement('span');
            const size = Math.max(rect.width, rect.height);
            circle.style.width = circle.style.height = size + 'px';
            circle.style.left = (e.clientX - rect.left - size / 2) + 'px';
            circle.style.top = (e.clientY - rect.top - size / 2) + 'px';
            circle.className = 'ripple';
            submitBtn.appendChild(circle);
            setTimeout(() => circle.remove(), 600);
        });
    }

    if (loginForm && btnLabel && btnSpinner) {
        loginForm.addEventListener('submit', () => {
            btnLabel.classList.add('d-none');
            btnSpinner.classList.remove('d-none');
            submitBtn.disabled = true;
        });
    }

    // 5. Live clock
    const clockEl = document.getElementById('liveClock');
    function updateClock() {
        if (!clockEl) return;
        const now = new Date();
        clockEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }
    updateClock();
    setInterval(updateClock, 1000);

    // 6. Interactive Canvas Particle Network
    const canvas = document.getElementById('particleCanvas');
    if (canvas && !reducedMotion) {
        const ctx = canvas.getContext('2d');
        let w, h, particles;
        const mouse = { x: null, y: null };

        function resize() {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
            const count = Math.min(65, Math.floor((w * h) / 20000));
            particles = Array.from({ length: count }, () => ({
                x: Math.random() * w,
                y: Math.random() * h,
                vx: (Math.random() - 0.5) * 0.55,
                vy: (Math.random() - 0.5) * 0.55,
                r: Math.random() * 2 + 1.2
            }));
        }

        window.addEventListener('resize', resize);
        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });
        window.addEventListener('mouseleave', () => {
            mouse.x = null;
            mouse.y = null;
        });

        resize();

        function draw() {
            ctx.clearRect(0, 0, w, h);
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > w) p.vx *= -1;
                if (p.y < 0 || p.y > h) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(125, 211, 252, 0.55)';
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    const q = particles[j];
                    const dx = p.x - q.x;
                    const dy = p.y - q.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < 130) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);
                        ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 130) * 0.22})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }

                if (mouse.x !== null) {
                    const dx = p.x - mouse.x;
                    const dy = p.y - mouse.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < 160) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(mouse.x, mouse.y);
                        ctx.strokeStyle = `rgba(45, 212, 191, ${(1 - dist / 160) * 0.35})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(draw);
        }
        draw();
    }
})();
