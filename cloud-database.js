// Cloud Database Manager for 5 TR Moviez
// This replaces localStorage with Firebase for cross-device sync

class CloudDatabase {
    constructor() {
        this.isFirebaseEnabled = false;
        this.fallbackToLocal = true;
        this.initFirebase();
    }

    async initFirebase() {
        try {
            if (window.firebaseDatabase) {
                this.db = window.firebaseDatabase.database;
                this.isFirebaseEnabled = true;
                console.log('Firebase connected successfully');
            } else {
                console.log('Firebase not configured, using localStorage fallback');
            }
        } catch (error) {
            console.log('Firebase initialization failed:', error);
            this.isFirebaseEnabled = false;
        }
    }

    // Movies Management
    async saveMovies(movies) {
        if (this.isFirebaseEnabled) {
            try {
                await window.firebaseDatabase.set(
                    window.firebaseDatabase.ref(this.db, 'movies'),
                    movies
                );
                console.log('Movies saved to cloud');
            } catch (error) {
                console.error('Failed to save to cloud:', error);
                this.saveToLocal('movies', movies);
            }
        } else {
            this.saveToLocal('movies', movies);
        }
    }

    async loadMovies() {
        if (this.isFirebaseEnabled) {
            try {
                const snapshot = await window.firebaseDatabase.get(
                    window.firebaseDatabase.ref(this.db, 'movies')
                );
                if (snapshot.exists()) {
                    console.log('Movies loaded from cloud');
                    return snapshot.val();
                } else {
                    console.log('No movies found in cloud, using local data');
                    return this.loadFromLocal('movies');
                }
            } catch (error) {
                console.error('Failed to load from cloud:', error);
                return this.loadFromLocal('movies');
            }
        } else {
            return this.loadFromLocal('movies');
        }
    }

    // Banner Management
    async saveBanner(banner) {
        if (this.isFirebaseEnabled) {
            try {
                await window.firebaseDatabase.set(
                    window.firebaseDatabase.ref(this.db, 'banner'),
                    banner
                );
                console.log('Banner saved to cloud');
            } catch (error) {
                console.error('Failed to save banner to cloud:', error);
                this.saveToLocal('banner', banner);
            }
        } else {
            this.saveToLocal('banner', banner);
        }
    }

    async loadBanner() {
        if (this.isFirebaseEnabled) {
            try {
                const snapshot = await window.firebaseDatabase.get(
                    window.firebaseDatabase.ref(this.db, 'banner')
                );
                if (snapshot.exists()) {
                    console.log('Banner loaded from cloud');
                    return snapshot.val();
                } else {
                    return this.loadFromLocal('banner');
                }
            } catch (error) {
                console.error('Failed to load banner from cloud:', error);
                return this.loadFromLocal('banner');
            }
        } else {
            return this.loadFromLocal('banner');
        }
    }

    // Download Stats Management
    async saveDownloadStats(stats) {
        if (this.isFirebaseEnabled) {
            try {
                await window.firebaseDatabase.set(
                    window.firebaseDatabase.ref(this.db, 'downloadStats'),
                    stats
                );
                console.log('Stats saved to cloud');
            } catch (error) {
                console.error('Failed to save stats to cloud:', error);
                this.saveToLocal('downloadStats', stats);
            }
        } else {
            this.saveToLocal('downloadStats', stats);
        }
    }

    async loadDownloadStats() {
        if (this.isFirebaseEnabled) {
            try {
                const snapshot = await window.firebaseDatabase.get(
                    window.firebaseDatabase.ref(this.db, 'downloadStats')
                );
                if (snapshot.exists()) {
                    console.log('Stats loaded from cloud');
                    return snapshot.val();
                } else {
                    return this.loadFromLocal('downloadStats');
                }
            } catch (error) {
                console.error('Failed to load stats from cloud:', error);
                return this.loadFromLocal('downloadStats');
            }
        } else {
            return this.loadFromLocal('downloadStats');
        }
    }

    // Settings Management
    async saveSettings(settings) {
        if (this.isFirebaseEnabled) {
            try {
                await window.firebaseDatabase.set(
                    window.firebaseDatabase.ref(this.db, 'settings'),
                    settings
                );
                console.log('Settings saved to cloud');
            } catch (error) {
                console.error('Failed to save settings to cloud:', error);
                this.saveToLocal('adminSettings', settings);
            }
        } else {
            this.saveToLocal('adminSettings', settings);
        }
    }

    async loadSettings() {
        if (this.isFirebaseEnabled) {
            try {
                const snapshot = await window.firebaseDatabase.get(
                    window.firebaseDatabase.ref(this.db, 'settings')
                );
                if (snapshot.exists()) {
                    console.log('Settings loaded from cloud');
                    return snapshot.val();
                } else {
                    return this.loadFromLocal('adminSettings');
                }
            } catch (error) {
                console.error('Failed to load settings from cloud:', error);
                return this.loadFromLocal('adminSettings');
            }
        } else {
            return this.loadFromLocal('adminSettings');
        }
    }

    // Local Storage Fallback Methods
    saveToLocal(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
        } catch (error) {
            console.error('Failed to save to localStorage:', error);
        }
    }

    loadFromLocal(key) {
        try {
            const stored = localStorage.getItem(key);
            return stored ? JSON.parse(stored) : null;
        } catch (error) {
            console.error('Failed to load from localStorage:', error);
            return null;
        }
    }

    // Real-time sync (listen for changes)
    async setupRealtimeSync(callback) {
        if (this.isFirebaseEnabled) {
            try {
                // Listen for movies changes
                window.firebaseDatabase.onValue(
                    window.firebaseDatabase.ref(this.db, 'movies'),
                    (snapshot) => {
                        if (snapshot.exists()) {
                            console.log('Movies updated from cloud');
                            callback('movies', snapshot.val());
                        }
                    }
                );

                // Listen for banner changes
                window.firebaseDatabase.onValue(
                    window.firebaseDatabase.ref(this.db, 'banner'),
                    (snapshot) => {
                        if (snapshot.exists()) {
                            console.log('Banner updated from cloud');
                            callback('banner', snapshot.val());
                        }
                    }
                );

                // Listen for stats changes
                window.firebaseDatabase.onValue(
                    window.firebaseDatabase.ref(this.db, 'downloadStats'),
                    (snapshot) => {
                        if (snapshot.exists()) {
                            console.log('Stats updated from cloud');
                            callback('downloadStats', snapshot.val());
                        }
                    }
                );

                console.log('Real-time sync enabled');
            } catch (error) {
                console.error('Failed to setup real-time sync:', error);
            }
        }
    }

    // Get connection status
    getStatus() {
        return {
            isFirebaseEnabled: this.isFirebaseEnabled,
            fallbackToLocal: this.fallbackToLocal
        };
    }
}

// Create global instance
window.cloudDB = new CloudDatabase();
