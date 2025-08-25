// Form.js

import React, { useState, useCallback } from 'react';
import { Preferences, Features, RecommendationType } from './Fields';
import { SubmitButton } from './SubmitButton';
import useProducts from '../../hooks/useProducts';
import useForm from '../../hooks/useForm';
import useRecommendations from '../../hooks/useRecommendations';

function Form({ onRecommendationsUpdate, onLoadingChange, onErrorChange }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { preferences, features, products, isLoading, error, hasData } = useProducts();
  const { formData, handleChange } = useForm({
    selectedPreferences: [],
    selectedFeatures: [],
    selectedRecommendationType: '',
  });

  const { getRecommendations } = useRecommendations(products);

  const validateForm = useCallback(() => {
    const { selectedPreferences, selectedFeatures, selectedRecommendationType } = formData;

    if (!selectedRecommendationType) {
      return 'Por favor, selecione o tipo de recomendação.';
    }

    if (selectedPreferences.length === 0 && selectedFeatures.length === 0) {
      return 'Por favor, selecione pelo menos uma preferência ou funcionalidade.';
    }

    return null;
  }, [formData]);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      onErrorChange?.(validationError);
      return;
    }

    setIsSubmitting(true);
    onLoadingChange?.(true);
    onErrorChange?.(null);

    try {
      // Simula um delay
      await new Promise(resolve => setTimeout(resolve, 500));

      const dataRecommendations = getRecommendations(formData);

      if (onRecommendationsUpdate) {
        onRecommendationsUpdate(dataRecommendations);
      }
    } catch (error) {
      onErrorChange?.('Ocorreu um erro ao processar sua solicitação. Tente novamente.');
    } finally {
      setIsSubmitting(false);
      onLoadingChange?.(false);
    }
  }, [formData, validateForm, getRecommendations, onRecommendationsUpdate, onLoadingChange, onErrorChange]);

  // Loading State
  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col items-center justify-center py-12">
          <div className="relative">
            <div className="animate-spin rounded-full h-8 w-8 border-2" style={{borderColor: '#00ADE2', borderRightColor: 'transparent'}}></div>
          </div>
          <p className="text-gray-600 mt-3 font-medium">Carregando opções...</p>
          <p className="text-gray-500 text-sm mt-1">Conectando com o servidor</p>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="space-y-6">
        <div className="bg-red-50 border border-red-200 p-6 rounded-lg">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">Ops! Algo deu errado</h3>
              <p className="text-sm text-red-700 mt-1">{error}</p>
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-200"
                >
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Tentar Novamente
                </button>
              </div>
              <div className="mt-3 text-xs text-gray-600 bg-gray-50 p-2 rounded">
                <p>💡 <strong>Dica:</strong> Se o problema persistir, tente atualizar a página ou voltar mais tarde.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Fallback State
  if (!hasData) {
    return (
      <div className="space-y-6">
        <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-blue-800">Carregando Opções...</h3>
              <p className="text-sm text-blue-700 mt-1">
                Estamos preparando as opções de produtos para você. Isso pode levar alguns instantes.
              </p>
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
                >
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Atualizar
                </button>
              </div>
              <div className="mt-3 text-xs text-gray-600 bg-gray-50 p-2 rounded">
                <p>📋 <strong>Aguarde:</strong> Estamos buscando os produtos RD Station mais adequados para você.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      className="space-y-6"
      onSubmit={handleSubmit}
    >
      <div className="space-y-6">
        <div className="border-b border-gray-100 pb-6">
          <Preferences
            preferences={preferences}
            onPreferenceChange={(selected) =>
              handleChange('selectedPreferences', selected)
            }
          />
        </div>

        <div className="border-b border-gray-100 pb-6">
          <Features
            features={features}
            onFeatureChange={(selected) =>
              handleChange('selectedFeatures', selected)
            }
          />
        </div>

        <div className="pb-2">
          <RecommendationType
            onRecommendationTypeChange={(selected) =>
              handleChange('selectedRecommendationType', selected)
            }
          />
        </div>
      </div>

      <div className="pt-4 border-t border-gray-100">
        <SubmitButton
          text={isSubmitting ? "Processando..." : "Obter Recomendação"}
          disabled={isSubmitting}
        />
      </div>
    </form>
  );
}

export default Form;
