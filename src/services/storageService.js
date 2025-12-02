import { LOCAL_STORAGE_KEYS, GUEST_LIMITS } from '../utils/constants';
import { generateId } from '../utils/helpers';
import authService from './authService';

/**
 * Storage Service
 * Handles data persistence and retrieval
 */

class StorageService {
  /**
   * Save analysis result
   */
  saveAnalysis(analysisData) {
    try {
      const user = authService.getCurrentUser();
      if (!user) return { success: false, error: 'Not authenticated' };

      // Check guest limits
      if (user.isGuest) {
        const analyses = this.getAllAnalyses();
        if (analyses.length >= GUEST_LIMITS.MAX_ANALYSES) {
          return { 
            success: false, 
            error: `Guest users are limited to ${GUEST_LIMITS.MAX_ANALYSES} analyses. Please sign up for unlimited access.` 
          };
        }
      }

      const analysis = {
        id: generateId(),
        userId: user.id,
        ...analysisData,
        timestamp: new Date().toISOString()
      };

      const analyses = this.getAllAnalyses();
      analyses.push(analysis);
      localStorage.setItem(LOCAL_STORAGE_KEYS.ANALYSES, JSON.stringify(analyses));

      // Update history
      this.addToHistory(analysis);

      return { success: true, analysis };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  /**
   * Get all analyses for current user
   */
  getAllAnalyses() {
    try {
      const user = authService.getCurrentUser();
      if (!user) return [];

      const analysesStr = localStorage.getItem(LOCAL_STORAGE_KEYS.ANALYSES);
      const allAnalyses = analysesStr ? JSON.parse(analysesStr) : [];
      
      return allAnalyses.filter(a => a.userId === user.id);
    } catch (error) {
      return [];
    }
  }

  /**
   * Get analysis by ID
   */
  getAnalysisById(id) {
    try {
      const analyses = this.getAllAnalyses();
      return analyses.find(a => a.id === id) || null;
    } catch (error) {
      return null;
    }
  }

  /**
   * Delete analysis
   */
  deleteAnalysis(id) {
    try {
      const analysesStr = localStorage.getItem(LOCAL_STORAGE_KEYS.ANALYSES);
      const allAnalyses = analysesStr ? JSON.parse(analysesStr) : [];
      
      const updatedAnalyses = allAnalyses.filter(a => a.id !== id);
      localStorage.setItem(LOCAL_STORAGE_KEYS.ANALYSES, JSON.stringify(updatedAnalyses));

      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  /**
   * Get analysis history
   */
  getHistory() {
    try {
      const user = authService.getCurrentUser();
      if (!user) return [];

      const historyStr = localStorage.getItem(LOCAL_STORAGE_KEYS.HISTORY);
      const allHistory = historyStr ? JSON.parse(historyStr) : [];
      
      return allHistory.filter(h => h.userId === user.id);
    } catch (error) {
      return [];
    }
  }

  /**
   * Add to history
   */
  addToHistory(analysis) {
    try {
      const historyStr = localStorage.getItem(LOCAL_STORAGE_KEYS.HISTORY);
      const allHistory = historyStr ? JSON.parse(historyStr) : [];

      const historyEntry = {
        id: analysis.id,
        userId: analysis.userId,
        jobTitle: analysis.jobTitle || 'Untitled Position',
        matchScore: analysis.matchScore,
        timestamp: analysis.timestamp
      };

      allHistory.push(historyEntry);
      
      // Keep only last 50 entries per user
      const userHistory = allHistory.filter(h => h.userId === analysis.userId);
      if (userHistory.length > 50) {
        const otherHistory = allHistory.filter(h => h.userId !== analysis.userId);
        const trimmedUserHistory = userHistory.slice(-50);
        localStorage.setItem(LOCAL_STORAGE_KEYS.HISTORY, JSON.stringify([...otherHistory, ...trimmedUserHistory]));
      } else {
        localStorage.setItem(LOCAL_STORAGE_KEYS.HISTORY, JSON.stringify(allHistory));
      }

      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  /**
   * Get user settings
   */
  getSettings() {
    try {
      const user = authService.getCurrentUser();
      if (!user) return this.getDefaultSettings();

      const settingsStr = localStorage.getItem(LOCAL_STORAGE_KEYS.SETTINGS);
      const allSettings = settingsStr ? JSON.parse(settingsStr) : {};
      
      return allSettings[user.id] || this.getDefaultSettings();
    } catch (error) {
      return this.getDefaultSettings();
    }
  }

  /**
   * Save user settings
   */
  saveSettings(settings) {
    try {
      const user = authService.getCurrentUser();
      if (!user) return { success: false, error: 'Not authenticated' };

      const settingsStr = localStorage.getItem(LOCAL_STORAGE_KEYS.SETTINGS);
      const allSettings = settingsStr ? JSON.parse(settingsStr) : {};
      
      allSettings[user.id] = { ...this.getDefaultSettings(), ...settings };
      localStorage.setItem(LOCAL_STORAGE_KEYS.SETTINGS, JSON.stringify(allSettings));

      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  /**
   * Get default settings
   */
  getDefaultSettings() {
    return {
      language: 'en',
      location: 'Bangalore',
      theme: 'light',
      notifications: true,
      autoSave: true,
      currency: 'INR'
    };
  }

  /**
   * Get analysis statistics
   */
  getStatistics() {
    try {
      const analyses = this.getAllAnalyses();
      
      if (analyses.length === 0) {
        return {
          totalAnalyses: 0,
          averageScore: 0,
          highestScore: 0,
          lowestScore: 0,
          recentAnalyses: []
        };
      }

      const scores = analyses.map(a => a.matchScore || 0);
      const averageScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
      const highestScore = Math.max(...scores);
      const lowestScore = Math.min(...scores);

      return {
        totalAnalyses: analyses.length,
        averageScore,
        highestScore,
        lowestScore,
        recentAnalyses: analyses.slice(-5).reverse()
      };
    } catch (error) {
      return {
        totalAnalyses: 0,
        averageScore: 0,
        highestScore: 0,
        lowestScore: 0,
        recentAnalyses: []
      };
    }
  }

  /**
   * Export analysis data
   */
  exportAnalysis(analysisId) {
    try {
      const analysis = this.getAnalysisById(analysisId);
      if (!analysis) {
        return { success: false, error: 'Analysis not found' };
      }

      const dataStr = JSON.stringify(analysis, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = `resume-analysis-${analysis.id}.json`;
      link.click();

      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  /**
   * Clear all user data
   */
  clearUserData() {
    try {
      const user = authService.getCurrentUser();
      if (!user) return { success: false, error: 'Not authenticated' };

      // Remove user's analyses
      const analysesStr = localStorage.getItem(LOCAL_STORAGE_KEYS.ANALYSES);
      const allAnalyses = analysesStr ? JSON.parse(analysesStr) : [];
      const otherAnalyses = allAnalyses.filter(a => a.userId !== user.id);
      localStorage.setItem(LOCAL_STORAGE_KEYS.ANALYSES, JSON.stringify(otherAnalyses));

      // Remove user's history
      const historyStr = localStorage.getItem(LOCAL_STORAGE_KEYS.HISTORY);
      const allHistory = historyStr ? JSON.parse(historyStr) : [];
      const otherHistory = allHistory.filter(h => h.userId !== user.id);
      localStorage.setItem(LOCAL_STORAGE_KEYS.HISTORY, JSON.stringify(otherHistory));

      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  /**
   * Get remaining guest analyses
   */
  getRemainingGuestAnalyses() {
    const user = authService.getCurrentUser();
    if (!user || !user.isGuest) return null;

    const analyses = this.getAllAnalyses();
    return GUEST_LIMITS.MAX_ANALYSES - analyses.length;
  }
}

export default new StorageService();
