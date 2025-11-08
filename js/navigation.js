class NavigationManager {
    constructor() {
        this.currentPage = 'statistics';
        this.pages = {
            'statistics': document.getElementById('statistics-page'),
            'location': document.getElementById('location-page'),
            'analysis': document.getElementById('analysis-page'),
            'settings': document.getElementById('settings-page')
        };
        this.init();
    }

    init() {
        this.setupNavigationEvents();
        this.setupPageLoadHandlers();
        console.log('🧭 Navigation Manager Initialized');
    }

    setupNavigationEvents() {
        document.querySelectorAll('.sidebar nav a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const pageName = this.getPageNameFromLink(link);
                this.navigateTo(pageName);
            });
        });
    }

    setupPageLoadHandlers() {
        // Handle page-specific initialization when page becomes active
        Object.keys(this.pages).forEach(pageName => {
            this.pages[pageName].addEventListener('DOMContentLoaded', () => {
                if (this.currentPage === pageName) {
                    this.initializePage(pageName);
                }
            });
        });
    }

    navigateTo(pageName) {
        if (this.currentPage === pageName) return;

        // Hide all pages
        Object.values(this.pages).forEach(page => {
            if (page) {
                page.classList.remove('active');
                this.deactivatePage(this.currentPage);
            }
        });

        // Show target page
        if (this.pages[pageName]) {
            this.pages[pageName].classList.add('active');
            this.currentPage = pageName;
            this.updateActiveNavLink(pageName);
            this.updatePageTitle(pageName);
            this.initializePage(pageName);
            
            // Track page view
            this.trackPageView(pageName);
        }
    }

    initializePage(pageName) {
        switch(pageName) {
            case 'statistics':
                if (window.statisticsPage) {
                    window.statisticsPage.initializeCharts();
                }
                break;
            case 'location':
                if (window.locationPage) {
                    window.locationPage.initializeTools();
                }
                break;
            case 'analysis':
                if (window.analysisPage) {
                    window.analysisPage.initializeAnalysis();
                }
                break;
            case 'settings':
                if (window.settingsPage) {
                    window.settingsPage.loadSettings();
                }
                break;
        }
    }

    deactivatePage(pageName) {
        switch(pageName) {
            case 'location':
                if (window.locationPage) {
                    window.locationPage.deactivateTools();
                }
                break;
            case 'analysis':
                if (window.analysisPage) {
                    window.analysisPage.deactivateAnalysis();
                }
                break;
        }
    }

    getPageNameFromLink(link) {
        const text = link.querySelector('span:last-child').textContent.toLowerCase();
        const pageMap = {
            'statistik': 'statistics',
            'lokasi': 'location', 
            'analisis': 'analysis',
            'pengaturan': 'settings'
        };
        return pageMap[text] || 'statistics';
    }

    updateActiveNavLink(pageName) {
        document.querySelectorAll('.sidebar nav a').forEach(link => {
            link.classList.remove('active');
        });
        
        const targetLink = Array.from(document.querySelectorAll('.sidebar nav a'))
            .find(link => this.getPageNameFromLink(link) === pageName);
        
        if (targetLink) {
            targetLink.classList.add('active');
        }
    }

    updatePageTitle(pageName) {
        const titles = {
            'statistics': 'Statistik',
            'location': 'Lokasi',
            'analysis': 'Analisis',
            'settings': 'Pengaturan'
        };
        
        if (document.querySelector('.topbar-title')) {
            document.querySelector('.topbar-title').textContent = 
                `Dashboard WebGIS Bank Sampah - ${titles[pageName]}`;
        }
    }

    trackPageView(pageName) {
        // Analytics tracking bisa ditambahkan di sini
        console.log(`📊 Page viewed: ${pageName}`);
        
        // Contoh: Google Analytics
        if (typeof gtag !== 'undefined') {
            gtag('config', 'GA_MEASUREMENT_ID', {
                page_title: pageName,
                page_location: `/dashboard/${pageName}`
            });
        }
    }

    getCurrentPage() {
        return this.currentPage;
    }

    // Method untuk navigasi programmatic
    goToStatistics() { this.navigateTo('statistics'); }
    goToLocation() { this.navigateTo('location'); }
    goToAnalysis() { this.navigateTo('analysis'); }
    goToSettings() { this.navigateTo('settings'); }
}