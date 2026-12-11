(function () {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Toast helper
    window.showAppToast = function (message, iconClass = 'bi-check-circle-fill text-info') {
        let container = document.getElementById('appToastContainer');
        if (!container) {
            container = document.createElement('div');
            container.id = 'appToastContainer';
            container.className = 'app-toast-container no-print';
            document.body.appendChild(container);
        }
        const toast = document.createElement('div');
        toast.className = 'app-toast';
        toast.innerHTML = `<i class="bi ${iconClass}"></i><span></span>`;
        toast.querySelector('span').textContent = message;
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(8px)';
            toast.style.transition = 'all 0.25s ease';
            setTimeout(() => toast.remove(), 260);
        }, 2600);
    };

    // 2. Animated Count-Up for KPI numbers
    document.querySelectorAll('[data-countup]').forEach((el) => {
        const target = parseInt(el.textContent.trim(), 10);
        if (isNaN(target) || target <= 0 || reducedMotion) return;
        const duration = 650;
        const start = performance.now();
        function step(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(target * eased);
            if (progress < 1) requestAnimationFrame(step);
            else el.textContent = target;
        }
        el.textContent = '0';
        requestAnimationFrame(step);
    });

    // 3. Live Table Search Filtering
    window.bindTableSearch = function (inputId, tableId, countBadgeId) {
        const input = document.getElementById(inputId);
        const table = document.getElementById(tableId);
        if (!input || !table) return;

        const rows = Array.from(table.querySelectorAll('tbody tr')).filter(
            (r) => !r.hasAttribute('data-empty-row')
        );
        const emptyRow = table.querySelector('tbody tr[data-search-empty]');
        const badge = countBadgeId ? document.getElementById(countBadgeId) : null;

        function filterRows() {
            const q = input.value.trim().toLowerCase();
            let visible = 0;
            rows.forEach((row) => {
                const match = !q || row.textContent.toLowerCase().includes(q);
                row.style.display = match ? '' : 'none';
                if (match) visible++;
            });
            if (emptyRow) {
                emptyRow.style.display = (rows.length > 0 && visible === 0) ? '' : 'none';
            }
            if (badge) {
                badge.textContent = visible;
            }
        }

        input.addEventListener('input', filterRows);
    };

    // 4. Copy-to-clipboard on serial number badges
    document.addEventListener('click', (e) => {
        const badge = e.target.closest('.serial-copy-badge');
        if (!badge) return;
        const text = badge.getAttribute('data-copy') || badge.textContent.trim();
        if (navigator.clipboard && text) {
            navigator.clipboard.writeText(text).then(() => {
                window.showAppToast(`Copied serial: ${text}`, 'bi-clipboard-check-fill text-success');
            }).catch(() => {});
        }
    });

    // 5. Submit-loading protection for non-delete forms
    document.querySelectorAll('form[data-loading-submit]').forEach((form) => {
        form.addEventListener('submit', () => {
            const btn = form.querySelector('button[type="submit"]');
            if (btn && !btn.disabled) {
                btn.disabled = true;
                const orig = btn.innerHTML;
                btn.setAttribute('data-orig-html', orig);
                btn.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Processing...`;
            }
        });
    });

    // 6. Reusable Styled Delete Confirmation Modal
    const deleteModalEl = document.getElementById('confirmDeleteModal');
    if (deleteModalEl && window.bootstrap) {
        const deleteModal = new bootstrap.Modal(deleteModalEl);
        const msgEl = document.getElementById('confirmDeleteMessage');
        const confirmBtn = document.getElementById('confirmDeleteActionBtn');
        let pendingForm = null;

        document.addEventListener('submit', (e) => {
            const form = e.target.closest('form[data-confirm-delete]');
            if (!form) return;
            if (form.dataset.confirmed === 'true') return;
            e.preventDefault();
            pendingForm = form;
            if (msgEl) {
                msgEl.textContent = form.getAttribute('data-confirm-delete') || 'Are you sure you want to delete this record?';
            }
            deleteModal.show();
        });

        if (confirmBtn) {
            confirmBtn.addEventListener('click', () => {
                if (pendingForm) {
                    pendingForm.dataset.confirmed = 'true';
                    deleteModal.hide();
                    pendingForm.submit();
                }
            });
        }
    }

    // 7. Back-to-top button
    const topBtn = document.getElementById('backToTopBtn');
    if (topBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 280) topBtn.classList.add('show');
            else topBtn.classList.remove('show');
        });
        topBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        });
    }

    // 8. 15-Minute Inactivity Auto-Logout (with 60s warning toast)
    const autoLogoutForm = document.getElementById('autoLogoutForm');
    if (autoLogoutForm) {
        const IDLE_LIMIT = 15 * 60 * 1000;
        const WARN_AT = 14 * 60 * 1000;
        let idleTimer;
        let warnTimer;

        function resetIdleTimer() {
            clearTimeout(idleTimer);
            clearTimeout(warnTimer);
            warnTimer = setTimeout(() => {
                window.showAppToast('Session expiring in 1 minute due to inactivity.', 'bi-clock-history text-warning');
            }, WARN_AT);
            idleTimer = setTimeout(() => {
                autoLogoutForm.submit();
            }, IDLE_LIMIT);
        }

        ['mousemove', 'mousedown', 'keypress', 'scroll', 'touchstart'].forEach((evt) => {
            document.addEventListener(evt, resetIdleTimer, true);
        });
        resetIdleTimer();
    }
})();
