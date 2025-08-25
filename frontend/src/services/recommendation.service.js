const getRecommendations = (
  formData = { selectedPreferences: [], selectedFeatures: [], selectedRecommendationType: '' },
  products = []
) => {
  if (!products || products.length === 0) {
    return [];
  }

  const { selectedPreferences = [], selectedFeatures = [], selectedRecommendationType } = formData;

  if (selectedPreferences.length === 0 && selectedFeatures.length === 0) {
    return [];
  }

  const scoredProducts = products.map((product, index) => {
    let score = 0;
    let maxPossibleScore = 0;

    if (selectedPreferences.length > 0) {
      const preferenceMatches = selectedPreferences.filter(pref =>
        product.preferences && product.preferences.includes(pref)
      ).length;
      score += preferenceMatches;
      maxPossibleScore += selectedPreferences.length;
    }

    if (selectedFeatures.length > 0) {
      const featureMatches = selectedFeatures.filter(feature =>
        product.features && product.features.includes(feature)
      ).length;
      score += featureMatches;
      maxPossibleScore += selectedFeatures.length;
    }

    const normalizedScore = maxPossibleScore > 0 ? score / maxPossibleScore : 0;

    return {
      ...product,
      score: normalizedScore,
      originalIndex: index
    };
  });

  const filteredProducts = scoredProducts.filter(product => product.score > 0);

  if (filteredProducts.length === 0) {
    return [];
  }

  filteredProducts.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return b.originalIndex - a.originalIndex;
  });

  if (selectedRecommendationType === 'SingleProduct') {
    return [filteredProducts[0]];
  }

  if (selectedRecommendationType === 'MultipleProducts') {
    return filteredProducts;
  }

  return filteredProducts;
};

const recommendationService = { getRecommendations };

export default recommendationService;
