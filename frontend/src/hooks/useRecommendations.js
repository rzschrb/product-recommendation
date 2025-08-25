/**
 * Hook for handling product recommendations
 *
 * @param {Array} products - Array of available products from the API
 * @returns {Object} Hook interface with recommendation methods
 */

import recommendationService from '../services/recommendation.service';

function useRecommendations(products) {
  /**
   * Generates recommendations based on user form data
   *
   * @param {Object} formData - User preferences and selected recommendation type
   * @param {Array} formData.selectedPreferences - User selected preferences
   * @param {Array} formData.selectedFeatures - User selected features
   * @param {string} formData.selectedRecommendationType - 'SingleProduct' or 'MultipleProducts'
   * @returns {Array} Array of recommended products with compatibility scores
   */
  const getRecommendations = (formData) => {
    return recommendationService.getRecommendations(formData, products);
  };

  return { getRecommendations };
}

export default useRecommendations;
