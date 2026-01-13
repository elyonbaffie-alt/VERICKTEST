// Updated authentication for API integration

class AuthAPI {
    constructor() {
        this.baseURL = 'http://localhost:5000/api';
    }

    // Register user
    async register(userData) {
        try {
            const response = await fetch(`${this.baseURL}/auth/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(userData)
            });

            const data = await response.json();
            
            if (data.success) {
                this.setToken(data.token);
                this.setUser(data.user);
                return { success: true, data };
            } else {
                return { success: false, errors: data.errors || data.message };
            }
        } catch (error) {
            console.error('Registration error:', error);
            return { success: false, error: 'Network error. Please try again.' };
        }
    }

    // Login user
    async login(email, password) {
        try {
            const response = await fetch(`${this.baseURL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();
            
            if (data.success) {
                this.setToken(data.token);
                this.setUser(data.user);
                return { success: true, data };
            } else {
                return { success: false, error: data.message };
            }
        } catch (error) {
            console.error('Login error:', error);
            return { success: false, error: 'Network error. Please try again.' };
        }
    }

    // Get current user
    async getCurrentUser() {
        const token = this.getToken();
        if (!token) return null;

        try {
            const response = await fetch(`${this.baseURL}/auth/me`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            const data = await response.json();
            return data.success ? data.user : null;
        } catch (error) {
            console.error('Get user error:', error);
            return null;
        }
    }

    // Logout
    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = 'login.html';
    }

    // Check if user is logged in
    isLoggedIn() {
        return !!this.getToken();
    }

    // Get token
    getToken() {
        return localStorage.getItem('token');
    }

    // Set token
    setToken(token) {
        localStorage.setItem('token', token);
    }

    // Set user
    setUser(user) {
        localStorage.setItem('user', JSON.stringify(user));
    }

    // Get user
    getUser() {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    }
}

// Initialize auth
const auth = new AuthAPI();

// Update your existing login form handler
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            
            const result = await auth.login(email, password);
            
            if (result.success) {
                // Redirect to dashboard or previous page
                const redirectUrl = localStorage.getItem('redirectAfterLogin') || 'dashboard.html';
                localStorage.removeItem('redirectAfterLogin');
                window.location.href = redirectUrl;
            } else {
                // Show error
                alert(result.error || 'Login failed');
            }
        });
    }
});