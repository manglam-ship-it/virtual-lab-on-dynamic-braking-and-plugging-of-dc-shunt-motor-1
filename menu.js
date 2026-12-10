/**
 * Sidebar menu toggle controller for Virtual Labs layout.
 * Opens/closes the left navigation drawer on desktop and mobile.
 */
(function () {
    const sidebar = document.getElementById('vlab-sidebar');
    const toggleBtn = document.getElementById('menu-toggle');
    const backdrop = document.getElementById('vlab-backdrop');

    if (!sidebar || !toggleBtn) return;

    const MOBILE_BREAKPOINT = 768;
    const STORAGE_KEY = 'vlab_sidebar_collapsed';

    function isMobile() {
        return window.innerWidth < MOBILE_BREAKPOINT;
    }

    function setCollapsed(collapsed, persist) {
        sidebar.classList.toggle('collapsed', collapsed);
        toggleBtn.setAttribute('aria-expanded', String(!collapsed));

        if (backdrop) {
            backdrop.classList.toggle('open', !collapsed && isMobile());
        }

        if (persist && !isMobile()) {
            try {
                localStorage.setItem(STORAGE_KEY, collapsed ? '1' : '0');
            } catch (_) {
                // Ignore storage errors in restricted contexts
            }
        }
    }

    function initSidebarState() {
        if (isMobile()) {
            setCollapsed(true, false);
            return;
        }

        let savedCollapsed = false;
        try {
            savedCollapsed = localStorage.getItem(STORAGE_KEY) === '1';
        } catch (_) {
            savedCollapsed = false;
        }
        setCollapsed(savedCollapsed, false);
    }

    toggleBtn.addEventListener('click', () => {
        const currentlyCollapsed = sidebar.classList.contains('collapsed');
        setCollapsed(!currentlyCollapsed, true);
    });

    if (backdrop) {
        backdrop.addEventListener('click', () => setCollapsed(true, false));
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isMobile() && !sidebar.classList.contains('collapsed')) {
            setCollapsed(true, false);
        }
    });

    window.addEventListener('resize', () => {
        if (isMobile()) {
            if (backdrop) backdrop.classList.remove('open');
            setCollapsed(true, false);
        } else {
            if (backdrop) backdrop.classList.remove('open');
            initSidebarState();
        }
    });

    initSidebarState();
})();
