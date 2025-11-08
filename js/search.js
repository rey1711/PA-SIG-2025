class AccurateSearchPopup {
    constructor() {
        this.modal = document.getElementById('searchModal');
        this.bankSampahData = [];
        this.filteredResults = [];
        this.currentLocation = null;
        this.radiusCircle = null;
        this.init();
    }

    init() {
        this.loadBankSampahData();
        this.setupEventListeners();
        this.populateFilterOptions();
        console.log('🔍 Search System Initialized');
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
                layer: feature,
                properties: feature.properties
            }));
            console.log(`✅ Loaded ${this.bankSampahData.length} bank sampah data points`);
        } else {
            console.warn('❌ Data bank sampah tidak ditemukan');
            // Fallback data untuk demo
            this.bankSampahData = this.getDemoData();
        }
    }

    getDemoData() {
        return [
            {
                id: '1',
                name: 'Bank Sampah Hijau Lestari',
                address: 'Jl. Merdeka No. 123',
                kecamatan: 'Sukasari',
                kabupaten: 'Bandung',
                provinsi: 'Jawa Barat',
                longitude: 107.6100,
                latitude: -6.9100
            },
            {
                id: '2', 
                name: 'Bank Sampah Berseri',
                address: 'Jl. Gatot Subroto No. 45',
                kecamatan: 'Coblong',
                kabupaten: 'Bandung', 
                provinsi: 'Jawa Barat',
                longitude: 107.6200,
                latitude: -6.8900
            }
        ];
    }

    populateFilterOptions() {
        const kecamatanFilter = document.getElementById('kecamatanFilter');
        const kabupatenFilter = document.getElementById('kabupatenFilter');
        
        if (!kecamatanFilter || !kabupatenFilter) return;

        // Get unique values
        const kecamatanList = [...new Set(this.bankSampahData.map(item => item.kecamatan).filter(Boolean))].sort();
        const kabupatenList = [...new Set(this.bankSampahData.map(item => item.kabupaten).filter(Boolean))].sort();
        
        // Populate kecamatan dropdown
        kecamatanList.forEach(kecamatan => {
            const option = document.createElement('option');
            option.value = kecamatan;
            option.textContent = kecamatan;
            kecamatanFilter.appendChild(option);
        });
        
        // Populate kabupaten dropdown
        kabupatenList.forEach(kabupaten => {
            const option = document.createElement('option');
            option.value = kabupaten;
            option.textContent = kabupaten;
            kabupatenFilter.appendChild(option);
        });
    }

    setupEventListeners() {
        // Open modal
        document.getElementById('searchPopupBtn').addEventListener('click', () => {
            this.openModal();
        });

        // Close modal
        document.querySelector('.close-modal').addEventListener('click', () => {
            this.closeModal();
        });

        // Close modal when clicking outside
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.closeModal();
            }
        });

        // Close with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.style.display === 'block') {
                this.closeModal();
            }
        });

        // Search functionality
        document.getElementById('searchBtn').addEventListener('click', () => {
            this.performSearch();
        });

        document.getElementById('searchInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.performSearch();
        });

        // Real-time search as user types
        document.getElementById('searchInput').addEventListener('input', (e) => {
            if (e.target.value.length >= 2) {
                this.performSearch();
            } else if (e.target.value.length === 0) {
                this.resetResults();
            }
        });

        // Reset button
        document.getElementById('resetFilter').addEventListener('click', () => {
            this.resetSearch();
        });

        // Apply filter button
        document.getElementById('applyFilter').addEventListener('click', () => {
            this.performSearch();
        });

        // Radius slider
        document.getElementById('radiusSlider').addEventListener('input', (e) => {
            document.getElementById('radiusValue').textContent = `${e.target.value} km`;
            if (this.currentLocation) {
                this.updateRadiusCircle(e.target.value);
            }
        });

        // Use my location button
        document.getElementById('useMyLocation').addEventListener('click', () => {
            this.getUserLocation();
        });

        // Filter changes
        document.getElementById('kecamatanFilter').addEventListener('change', () => {
            this.performSearch();
        });

        document.getElementById('kabupatenFilter').addEventListener('change', () => {
            this.performSearch();
        });
    }

    openModal() {
        this.modal.style.display = 'block';
        setTimeout(() => {
            document.getElementById('searchInput').focus();
        }, 100);
    }

    closeModal() {
        this.modal.style.display = 'none';
        this.clearRadiusCircle();
    }

    performSearch() {
        const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
        const kecamatan = document.getElementById('kecamatanFilter').value;
        const kabupaten = document.getElementById('kabupatenFilter').value;
        const radius = parseInt(document.getElementById('radiusSlider').value);
        
        this.filteredResults = this.bankSampahData.filter(bank => {
            // Text search in name and address
            const matchesText = !searchTerm || 
                bank.name.toLowerCase().includes(searchTerm) ||
                bank.address.toLowerCase().includes(searchTerm) ||
                bank.kecamatan.toLowerCase().includes(searchTerm);
            
            // Filter by kecamatan
            const matchesKecamatan = !kecamatan || bank.kecamatan === kecamatan;
            
            // Filter by kabupaten
            const matchesKabupaten = !kabupaten || bank.kabupaten === kabupaten;
            
            // Filter by radius if location is available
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
            
            // Calculate distance if location is available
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
                <div class="result-details">${result.address}</div>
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
        // Close modal
        this.closeModal();
        
        // Zoom to the selected bank sampah
        if (result.latitude && result.longitude) {
            const lat = parseFloat(result.latitude);
            const lng = parseFloat(result.longitude);
            
            map.setView([lat, lng], 15);
            
            // Try to find and open popup
            this.highlightBankSampah(result);
            
            // Show notification
            if (window.app && window.app.showNotification) {
                window.app.showNotification(`Menampilkan ${result.name}`, 'success');
            }
        }
    }

    highlightBankSampah(result) {
        // Cari layer yang sesuai dengan bank sampah yang dipilih
        if (typeof cluster_Titik_bank_sampah_3 !== 'undefined') {
            const layers = cluster_Titik_bank_sampah_3.getLayers();
            
            const targetLayer = layers.find(layer => {
                const feature = layer.feature;
                if (feature && feature.properties) {
                    return feature.properties['Nama'] === result.name;
                }
                return false;
            });
            
            if (targetLayer) {
                // Buka popup jika ada
                if (targetLayer.getPopup) {
                    targetLayer.openPopup();
                }
                
                // Highlight marker
                if (targetLayer.setIcon) {
                    const originalIcon = targetLayer.options.icon;
                    const highlightIcon = L.icon({
                        iconUrl: 'markers/Titik_bank_sampah_3_highlight.svg',
                        iconSize: [25, 25]
                    });
                    
                    targetLayer.setIcon(highlightIcon);
                    
                    // Kembalikan ke icon asli setelah 3 detik
                    setTimeout(() => {
                        targetLayer.setIcon(originalIcon);
                    }, 3000);
                }
            }
        }
    }

    resetResults() {
        this.filteredResults = [];
        this.displayResults();
    }

    resetSearch() {
        document.getElementById('searchInput').value = '';
        document.getElementById('kecamatanFilter').value = '';
        document.getElementById('kabupatenFilter').value = '';
        document.getElementById('radiusSlider').value = 10;
        document.getElementById('radiusValue').textContent = '10 km';
        this.currentLocation = null;
        this.clearRadiusCircle();
        this.resetResults();
        
        if (window.app && window.app.showNotification) {
            window.app.showNotification('Pencarian direset', 'success');
        }
    }

    getUserLocation() {
        if (!navigator.geolocation) {
            alert('Geolocation tidak didukung oleh browser Anda');
            return;
        }
        
        const locationBtn = document.getElementById('useMyLocation');
        locationBtn.textContent = 'Mendapatkan lokasi...';
        locationBtn.disabled = true;
        
        navigator.geolocation.getCurrentPosition(
            (position) => {
                this.currentLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                
                // Draw radius circle
                this.drawRadiusCircle(this.currentLocation, parseInt(document.getElementById('radiusSlider').value));
                
                locationBtn.textContent = '📍 Lokasi Didapatkan';
                locationBtn.disabled = false;
                
                // Perform search with new location
                this.performSearch();
                
                // Show success message
                if (window.app && window.app.showNotification) {
                    window.app.showNotification('Lokasi berhasil didapatkan', 'success');
                }
                
                // Reset button text after 2 seconds
                setTimeout(() => {
                    locationBtn.textContent = '📍 Gunakan Lokasi Saya';
                }, 2000);
            },
            (error) => {
                console.error('Error getting location:', error);
                let errorMessage = 'Gagal mendapatkan lokasi.';
                
                switch(error.code) {
                    case error.PERMISSION_DENIED:
                        errorMessage = 'Akses lokasi ditolak. Izinkan akses lokasi di pengaturan browser.';
                        break;
                    case error.POSITION_UNAVAILABLE:
                        errorMessage = 'Informasi lokasi tidak tersedia.';
                        break;
                    case error.TIMEOUT:
                        errorMessage = 'Permintaan lokasi timeout.';
                        break;
                }
                
                alert(errorMessage);
                locationBtn.textContent = '📍 Gunakan Lokasi Saya';
                locationBtn.disabled = false;
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 60000
            }
        );
    }

    drawRadiusCircle(center, radiusKm) {
        this.clearRadiusCircle();
        
        this.radiusCircle = L.circle(center, {
            color: '#10b981',
            fillColor: '#10b981',
            fillOpacity: 0.1,
            radius: radiusKm * 1000
        }).addTo(map);
        
        // Also add a marker for user location
        this.userLocationMarker = L.marker(center, {
            icon: L.divIcon({
                className: 'user-location-marker',
                html: '📍',
                iconSize: [20, 20]
            })
        }).addTo(map).bindPopup('Lokasi Anda');
    }

    updateRadiusCircle(radiusKm) {
        if (this.radiusCircle && this.currentLocation) {
            this.radiusCircle.setRadius(radiusKm * 1000);
        }
    }

    clearRadiusCircle() {
        if (this.radiusCircle) {
            map.removeLayer(this.radiusCircle);
            this.radiusCircle = null;
        }
        if (this.userLocationMarker) {
            map.removeLayer(this.userLocationMarker);
            this.userLocationMarker = null;
        }
    }

    // Public methods untuk akses dari luar
    getFilteredResults() {
        return this.filteredResults;
    }

    getBankSampahData() {
        return this.bankSampahData;
    }
}