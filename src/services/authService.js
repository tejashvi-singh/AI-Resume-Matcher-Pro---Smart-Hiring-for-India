import { LOCAL_STORAGE_KEYS } from '../utils/constants';
import { generateId } from '../utils/helpers';

/**
 * Authentication Service
 * Handles user authentication and session management
 */

class AuthService {
  constructor() {
    this.storageKey = LOCAL_STORAGE_KEYS.USER;
    this.tokenKey = LOCAL_STORAGE_KEYS.TOKEN;
  }

  /**
   * Register new user
   */
  async register(email, password, name) {
    try {
      // In production, this would be an API call
      // For now, we'll use localStorage
      
      const users = this.getAllUsers();
      
      // Check if user already exists
      if (users.find(u => u.email === email)) {
        throw new Error('User already exists with this email');
      }

      const newUser = {
        id: generateId(),
        email,
        name,
        password: this.hashPassword(password), // In production, use proper encryption
        createdAt: new Date().toISOString(),
        role: 'user',
        isGuest: false
      };

      users.push(newUser);
      localStorage.setItem('all_users', JSON.stringify(users));

      // Set current user
      const userWithoutPassword = { ...newUser };
      delete userWithoutPassword.password;
      
      localStorage.setItem(this.storageKey, JSON.stringify(userWithoutPassword));
      localStorage.setItem(this.tokenKey, this.generateToken(newUser));

      return {
        success: true,
        user: userWithoutPassword,
        token: this.generateToken(newUser)
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  /**
   * Login user
   */
  async login(email, password) {
    try {
      const users = this.getAllUsers();
      const user = users.find(u => u.email === email);

      if (!user) {
        throw new Error('User not found');
      }

      if (user.password !== this.hashPassword(password)) {
        throw new Error('Invalid password');
      }

      const userWithoutPassword = { ...user };
      delete userWithoutPassword.password;

      localStorage.setItem(this.storageKey, JSON.stringify(userWithoutPassword));
      localStorage.setItem(this.tokenKey, this.generateToken(user));

      return {
        success: true,
        user: userWithoutPassword,
        token: this.generateToken(user)
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  /**
   * Login as guest
   */
  async guestLogin() {
    try {
      const guestUser = {
        id: generateId(),
        email: 'guest@resumematcher.com',
        name: 'Guest User',
        createdAt: new Date().toISOString(),
        role: 'guest',
        isGuest: true,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 hours
      };

      localStorage.setItem(this.storageKey, JSON.stringify(guestUser));
      localStorage.setItem(this.tokenKey, this.generateToken(guestUser));

      return {
        success: true,
        user: guestUser,
        token: this.generateToken(guestUser)
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  /**
   * Logout user
   */
  logout() {
    localStorage.removeItem(this.storageKey);
    localStorage.removeItem(this.tokenKey);
    return { success: true };
  }

  /**
   * Get current user
   */
  getCurrentUser() {
    const userStr = localStorage.getItem(this.storageKey);
    if (!userStr) return null;

    try {
      const user = JSON.parse(userStr);
      
      // Check if guest session expired
      if (user.isGuest && user.expiresAt) {
        if (new Date(user.expiresAt) < new Date()) {
          this.logout();
          return null;
        }
      }

      return user;
    } catch (error) {
      return null;
    }
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated() {
    return this.getCurrentUser() !== null;
  }

  /**
   * Check if user is guest
   */
  isGuest() {
    const user = this.getCurrentUser();
    return user ? user.isGuest : false;
  }

  /**
   * Get all users (for demo purposes)
   */
  getAllUsers() {
    const usersStr = localStorage.getItem('all_users');
    return usersStr ? JSON.parse(usersStr) : [];
  }

  /**
   * Simple hash function (use proper encryption in production)
   */
  hashPassword(password) {
    // This is NOT secure - use bcrypt or similar in production
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
      const char = password.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return hash.toString();
  }

  /**
   * Generate simple token (use JWT in production)
   */
  generateToken(user) {
    return btoa(JSON.stringify({
      id: user.id,
      email: user.email,
      timestamp: Date.now()
    }));
  }

  /**
   * Update user profile
   */
  async updateProfile(updates) {
    try {
      const currentUser = this.getCurrentUser();
      if (!currentUser) {
        throw new Error('No user logged in');
      }

      const updatedUser = { ...currentUser, ...updates };
      localStorage.setItem(this.storageKey, JSON.stringify(updatedUser));

      // Update in all users list
      const users = this.getAllUsers();
      const userIndex = users.findIndex(u => u.id === currentUser.id);
      if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], ...updates };
        localStorage.setItem('all_users', JSON.stringify(users));
      }

      return {
        success: true,
        user: updatedUser
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
}

export default new AuthService();
