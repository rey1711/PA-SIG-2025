class BankSampahApp {
    constructor() {
        this.navigation = null;
        this.search = null;
        this.statistics = null;
        this.location = null;
        this.analysis = null;
        this.settings = null;
        this.currentPage = 'statistics';
        this.init();
    }

    setupPanelControls() {
        // Create toggle button for panels
        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'toggle-panel-btn';
        toggleBtn.innerHTML = '📊 Sembunyikan Panel';
        toggleBtn.style.position = 'absolute';
        toggleBtn.style.top = '10px';
        toggleBtn.style.right = '10px';
        toggleBtn.style.zIndex = '1000';
        
        document.querySelector('.main').appendChild(toggleBtn);

        let panelsVisible = true;

        toggleBtn.addEventListener('click', () => {
            panelsVisible = !panelsVisible;
            
            const panels = document.querySelectorAll('.page-content.active');
            const stats = document.querySelector('.stats');
            
            panels.forEach(panel => {
                panel.style.display = panelsVisible ? 'grid' : 'none';
            });
            
            if (stats) {
                stats.style.display = panelsVisible ? 'flex' : 'none';
            }
            
            toggleBtn.innerHTML = panelsVisible ? '📊 Sembunyikan Panel' : '📊 Tampilkan Panel';
            
            // Adjust map height
            this.adjustMapHeight(panelsVisible);
        });
    }

    adjustMapHeight(panelsVisible) {
        const map = document.getElementById('map');
        if (map) {
            if (panelsVisible) {
                map.style.height = 'calc(100vh - 250px)';
            } else {
                map.style.height = 'calc(100vh - 70px)'; // Only topbar
            }
        }
    }

    init() {
        document.addEventListener('DOMContentLoaded', () => {
            this.initializeModules();
            this.setupGlobalEvents();
            this.initializeSidebarChart();
            console.log('🚀 Bank Sampah App Initialized');
        });
    }

    initializeModules() {
        // Initialize core modules
        this.navigation = new NavigationManager();
        this.search = new AccurateSearchPopup();
        
        // Initialize page-specific modules
        this.statistics = new StatisticsPage();
        this.location = new LocationPage();
        this.analysis = new AnalysisPage();
        this.settings = new SettingsPage();

        // Set current page
        this.currentPage = 'statistics';

        // Setup panel controls
        this.setupPanelControls();

        // Setup custom popups
        this.setupCustomPopups();
    }

    setupGlobalEvents() {
        // Real-time clock
        this.updateDateTime();
        setInterval(() => this.updateDateTime(), 1000);

        // Global keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch(e.key) {
                    case 'k':
                        e.preventDefault();
                        this.search.openModal();
                        break;
                    case '1':
                        e.preventDefault();
                        this.navigation.navigateTo('statistics');
                        break;
                    case '2':
                        e.preventDefault();
                        this.navigation.navigateTo('location');
                        break;
                    case '3':
                        e.preventDefault();
                        this.navigation.navigateTo('analysis');
                        break;
                    case '4':
                        e.preventDefault();
                        this.navigation.navigateTo('settings');
                        break;
                }
            }
        });

        // Handle window resize
        window.addEventListener('resize', this.handleResize.bind(this));
    }

    updateDateTime() {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        };
        document.getElementById('datetime').textContent = now.toLocaleDateString('id-ID', options);
    }

    handleResize() {
        // Update charts on resize
        if (this.statistics && this.statistics.charts) {
            Object.values(this.statistics.charts).forEach(chart => {
                if (chart && typeof chart.resize === 'function') {
                    chart.resize();
                }
            });
        }
    }

    initializeSidebarChart() {
        // Initialize sidebar chart with actual data
        setTimeout(() => {
            if (typeof json_Titik_bank_sampah_3 !== "undefined") {
                this.createSidebarChart();
            }
        }, 1000);
    }

    createSidebarChart() {
        const features = json_Titik_bank_sampah_3.features;
        const kabCount = {};

        features.forEach(f => {
            const kab = (f.properties["Kabupaten/Kota"] || "Tidak diketahui").trim();
            kabCount[kab] = (kabCount[kab] || 0) + 1;
        });

        const top5 = Object.entries(kabCount).sort((a,b) => b[1] - a[1]).slice(0,5);
        const labels = top5.map(e => e[0]);
        const values = top5.map(e => e[1]);

        const ctx = document.getElementById("sidebarChart").getContext("2d");
        
        const gradientColors = [
            'rgba(52, 211, 153, 0.9)',
            'rgba(16, 185, 129, 0.9)',
            'rgba(5, 150, 105, 0.9)',
            'rgba(4, 120, 87, 0.9)',
            'rgba(6, 95, 70, 0.9)'
        ];
        
        new Chart(ctx, {
            type: "bar",
            data: {
                labels: labels,
                datasets: [{
                    label: "Jumlah Bank Sampah",
                    data: values,
                    backgroundColor: gradientColors,
                    borderColor: 'rgba(255,255,255,0.3)',
                    borderWidth: 1,
                    borderRadius: 8,
                    hoverBackgroundColor: 'rgba(255,255,255,0.8)',
                    hoverBorderColor: 'rgba(34,197,94,1)',
                    hoverBorderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { 
                    legend: { 
                        display: false 
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0,0,0,0.7)',
                        titleColor: '#a7f3d0',
                        bodyColor: '#ffffff',
                        borderColor: 'rgba(52, 211, 153, 0.5)',
                        borderWidth: 1,
                        cornerRadius: 6,
                        displayColors: false,
                        callbacks: {
                            label: function(context) {
                                return ` ${context.parsed.y} bank sampah`;
                            }
                        }
                    }
                },
                scales: {
                    x: { 
                        ticks: { 
                            color: "#a7f3d0",
                            font: { size: 10 },
                            maxRotation: 45,
                            minRotation: 45
                        }, 
                        grid: { 
                            display: false,
                            color: 'rgba(255,255,255,0.1)'
                        }
                    },
                    y: { 
                        beginAtZero: true,
                        ticks: { 
                            color: "#a7f3d0",
                            font: { size: 9 }
                        }, 
                        grid: { 
                            color: "rgba(255,255,255,0.06)" 
                        }
                    }
                },
                animation: {
                    duration: 1500,
                    easing: 'easeOutQuart'
                }
            }
        });
    }

// 🎯 METHOD CUSTOM POPUP YANG DITAMBAHKAN - CLEAN VERSION
setupCustomPopups() {
    if (typeof json_Titik_bank_sampah_3 === 'undefined') {
        console.log('❌ Data bank sampah tidak ditemukan');
        return;
    }
    
    console.log('🔄 Setting up custom popups...');
    
    const createCleanPopupContent = (props) => {
        const nama = props['Nama'] || 'Bank Sampah';
        const alamat = props['Alamat'] || '';
        const latitude = props['Latitude'];
        const longitude = props['Longitude'];
        
        // Hanya tampilkan data yang ada nilainya
        let detailsHTML = '';
        
        if (latitude && longitude) {
            detailsHTML = `
                <div class="popup-details-grid">
                    <div class="popup-detail-item">
                        <div class="popup-detail-label">Latitude</div>
                        <div class="popup-detail-value">${latitude}</div>
                    </div>
                    <div class="popup-detail-item">
                        <div class="popup-detail-label">Longitude</div>
                        <div class="popup-detail-value">${longitude}</div>
                    </div>
                </div>
            `;
        }
        
        return `
            <div class="custom-popup">
                <div class="custom-popup-header">
                    <h3>${nama}</h3>
                    <div class="popup-subtitle">♻️ Bank Sampah</div>
                </div>
                
                <div class="custom-popup-body">
                    <div class="popup-section">
                        <div class="popup-section-title">Alamat</div>
                        <div class="popup-address">
                            ${alamat || 'Alamat tidak tersedia'}
                        </div>
                    </div>
                    
                    ${detailsHTML}
                    
                    <div class="popup-divider"></div>
                    
                    <div class="popup-footer">
                        <div class="popup-footer-text">Bank Sampah</div>
                    </div>
                </div>
            </div>
        `;
    };

    const overrideLayerPopup = (layer) => {
        if (layer.feature) {
            const props = layer.feature.properties;
            
            // Bersihkan properti yang tidak diinginkan
            const cleanProps = { ...props };
            
            // Hapus properti yang tidak berguna
            delete cleanProps['Kecamatan'];
            delete cleanProps['Kabupaten/Kota']; 
            delete cleanProps['Provinsi'];
            delete cleanProps['ID'];
            delete cleanProps['TYPE'];
            delete cleanProps['DESCRIPTION'];
            
            const popupContent = createCleanPopupContent(cleanProps);
            
            // Hapus semua event popup yang ada
            layer.off('popupopen');
            layer.off('click');
            
            // Bind popup baru dengan force
            if (layer.getPopup()) {
                layer.unbindPopup();
            }
            
            layer.bindPopup(popupContent, {
                className: 'custom-popup-container',
                maxWidth: 320,
                autoClose: false,
                closeOnClick: false
            });
            
            // Override juga event click untuk memastikan popup kita yang terbuka
            layer.on('click', function(e) {
                e.originalEvent?.preventDefault();
                e.originalEvent?.stopPropagation();
                this.openPopup();
            });
        }
    };

    // Override untuk cluster layer
    if (typeof cluster_Titik_bank_sampah_3 !== 'undefined') {
        console.log('📍 Overriding cluster layer popups...');
        
        const layers = cluster_Titik_bank_sampah_3.getLayers();
        layers.forEach((layer, index) => {
            overrideLayerPopup(layer);
        });
        
        // Juga override untuk spiderfy events
        cluster_Titik_bank_sampah_3.on('spiderfied', (e) => {
            e.clusters.forEach(layer => {
                overrideLayerPopup(layer);
            });
        });
    }
    
    // Override untuk individual layer
    if (typeof layer_Titik_bank_sampah_3 !== 'undefined') {
        console.log('📍 Overriding individual layer popups...');
        
        layer_Titik_bank_sampah_3.eachLayer((layer) => {
            overrideLayerPopup(layer);
        });
    }
    
    console.log('✅ Clean custom popups setup completed');
}

    // Global utility methods
    showNotification(message, type = 'success', duration = 3000) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, duration);
    }

    formatNumber(num) {
        return new Intl.NumberFormat('id-ID').format(num);
    }

    calculateDistance(lat1, lon1, lat2, lon2) {
        const R = 6371;
        const dLat = this.deg2rad(lat2 - lat1);
        const dLon = this.deg2rad(lon2 - lon1);
        const a = 
            Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(this.deg2rad(lat1)) * Math.cos(this.deg2rad(lat2)) * 
            Math.sin(dLon/2) * Math.sin(dLon/2); 
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
        return R * c;
    }

    deg2rad(deg) {
        return deg * (Math.PI/180);
    }
}

// Initialize the application
const app = new BankSampahApp();

// Global instances untuk akses dari console debug
window.app = new BankSampahApp();
window.navigationManager = new NavigationManager();
window.searchSystem = new AccurateSearchPopup();
window.statisticsPage = new StatisticsPage();
window.locationPage = new LocationPage();
window.analysisPage = new AnalysisPage();
window.settingsPage = new SettingsPage();

console.log('🎉 All systems initialized!');