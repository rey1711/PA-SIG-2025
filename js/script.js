// Update jam real-time (UI topbar)
function updateTime() {
    const now = new Date();
    document.getElementById('datetime').textContent = now.toLocaleString();
}
// === WAIT FOR QGIS2WEB TO COMPLETELY LOAD ===
function waitForQGIS2Web() {
    return new Promise((resolve) => {
        const checkMap = () => {
            if (typeof map !== 'undefined' && map && typeof json_Titik_bank_sampah_3 !== 'undefined') {
                console.log('✅ QGIS2Web fully loaded');
                resolve();
            } else {
                console.log('⏳ Waiting for QGIS2Web...');
                setTimeout(checkMap, 500);
            }
        };
        checkMap();
    });
}
// === INITIALIZE ALL FEATURES AFTER QGIS2WEB IS READY ===
async function initializeAllFeatures() {
    console.log('🚀 Starting initialization...');
    
    // Wait for QGIS2Web to be completely ready
    await waitForQGIS2Web();
    // Start real-time clock
    setInterval(updateTime, 1000);
    updateTime();
    // Initialize total markers counter
    initializeMarkerCounter();
    // Initialize Chart
    initializeChart();
    // Initialize Search Popup
    initializeSearchPopup();
    // Initialize Nearest Banks
    initializeNearestBanks();
    // Initialize Legend
    initializeLegend();
    console.log('✅ All features initialized successfully');
}

// === ROBUST TOTAL MARKER SYNC ===
function initializeMarkerCounter() {
    if (typeof cluster_Titik_bank_sampah_3 !== 'undefined') {
        try {
            const total = cluster_Titik_bank_sampah_3.getLayers().length;
            document.getElementById('totalMarkers').textContent = total;
            
            // Update on relevant events
            map.on('layeradd layerremove zoomend', () => {
                if (typeof cluster_Titik_bank_sampah_3 !== 'undefined') {
                    try {
                        document.getElementById('totalMarkers').textContent = cluster_Titik_bank_sampah_3.getLayers().length;
                    } catch (err) {
                        console.warn('Gagal update totalMarkers:', err);
                    }
                }
            });
        } catch (err) {
            console.warn('Gagal membaca cluster_Titik_bank_sampah_3:', err);
        }
    }
}
// === IMPROVED SEARCH POPUP FUNCTIONALITY ===
class AccurateSearchPopup {
    constructor() {
        this.modal = document.getElementById('searchModal');
        this.bankSampahData = [];
        this.filteredResults = [];
        this.currentLocation = null;
        this.init();
    }

    init() {
        this.loadBankSampahData();
        this.setupEventListeners();
        this.populateFilterOptions();
        console.log('🔍 Accurate Search Popup Ready');
    }

    loadBankSampahData() {
        if (typeof json_Titik_bank_sampah_3 !== 'undefined') {
            this.bankSampahData = json_Titik_bank_sampah_3.features.map(feature => ({
                id: feature.id || Math.random().toString(36).substr(2, 9),
                name: feature.properties['Nama'] || 'Tidak Diketahui',
                address: feature.properties['Alamat'] || '',
                kecamatan: feature.properties['Kecamatan'] || '',
                kabupaten: feature.properties['Kabupaten/Kota'] || '',
                provinsi: feature.properties['Provinsi'] || '',
                longitude: feature.properties['Longitude'] || null,
                latitude: feature.properties['Latitude'] || null,
                geometry: feature.geometry,
                layer: feature
            }));
            console.log(`✅ Loaded ${this.bankSampahData.length} bank sampah data points`);
        } else {
            console.warn('❌ Data bank sampah tidak ditemukan');
        }
    }

    populateFilterOptions() {
        const kecamatanFilter = document.getElementById('kecamatanFilter');
        const kabupatenFilter = document.getElementById('kabupatenFilter');
        
        if (!kecamatanFilter || !kabupatenFilter) return;
        
        const kecamatanList = [...new Set(this.bankSampahData.map(item => item.kecamatan).filter(Boolean))].sort();
        const kabupatenList = [...new Set(this.bankSampahData.map(item => item.kabupaten).filter(Boolean))].sort();
        
        kecamatanList.forEach(kecamatan => {
            const option = document.createElement('option');
            option.value = kecamatan;
            option.textContent = kecamatan;
            kecamatanFilter.appendChild(option);
        });
        
        kabupatenList.forEach(kabupaten => {
            const option = document.createElement('option');
            option.value = kabupaten;
            option.textContent = kabupaten;
            kabupatenFilter.appendChild(option);
        });
    }

    setupEventListeners() {
        // Open modal
        const searchBtn = document.getElementById('searchPopupBtn');
        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                this.openModal();
            });
        }

        // Close modal
        const closeBtn = document.querySelector('.close-modal');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.closeModal();
            });
        }

        // Close modal when clicking outside
        if (this.modal) {
            this.modal.addEventListener('click', (e) => {
                if (e.target === this.modal) {
                    this.closeModal();
                }
            });
        }

        // Close with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal && this.modal.style.display === 'block') {
                this.closeModal();
            }
        });

        // Search functionality
        const searchBtn2 = document.getElementById('searchBtn');
        if (searchBtn2) {
            searchBtn2.addEventListener('click', () => {
                this.performSearch();
            });
        }

        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.performSearch();
            });

            searchInput.addEventListener('input', (e) => {
                if (e.target.value.length >= 2) {
                    this.performSearch();
                } else if (e.target.value.length === 0) {
                    this.resetResults();
                }
            });
        }

        // Reset button
        const resetBtn = document.getElementById('resetFilter');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                this.resetSearch();
            });
        }

        // Apply filter button
        const applyFilterBtn = document.getElementById('applyFilter');
        if (applyFilterBtn) {
            applyFilterBtn.addEventListener('click', () => {
                this.performSearch();
            });
        }

        // Radius slider
        const radiusSlider = document.getElementById('radiusSlider');
        if (radiusSlider) {
            radiusSlider.addEventListener('input', (e) => {
                const radiusValue = document.getElementById('radiusValue');
                if (radiusValue) {
                    radiusValue.textContent = `${e.target.value} km`;
                }
            });
        }

        // Use my location button
        const locationBtn = document.getElementById('useMyLocation');
        if (locationBtn) {
            locationBtn.addEventListener('click', () => {
                this.getUserLocation();
            });
        }

        // Filter changes
        const kecamatanFilter = document.getElementById('kecamatanFilter');
        if (kecamatanFilter) {
            kecamatanFilter.addEventListener('change', () => {
                this.performSearch();
            });
        }

        const kabupatenFilter = document.getElementById('kabupatenFilter');
        if (kabupatenFilter) {
            kabupatenFilter.addEventListener('change', () => {
                this.performSearch();
            });
        }
    }

    openModal() {
        if (this.modal) {
            this.modal.style.display = 'block';
            setTimeout(() => {
                const searchInput = document.getElementById('searchInput');
                if (searchInput) searchInput.focus();
            }, 100);
        }
    }

    closeModal() {
        if (this.modal) {
            this.modal.style.display = 'none';
        }
    }

    performSearch() {
        const searchInput = document.getElementById('searchInput');
        const kecamatanFilter = document.getElementById('kecamatanFilter');
        const kabupatenFilter = document.getElementById('kabupatenFilter');
        const radiusSlider = document.getElementById('radiusSlider');
        
        if (!searchInput || !kecamatanFilter || !kabupatenFilter || !radiusSlider) return;
        
        const searchTerm = searchInput.value.toLowerCase().trim();
        const kecamatan = kecamatanFilter.value;
        const kabupaten = kabupatenFilter.value;
        const radius = parseInt(radiusSlider.value);
        
        this.filteredResults = this.bankSampahData.filter(bank => {
            const matchesText = !searchTerm || 
                bank.name.toLowerCase().includes(searchTerm) ||
                bank.address.toLowerCase().includes(searchTerm);
            
            const matchesKecamatan = !kecamatan || bank.kecamatan === kecamatan;
            const matchesKabupaten = !kabupaten || bank.kabupaten === kabupaten;
            
            let matchesRadius = true;
            if (this.currentLocation && bank.latitude && bank.longitude) {
                const distance = this.calculateDistance(
                    this.currentLocation.lat, 
                    this.currentLocation.lng,
                    parseFloat(bank.latitude),
                    parseFloat(bank.longitude)
                );
                matchesRadius = distance <= radius;
            }
            
            return matchesText && matchesKecamatan && matchesKabupaten && matchesRadius;
        });
        
        this.displayResults();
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

    displayResults() {
        const resultsList = document.getElementById('resultsList');
        const resultCount = document.getElementById('resultCount');
        
        if (!resultsList || !resultCount) return;
        
        resultsList.innerHTML = '';
        resultCount.textContent = this.filteredResults.length;
        
        if (this.filteredResults.length === 0) {
            const noResults = document.createElement('div');
            noResults.className = 'result-item';
            noResults.innerHTML = '<div class="result-name">Tidak ada hasil ditemukan</div>';
            resultsList.appendChild(noResults);
            return;
        }
        
        this.filteredResults.forEach(result => {
            const resultItem = document.createElement('div');
            resultItem.className = 'result-item';
            
            let distanceInfo = '';
            if (this.currentLocation && result.latitude && result.longitude) {
                const distance = this.calculateDistance(
                    this.currentLocation.lat,
                    this.currentLocation.lng,
                    parseFloat(result.latitude),
                    parseFloat(result.longitude)
                );
                distanceInfo = `<div class="result-distance">${distance.toFixed(1)} km</div>`;
            }
            
            resultItem.innerHTML = `
                <div class="result-name">${result.name}</div>
                <div class="result-details">${result.kecamatan}, ${result.kabupaten}</div>
                ${distanceInfo}
            `;
            
            resultItem.addEventListener('click', () => {
                this.selectResult(result);
            });
            
            resultsList.appendChild(resultItem);
        });
    }

    selectResult(result) {
        this.closeModal();
        
        if (result.geometry && result.geometry.coordinates && typeof map !== 'undefined') {
            const [lng, lat] = result.geometry.coordinates;
            map.setView([lat, lng], 15);
            
            if (typeof cluster_Titik_bank_sampah_3 !== 'undefined') {
                const layers = cluster_Titik_bank_sampah_3.getLayers();
                const targetLayer = layers.find(layer => {
                    const feature = layer.feature;
                    return feature && feature.properties && feature.properties['Nama'] === result.name;
                });
                
                if (targetLayer) {
                    setTimeout(() => {
                        targetLayer.openPopup();
                    }, 500);
                }
            }
        }
    }

    resetResults() {
        this.filteredResults = [];
        this.displayResults();
    }

    resetSearch() {
        const searchInput = document.getElementById('searchInput');
        const kecamatanFilter = document.getElementById('kecamatanFilter');
        const kabupatenFilter = document.getElementById('kabupatenFilter');
        const radiusSlider = document.getElementById('radiusSlider');
        const radiusValue = document.getElementById('radiusValue');
        
        if (searchInput) searchInput.value = '';
        if (kecamatanFilter) kecamatanFilter.value = '';
        if (kabupatenFilter) kabupatenFilter.value = '';
        if (radiusSlider) radiusSlider.value = 10;
        if (radiusValue) radiusValue.textContent = '10 km';
        
        this.currentLocation = null;
        this.resetResults();
    }

    getUserLocation() {
        if (!navigator.geolocation) {
            alert('Geolocation tidak didukung oleh browser Anda');
            return;
        }
        
        const locationBtn = document.getElementById('useMyLocation');
        if (locationBtn) {
            locationBtn.textContent = 'Mendapatkan lokasi...';
            locationBtn.disabled = true;
        }
        
        navigator.geolocation.getCurrentPosition(
            (position) => {
                this.currentLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                
                if (locationBtn) {
                    locationBtn.textContent = '📍 Lokasi Didapatkan';
                    locationBtn.disabled = false;
                }
                
                this.performSearch();
                
                if (window.nearestBanks) {
                    window.nearestBanks.currentLocation = this.currentLocation;
                    window.nearestBanks.calculateNearestBanks();
                }
                
                setTimeout(() => {
                    if (locationBtn) {
                        locationBtn.textContent = '📍 Gunakan Lokasi Saya';
                    }
                }, 2000);
            },
            (error) => {
                console.error('Error getting location:', error);
                alert('Gagal mendapatkan lokasi. Pastikan Anda mengizinkan akses lokasi.');
                
                if (locationBtn) {
                    locationBtn.textContent = '📍 Gunakan Lokasi Saya';
                    locationBtn.disabled = false;
                }
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 60000
            }
        );
    }
}

// === NEAREST BANKS FEATURE ===
class NearestBanks {
    constructor() {
        this.bankSampahData = [];
        this.currentLocation = null;
        this.nearestBanks = [];
        this.init();
    }

    init() {
        this.loadBankData();
        this.setupEventListeners();
        console.log('📍 Nearest Banks Feature Ready');
    }

    loadBankData() {
        if (typeof json_Titik_bank_sampah_3 !== 'undefined') {
            this.bankSampahData = json_Titik_bank_sampah_3.features.map(feature => ({
                id: feature.id || Math.random().toString(36).substr(2, 9),
                name: feature.properties['Nama'] || 'Tidak Diketahui',
                address: feature.properties['Alamat'] || '',
                kecamatan: feature.properties['Kecamatan'] || '',
                kabupaten: feature.properties['Kabupaten/Kota'] || '',
                provinsi: feature.properties['Provinsi'] || '',
                longitude: feature.properties['Longitude'] ? parseFloat(feature.properties['Longitude']) : null,
                latitude: feature.properties['Latitude'] ? parseFloat(feature.properties['Latitude']) : null,
                geometry: feature.geometry,
                layer: feature
            })).filter(bank => bank.latitude && bank.longitude);
            
            console.log(`📍 Loaded ${this.bankSampahData.length} bank sampah with valid coordinates`);
        } else {
            console.warn('❌ Data bank sampah tidak ditemukan');
        }
    }

    setupEventListeners() {
        const refreshBtn = document.getElementById('refreshNearest');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => {
                this.getUserLocation();
            });
        }
    }

    getUserLocation() {
        if (!navigator.geolocation) {
            this.updateLocationStatus('Geolocation tidak didukung browser', 'error');
            return;
        }

        const refreshBtn = document.getElementById('refreshNearest');
        if (refreshBtn) {
            refreshBtn.disabled = true;
            refreshBtn.innerHTML = '⏳';
        }
        
        this.updateLocationStatus('Mendapatkan lokasi Anda...', 'loading');

        navigator.geolocation.getCurrentPosition(
            (position) => {
                this.currentLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                
                if (refreshBtn) {
                    refreshBtn.disabled = false;
                    refreshBtn.innerHTML = '🔄';
                }
                
                this.updateLocationStatus('Lokasi ditemukan! Menghitung jarak...', 'success');
                
                setTimeout(() => {
                    this.calculateNearestBanks();
                }, 500);
            },
            (error) => {
                if (refreshBtn) {
                    refreshBtn.disabled = false;
                    refreshBtn.innerHTML = '🔄';
                }
                
                let errorMessage = 'Gagal mendapatkan lokasi';
                switch(error.code) {
                    case error.PERMISSION_DENIED:
                        errorMessage = 'Akses lokasi ditolak. Izinkan akses lokasi di browser';
                        break;
                    case error.POSITION_UNAVAILABLE:
                        errorMessage = 'Informasi lokasi tidak tersedia';
                        break;
                    case error.TIMEOUT:
                        errorMessage = 'Timeout saat mengambil lokasi';
                        break;
                }
                
                this.updateLocationStatus(errorMessage, 'error');
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 60000
            }
        );
    }

    calculateNearestBanks() {
        if (!this.currentLocation || this.bankSampahData.length === 0) {
            this.updateLocationStatus('Data tidak tersedia', 'error');
            return;
        }

        const banksWithDistance = this.bankSampahData.map(bank => {
            const distance = this.calculateDistance(
                this.currentLocation.lat,
                this.currentLocation.lng,
                bank.latitude,
                bank.longitude
            );
            
            return {
                ...bank,
                distance: distance
            };
        });

        this.nearestBanks = banksWithDistance
            .sort((a, b) => a.distance - b.distance)
            .slice(0, 10);

        this.displayNearestBanks();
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

    displayNearestBanks() {
        const listContainer = document.getElementById('nearestBanksList');
        const statusElement = document.getElementById('locationStatus');

        if (!listContainer || !statusElement) return;

        if (this.nearestBanks.length === 0) {
            statusElement.textContent = 'Tidak ada bank sampah ditemukan';
            listContainer.style.display = 'none';
            return;
        }

        statusElement.style.display = 'none';
        listContainer.style.display = 'block';
        listContainer.innerHTML = '';

        this.nearestBanks.forEach((bank, index) => {
            const bankItem = document.createElement('div');
            bankItem.className = `nearest-bank-item rank-${index + 1}`;
            
            bankItem.innerHTML = `
                <div class="bank-rank">${index + 1}</div>
                <div class="bank-name">${bank.name}</div>
                <div class="bank-distance">${bank.distance.toFixed(2)} km dari lokasi Anda</div>
                <div class="bank-location">${bank.kecamatan}, ${bank.kabupaten}</div>
            `;

            bankItem.addEventListener('click', () => {
                this.zoomToBank(bank);
            });

            listContainer.appendChild(bankItem);
        });

        this.updateLocationStatus(`Menampilkan ${this.nearestBanks.length} bank terdekat`, 'success');
    }

    zoomToBank(bank) {
        // Close modal if open
        const searchModal = document.getElementById('searchModal');
        if (searchModal && searchModal.style.display === 'block') {
            searchModal.style.display = 'none';
        }

        // Zoom to the bank location
        if (typeof map !== 'undefined') {
            map.setView([bank.latitude, bank.longitude], 15);

            // Simple popup creation
            setTimeout(() => {
                const popupContent = `
                    <div class="custom-popup">
                        <h3>${bank.name}</h3>
                        <p><strong>Alamat:</strong> ${bank.address}</p>
                        <p><strong>Kecamatan:</strong> ${bank.kecamatan}</p>
                        <p><strong>Kabupaten:</strong> ${bank.kabupaten}</p>
                        <p><strong>Jarak:</strong> ${bank.distance.toFixed(2)} km</p>
                        <p><em>Bank sampah terdekat #${this.nearestBanks.findIndex(b => b.id === bank.id) + 1}</em></p>
                    </div>
                `;
                
                L.popup()
                    .setLatLng([bank.latitude, bank.longitude])
                    .setContent(popupContent)
                    .openOn(map);
            }, 500);
        }

        // Show notification
        this.showNotification(`Menampilkan: ${bank.name}`);
    }

    updateLocationStatus(message, type = 'info') {
        const statusElement = document.getElementById('locationStatus');
        if (!statusElement) return;
        
        statusElement.textContent = message;
        statusElement.style.display = 'block';
        
        statusElement.style.color = '';
        statusElement.style.fontWeight = '';
        
        switch(type) {
            case 'loading':
                statusElement.style.color = '#fbbf24';
                break;
            case 'success':
                statusElement.style.color = '#34d399';
                statusElement.style.fontWeight = 'bold';
                break;
            case 'error':
                statusElement.style.color = '#f87171';
                break;
        }
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: rgba(52, 211, 153, 0.9);
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            z-index: 10000;
            font-size: 14px;
            font-weight: bold;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            animation: slideInRight 0.3s ease;
        `;
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// === LEGEND FEATURE ===
class MapLegend {
    constructor() {
        this.isMinimized = false;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadState();
        console.log('🗺️ Comprehensive Legend Ready');
    }

    setupEventListeners() {
        const toggleBtn = document.getElementById('legendToggle');
        const legendHeader = document.querySelector('.legend-header');

        if (toggleBtn) {
            toggleBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.toggleMinimize();
            });
        }

        if (legendHeader) {
            legendHeader.addEventListener('click', (e) => {
                if (e.target === legendHeader || e.target.classList.contains('legend-title') || e.target.tagName === 'H4') {
                    this.toggleMinimize();
                }
            });
        }
    }

    toggleMinimize() {
        this.isMinimized = !this.isMinimized;
        this.updateUI();
        this.saveState();
    }

    updateUI() {
        const legendContainer = document.querySelector('.legend-container');
        const toggleBtn = document.getElementById('legendToggle');
        const legendContent = document.getElementById('legendContent');

        if (legendContainer && toggleBtn && legendContent) {
            if (this.isMinimized) {
                legendContainer.classList.add('minimized');
                toggleBtn.textContent = '+';
                toggleBtn.title = 'Maximize legend';
                legendContent.style.display = 'none';
            } else {
                legendContainer.classList.remove('minimized');
                toggleBtn.textContent = '−';
                toggleBtn.title = 'Minimize legend';
                legendContent.style.display = 'block';
            }
        }
    }

    saveState() {
        try {
            localStorage.setItem('mapLegendMinimized', this.isMinimized);
        } catch (e) {
            console.warn('Could not save to localStorage:', e);
        }
    }

    loadState() {
        try {
            const savedState = localStorage.getItem('mapLegendMinimized');
            if (savedState !== null) {
                this.isMinimized = JSON.parse(savedState);
                this.updateUI();
            }
        } catch (e) {
            console.warn('Could not load from localStorage:', e);
        }
    }
}

// === CHART.JS UNTUK SIDEBAR ===
function initializeChart() {
    if (typeof json_Titik_bank_sampah_3 === "undefined") {
        console.error("Data titik bank sampah belum dimuat.");
        return;
    }

    const features = json_Titik_bank_sampah_3.features;
    const kabCount = {};

    features.forEach(f => {
        const kab = (f.properties["Kabupaten/Kota"] || "Tidak diketahui").trim();
        kabCount[kab] = (kabCount[kab] || 0) + 1;
    });

    const top5 = Object.entries(kabCount).sort((a,b)=>b[1]-a[1]).slice(0,5);
    const labels = top5.map(e=>e[0]);
    const values = top5.map(e=>e[1]);

    const ctx = document.getElementById("sidebarChart");
    if (!ctx) return;
    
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

// === INITIALIZATION FUNCTIONS ===
function initializeSearchPopup() {
    if (document.getElementById('searchModal')) {
        window.accurateSearchPopup = new AccurateSearchPopup();
        console.log('✅ Search Popup Initialized');
    }
}

function initializeNearestBanks() {
    if (document.getElementById('nearestBanksList')) {
        window.nearestBanks = new NearestBanks();
        console.log('✅ Nearest Banks Initialized');
    }
}

function initializeLegend() {
    const legendContainer = document.querySelector('.legend-container');
    if (legendContainer) {
        window.mapLegend = new MapLegend();
        console.log('✅ Legend Initialized');
    }
}

// === START EVERYTHING ===
// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes pulse {
        0% { 
            transform: scale(1); 
            box-shadow: 0 0 0 0 rgba(52, 152, 219, 0.7); 
        }
        70% { 
            transform: scale(1.05); 
            box-shadow: 0 0 0 6px rgba(52, 152, 219, 0); 
        }
        100% { 
            transform: scale(1); 
            box-shadow: 0 0 0 0 rgba(52, 152, 219, 0); 
        }
    }
    
    .custom-popup {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        max-width: 250px;
    }
    
    .custom-popup h3 {
        margin: 0 0 8px 0;
        color: #0f766e;
        font-size: 16px;
        font-weight: 600;
        border-bottom: 2px solid #10b981;
        padding-bottom: 5px;
    }
    
    .custom-popup p {
        margin: 4px 0;
        font-size: 13px;
        line-height: 1.4;
    }
    
    .custom-popup strong {
        color: #475569;
    }
    
    .custom-popup em {
        color: #64748b;
        font-size: 12px;
    }
`;
document.head.appendChild(style);

// Start initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeAllFeatures);
} else {
    initializeAllFeatures();
}

function initializeMarkerCounter() {
    const updateAllStats = () => {
        if (typeof json_Titik_bank_sampah_3 !== 'undefined') {
            try {
                const features = json_Titik_bank_sampah_3.features;
                
                // 1. Total bank sampah
                const total = features.length;
                document.getElementById('totalMarkers').textContent = total;
                
                // 2. Jumlah kabupaten
                const kabupatenSet = new Set();
                features.forEach(feature => {
                    const kab = feature.properties['Kabupaten/Kota'] || 'Tidak Diketahui';
                    kabupatenSet.add(kab);
                });
                const kabupatenCount = kabupatenSet.size;
                document.getElementById('kabupatenCount').textContent = kabupatenCount;
                
                // 3. Rata-rata bank sampah per kabupaten
               // 3. Rata-rata bank sampah per kabupaten (DIBULATKAN)
const averagePerKabupaten = Math.round(total / kabupatenCount);
document.getElementById('visibleMarkers').textContent = averagePerKabupaten;
                
            } catch (err) {
                console.warn('Gagal update statistics:', err);
            }
        }
    };

    updateAllStats();
}
function onEachFeature(feature, layer) {
    if (feature.properties) {
        const props = feature.properties;

        const popupContent = `
        <div class="popup-wrapper">
            <h3 class="popup-title">${props.Nama || "Bank Sampah Tidak Diketahui"}</h3>
            <div class="popup-section">
                <p><span class="popup-label">📍 Alamat:</span> ${props.Alamat || "-"}</p>
                <p><span class="popup-label">🏘️ Kecamatan:</span> ${props.Kecamatan || "-"}</p>
                <p><span class="popup-label">🏙️ Kabupaten/Kota:</span> ${props.Kabupaten || "-"}</p>
                <p><span class="popup-label">🗺️ Provinsi:</span> ${props.Provinsi || "-"}</p>
            </div>
            <div class="popup-coordinates">
                <span>🌐 Koordinat:</span>
                <code>${feature.geometry.coordinates[1].toFixed(5)}, ${feature.geometry.coordinates[0].toFixed(5)}</code>
            </div>
        </div>
        `;

        layer.bindPopup(popupContent, { className: 'popup-bank-sampah' });
    }
}

function onEachFeature(feature, layer) {
    if (feature.properties) {
        let props = feature.properties;

        // Hilangkan field yang tidak ingin ditampilkan
        delete props.path;
        delete props.file;
        delete props.shape;
        delete props.source;

        // Tampilkan hanya data penting dalam format rapi
        let popupContent = `
        <div class="popup-container">
            <h3>${props.Nama || "Nama Tidak Diketahui"}</h3>
            <div class="popup-item"><b>Alamat:</b> ${props.Alamat || "-"}</div>
            <div class="popup-item"><b>Kecamatan:</b> ${props.Kecamatan || "-"}</div>
            <div class="popup-item"><b>Kabupaten/Kota:</b> ${props.Kabupaten || "-"}</div>
            <div class="popup-item"><b>Provinsi:</b> ${props.Provinsi || "-"}</div>
            <div class="popup-coord">
                <span>Koordinat: ${feature.geometry.coordinates[1].toFixed(5)}, ${feature.geometry.coordinates[0].toFixed(5)}</span>
            </div>
        </div>
        `;
        layer.bindPopup(popupContent, { className: 'custom-popup' });
    }
}
