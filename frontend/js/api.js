/**
 * API Service Layer
 * Handles all communication with the backend API
 */

const API_BASE_URL = 'http://localhost:3000/api';
let authToken = localStorage.getItem('fitTrackToken') || null;

const api = {
    // Helper function for API calls
    async request(endpoint, options = {}) {
        const url = `${API_BASE_URL}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...(authToken && { 'Authorization': `Bearer ${authToken}` })
            },
            ...options
        };
        
        if (options.body && typeof options.body === 'object') {
            config.body = JSON.stringify(options.body);
        }
        
        try {
            const response = await fetch(url, config);
            const data = await response.json();
            
            if (!response.ok) {
                throw new Error(data.error || 'Request failed');
            }
            
            return data;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    },
    
    // Authentication
    async register(userData) {
        return this.request('/register', {
            method: 'POST',
            body: userData
        });
    },
    
    async login(email, password) {
        return this.request('/login', {
            method: 'POST',
            body: { email, password }
        });
    },
    
    // Food
    async addFood(foodData) {
        return this.request('/food', {
            method: 'POST',
            body: foodData
        });
    },
    
    async getFoodLogs(date) {
        const endpoint = date ? `/food/${date}` : '/food';
        return this.request(endpoint, { method: 'GET' });
    },
    
    async deleteFood(id) {
        return this.request(`/food/${id}`, { method: 'DELETE' });
    },
    
    // Water
    async addWater(waterData) {
        return this.request('/water', {
            method: 'POST',
            body: waterData
        });
    },
    
    async getWaterLogs(date) {
        const endpoint = date ? `/water/${date}` : '/water';
        return this.request(endpoint, { method: 'GET' });
    },
    
    async deleteWater(id) {
        return this.request(`/water/${id}`, { method: 'DELETE' });
    },
    
    // Exercise
    async addExercise(exerciseData) {
        return this.request('/exercise', {
            method: 'POST',
            body: exerciseData
        });
    },
    
    async getExerciseLogs(date) {
        const endpoint = date ? `/exercise/${date}` : '/exercise';
        return this.request(endpoint, { method: 'GET' });
    },
    
    async deleteExercise(id) {
        return this.request(`/exercise/${id}`, { method: 'DELETE' });
    },
    
    // Summary
    async getSummary(date) {
        const endpoint = date ? `/summary/${date}` : '/summary';
        return this.request(endpoint, { method: 'GET' });
    },
    
    // Profile
    async getProfile() {
        return this.request('/profile', { method: 'GET' });
    },
    
    async updateProfile(profileData) {
        return this.request('/profile', {
            method: 'PUT',
            body: profileData
        });
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
}

