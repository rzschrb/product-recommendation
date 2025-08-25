import { useEffect, useState } from 'react';
import getProducts from '../services/product.service';

/**
 * Hook for managing products data with loading and error states
 *
 * @returns {Object} Hook state containing products data, loading, and error states
 */
const useProducts = () => {
  const [preferences, setPreferences] = useState([]);
  const [features, setFeatures] = useState([]);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const products = await getProducts();

        // Validat that products list was received
        if (!products || !Array.isArray(products) || products.length === 0) {
          throw new Error('Não foi possível carregar os produtos no momento. Tente novamente em alguns instantes.');
        }

        const allPreferences = [];
        const allFeatures = [];

        setProducts(products);

        products.forEach((product) => {
          // Validate product structure
          if (product.preferences && Array.isArray(product.preferences)) {
            const productPreferences = product.preferences
              .sort(() => Math.random() - 0.5)
              .slice(0, 2);
            allPreferences.push(...productPreferences);
          }

          if (product.features && Array.isArray(product.features)) {
            const productFeatures = product.features
              .sort(() => Math.random() - 0.5)
              .slice(0, 2);
            allFeatures.push(...productFeatures);
          }
        });

        // Remove duplicates to avoid repeated options
        const uniquePreferences = [...new Set(allPreferences)];
        const uniqueFeatures = [...new Set(allFeatures)];

        setPreferences(uniquePreferences);
        setFeatures(uniqueFeatures);

        if (uniquePreferences.length === 0 && uniqueFeatures.length === 0) {
          throw new Error('Não foi possível carregar as opções disponíveis. Tente novamente em alguns instantes.');
        }

      } catch (error) {
        console.error('Erro ao obter os produtos:', error);
        setError(error.message || 'Serviço temporariamente indisponível. Tente novamente em alguns instantes.');
        setPreferences([]);
        setFeatures([]);
        setProducts([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return {
    preferences,
    features,
    products,
    isLoading,
    error,
    hasData: preferences.length > 0 || features.length > 0
  };
};

export default useProducts;
