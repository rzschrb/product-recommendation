import React, { useState, useCallback } from 'react';
import Form from './components/Form/Form';
import RecommendationList from './components/RecommendationList/RecommendationList';

function App() {
  const [recommendations, setRecommendations] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleRecommendationsUpdate = useCallback((newRecommendations) => {
    setRecommendations(newRecommendations);
  }, []);

  const handleLoadingChange = useCallback((loading) => {
    setIsLoading(loading);
  }, []);

  const handleErrorChange = useCallback((errorMessage) => {
    setError(errorMessage);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-3">
              <span style={{color: '#00ADE2'}}>RD Station</span> Recomendador de Produtos
            </h1>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Descubra as soluções ideais para o seu negócio. Nossa ferramenta inteligente analisa suas necessidades e recomenda os produtos RD Station que melhor se adaptam aos seus objetivos.
            </p>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div style={{backgroundColor: '#00ADE2'}} className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-white flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  Configure suas Preferências
                </h2>
                <p className="text-white text-opacity-90 text-sm mt-1">
                  Selecione suas necessidades para receber recomendações personalizadas
                </p>
              </div>

              <div className="p-6">
                <Form
                  onRecommendationsUpdate={handleRecommendationsUpdate}
                  onLoadingChange={handleLoadingChange}
                  onErrorChange={handleErrorChange}
                />
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Recommendations */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 min-h-[400px]">
              <div style={{backgroundColor: '#002233'}} className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-white flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Suas Recomendações
                </h2>
                <p className="text-white text-opacity-90 text-sm mt-1">
                  Produtos selecionados especialmente para você
                </p>
              </div>

              <div className="p-6">
                {isLoading ? (
                  <div className="flex flex-col items-center justify-center py-16">
                    <div className="relative">
                      <div className="animate-spin rounded-full h-12 w-12 border-3" style={{borderColor: '#00ADE2', borderRightColor: 'transparent'}}></div>
                    </div>
                    <p className="text-gray-600 mt-4 font-medium">Analisando suas preferências...</p>
                    <p className="text-gray-500 text-sm mt-1">Isso levará apenas alguns segundos</p>
                  </div>
                ) : (
                  <RecommendationList recommendations={recommendations} />
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-gray-500 text-sm">
              Desenvolvido para case de sistema de recomendação <span style={{color: '#00ADE2'}}>RD Station</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
