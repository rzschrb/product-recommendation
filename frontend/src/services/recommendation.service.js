/**
 * Calculates how well a product matches user-selected preferences and features
 *
 * @param {Object} product - Product object with preferences and features arrays
 * @param {Array} selectedPreferences - User's selected preferences
 * @param {Array} selectedFeatures - User's selected features
 * @returns {Object} Scoring result with raw score, max possible score, and normalized score
 */
const calculateProductMatchScore = (product, selectedPreferences, selectedFeatures) => {

  if (!product.preferences || !product.features) {
    return { score: 0, maxScore: selectedPreferences.length + selectedFeatures.length };
  }

  const preferenceMatches = selectedPreferences.filter(preference =>
    product.preferences.includes(preference)
  ).length;

  const featureMatches = selectedFeatures.filter(feature =>
    product.features.includes(feature)
  ).length;

  const totalMatches = preferenceMatches + featureMatches;
  const maxPossibleMatches = selectedPreferences.length + selectedFeatures.length;

  return {
    score: totalMatches,
    maxScore: maxPossibleMatches,
    normalizedScore: maxPossibleMatches > 0 ? totalMatches / maxPossibleMatches : 0
  };
};

/**
 * Sorts products by compatibility score with proper tie-breaking
 *
 * @param {Array} products - Products with calculated scores and original indices
 * @returns {Array} Sorted products array (highest scoring first, ties broken by last product)
 */
const sortProductsByScoreWithTieBreaking = (products) => {
  return products.sort((productA, productB) => {

    if (productB.normalizedScore !== productA.normalizedScore) {
      return productB.normalizedScore - productA.normalizedScore;
    }

    return productB.originalIndex - productA.originalIndex;
  });
};

/**
 * Filters recommendations based on user's selected recommendation type
 *
 * @param {Array} sortedProducts - Products sorted by compatibility score
 * @param {string} recommendationType - 'SingleProduct' or 'MultipleProducts'
 * @returns {Array} Filtered products according to recommendation type
 */
const filterRecommendationsByType = (sortedProducts, recommendationType) => {
  if (recommendationType === 'SingleProduct') {
    return sortedProducts.slice(0, 1);
  }

  if (recommendationType === 'MultipleProducts') {
    return sortedProducts;
  }

  return sortedProducts;
};

/**
 * Main recommendation engine function
 *
 * @param {Object} formData - User selections from the recommendation form
 * @param {Array} formData.selectedPreferences - User's preferred product characteristics
 * @param {Array} formData.selectedFeatures - User's desired product features
 * @param {string} formData.selectedRecommendationType - 'SingleProduct' or 'MultipleProducts'
 * @param {Array} products - Available RD Station products from the API
 * @returns {Array} Recommended products with compatibility scores and URLs
 */
const getRecommendations = (
  formData = { selectedPreferences: [], selectedFeatures: [], selectedRecommendationType: '' },
  products = []
) => {

  if (!products?.length) {
    return [];
  }

  const {
    selectedPreferences = [],
    selectedFeatures = [],
    selectedRecommendationType
  } = formData;

  // require at least one preference or feature selection
  if (!selectedPreferences.length && !selectedFeatures.length) {
    return [];
  }


  const productsWithScores = products.map((product, index) => {
    const matchResult = calculateProductMatchScore(product, selectedPreferences, selectedFeatures);

    return {
      ...product,
      normalizedScore: matchResult.normalizedScore,
      originalIndex: index
    };
  });

  // Filter out products with no matches
  const productsWithMatches = productsWithScores.filter(product => product.normalizedScore > 0);

  // No matches found
  if (!productsWithMatches.length) {
    return [];
  }

  const sortedProducts = sortProductsByScoreWithTieBreaking(productsWithMatches);

  return filterRecommendationsByType(sortedProducts, selectedRecommendationType);
};

const recommendationService = { getRecommendations };

export default recommendationService;